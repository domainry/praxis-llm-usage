package usage

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"net/http"
	"net/url"
	"strconv"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identitymiddleware "github.com/domainry/domainry-identity-sdk/httpmiddleware"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
)

const defaultManagementPageLimit = 50

type ManagementApplication interface {
	handlers.OverviewCapabilities
	handlers.InvocationQueryCapabilities
	handlers.LedgerQueryCapabilities
	handlers.PolicyQueryCapabilities
	CreatePolicy(context.Context, domain.ManagementPrincipal, handlers.CreatePolicyCommand) (domain.Policy, bool, error)
	UpdatePolicy(context.Context, domain.ManagementPrincipal, handlers.UpdatePolicyCommand) (domain.Policy, bool, error)
	AdjustCredits(context.Context, domain.ManagementPrincipal, handlers.AdjustCreditsCommand) (domain.CreditAdjustment, bool, error)
}

type ManagementRateLimiter interface {
	AllowManagementRequest(context.Context, domain.ManagementRateLimitRequest) (domain.ManagementRateLimitDecision, error)
}

type ManagementSecurityAuditor interface {
	RecordManagementSecurityEvent(context.Context, domain.ManagementSecurityEvent) error
}

type ManagementDependencies struct {
	Authenticator  identitysdk.PrincipalAuthenticator
	Authorization  identitysdk.Authorization
	Application    ManagementApplication
	Clock          handlers.Clock
	RateLimiter    ManagementRateLimiter
	Auditor        ManagementSecurityAuditor
	AllowedOrigins []string
	Development    bool
}

type managementHandler struct {
	application   ManagementApplication
	authorization identitysdk.Authorization
	clock         handlers.Clock
	rateLimiter   ManagementRateLimiter
	auditor       ManagementSecurityAuditor
	origins       managementOrigins
	policies      map[string]ManagementEndpointPolicy
	authenticated http.Handler
}

func NewManagement(dependencies ManagementDependencies) (http.Handler, error) {
	if dependencies.Authenticator == nil || dependencies.Authorization == nil || dependencies.Application == nil ||
		dependencies.Clock == nil || dependencies.RateLimiter == nil || dependencies.Auditor == nil {
		return nil, errors.New("usage management dependencies are required")
	}
	if err := validateManagementEndpointPolicies(managementEndpointPolicies); err != nil {
		return nil, err
	}
	origins, err := newManagementOrigins(dependencies.AllowedOrigins, dependencies.Development)
	if err != nil {
		return nil, err
	}
	identity, err := identitymiddleware.New(
		dependencies.Authenticator,
		identitymiddleware.WithErrorWriter(writeManagementIdentityError),
	)
	if err != nil {
		return nil, err
	}
	handler := &managementHandler{
		application: dependencies.Application, authorization: dependencies.Authorization,
		clock: dependencies.Clock, rateLimiter: dependencies.RateLimiter, auditor: dependencies.Auditor,
		origins: origins, policies: make(map[string]ManagementEndpointPolicy, len(managementEndpointPolicies)),
	}
	router := http.NewServeMux()
	for _, policy := range managementEndpointPolicies {
		handler.policies[policy.Path] = policy
		endpointPolicy := policy
		endpoint := http.HandlerFunc(func(response http.ResponseWriter, request *http.Request) {
			handler.serveEndpoint(response, request, endpointPolicy)
		})
		router.Handle(policy.Method+" "+policy.Path, identity.RequirePermission(policy.Capability, endpoint))
	}
	handler.authenticated = identity.Authenticate(identity.RequirePasswordChanged(router))
	return handler, nil
}

func (handler *managementHandler) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	setSecurityHeaders(response)
	if request == nil || request.URL == nil {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	policy, knownPath := handler.policies[request.URL.Path]
	originPresent, originAllowed := handler.origins.authorize(response, request)
	if !originAllowed {
		return
	}
	if request.Method == http.MethodOptions {
		if !originPresent || !validateManagementPreflight(request, policy, knownPath) {
			writeManagementError(response, http.StatusBadRequest, "invalid_preflight")
			return
		}
		writeManagementPreflight(response, policy)
		return
	}
	if !knownPath || request.Method != policy.Method {
		writeManagementError(response, http.StatusNotFound, "not_found")
		return
	}
	if policy.Write && !originPresent {
		writeManagementError(response, http.StatusForbidden, "origin_required")
		return
	}
	if status, valid := validateManagementRequestShape(request, policy); !valid {
		if status == http.StatusUnauthorized {
			response.Header().Set("WWW-Authenticate", "Bearer")
			writeManagementError(response, status, "unauthorized")
			return
		}
		writeManagementError(response, status, "invalid_request")
		return
	}
	handler.authenticated.ServeHTTP(response, request)
}

func (handler *managementHandler) serveEndpoint(response http.ResponseWriter, request *http.Request, policy ManagementEndpointPolicy) {
	principal, ok := managementPrincipalFromRequest(request, policy.Capability)
	if !ok {
		writeManagementError(response, http.StatusForbidden, "permission_denied")
		return
	}
	if !handler.allowRequest(response, request, policy, principal) {
		return
	}
	if policy.Write && !handler.reauthorizeWrite(response, request, policy, principal) {
		return
	}
	if policy.Write {
		handler.serveWrite(response, request, policy, principal)
		return
	}
	if policy.Resource == "policies" {
		page, err := parsePolicyPage(request.URL)
		if err != nil {
			writeManagementError(response, http.StatusBadRequest, "invalid_query")
			return
		}
		result, err := handlers.ReadTenantPolicies(request.Context(), handler.application, principal, page)
		if err != nil {
			writeManagementDomainError(response, err)
			return
		}
		value, err := newPolicyListResponse(result)
		if err != nil {
			writeManagementError(response, http.StatusServiceUnavailable, "unavailable")
			return
		}
		writeManagementJSON(response, http.StatusOK, value)
		return
	}
	rangeValue, page, err := parseManagementQuery(request.URL, policy.Resource, policy.Scope)
	if err != nil {
		writeManagementError(response, http.StatusBadRequest, "invalid_query")
		return
	}
	switch policy.Resource {
	case "overview":
		handler.serveOverview(response, request.Context(), policy.Scope, principal, rangeValue)
	case "invocations":
		handler.serveInvocations(response, request.Context(), policy.Scope, principal, rangeValue, page)
	case "ledger":
		handler.serveLedger(response, request.Context(), policy.Scope, principal, rangeValue, page)
	default:
		writeManagementError(response, http.StatusNotFound, "not_found")
	}
}

func parsePolicyPage(requestURL *url.URL) (handlers.PolicyPage, error) {
	if requestURL == nil || len(requestURL.RawQuery) == 0 || len(requestURL.RawQuery) > 4096 {
		return handlers.PolicyPage{}, domain.ErrInvalid
	}
	values, err := url.ParseQuery(requestURL.RawQuery)
	if err != nil {
		return handlers.PolicyPage{}, domain.ErrInvalid
	}
	for key, entries := range values {
		if key != "limit" && key != "cursor" || len(entries) != 1 || entries[0] == "" {
			return handlers.PolicyPage{}, domain.ErrInvalid
		}
	}
	limitValues := values["limit"]
	if len(limitValues) != 1 {
		return handlers.PolicyPage{}, domain.ErrInvalid
	}
	limit, err := strconv.ParseUint(limitValues[0], 10, 8)
	if err != nil {
		return handlers.PolicyPage{}, domain.ErrInvalid
	}
	page := handlers.PolicyPage{Limit: int(limit)}
	if cursorValues := values["cursor"]; len(cursorValues) == 1 {
		page.AfterID, err = decodePolicyCursor(cursorValues[0])
		if err != nil {
			return handlers.PolicyPage{}, domain.ErrInvalid
		}
	}
	return page, page.Validate()
}

func (handler *managementHandler) allowRequest(
	response http.ResponseWriter,
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
) bool {
	decision, err := handler.rateLimiter.AllowManagementRequest(request.Context(), domain.ManagementRateLimitRequest{
		TenantID: principal.TenantID, UserID: principal.SubjectID, EndpointPolicy: policy.ID,
		Scope:           domain.ManagementRateLimitScopeTenantUserEndpoint,
		MaximumRequests: policy.MaximumRequests, WindowSeconds: policy.WindowSeconds,
	})
	if err != nil || decision.Validate() != nil {
		handler.auditRejection(request, policy, principal, "rate_limit_unavailable")
		writeManagementError(response, http.StatusServiceUnavailable, "rate_limit_unavailable")
		return false
	}
	if decision.Allowed {
		return true
	}
	seconds := (decision.RetryAfter + time.Second - 1) / time.Second
	response.Header().Set("Retry-After", strconv.FormatInt(int64(seconds), 10))
	handler.auditRejection(request, policy, principal, "rate_limited")
	writeManagementError(response, http.StatusTooManyRequests, "rate_limited")
	return false
}

func (handler *managementHandler) reauthorizeWrite(
	response http.ResponseWriter,
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
) bool {
	identity, ok := identitysdk.RequestIdentityFromContext(request.Context())
	if !ok || identity.Principal.TenantID != principal.TenantID || identity.Principal.UserID != principal.SubjectID ||
		identity.Principal.AuthorizationRevision != principal.AuthorizationRevision {
		handler.auditRejection(request, policy, principal, "reauthorization_context_invalid")
		writeManagementError(response, http.StatusServiceUnavailable, "identity_unavailable")
		return false
	}
	decision, err := handler.authorization.Reauthorize(request.Context(), identitysdk.DecisionRequest{
		Identity: identity,
		Access:   identitysdk.AccessRequest{ObjectKey: policy.AccessObject, Action: policy.AccessAction},
		Facts: identitysdk.ResourceFacts{
			"tenant_id": principal.TenantID, "user_id": principal.SubjectID,
			"authorization_revision": principal.AuthorizationRevision, "endpoint_policy": policy.ID,
		},
	})
	if err != nil {
		handler.auditRejection(request, policy, principal, "reauthorization_unavailable")
		writeManagementError(response, http.StatusServiceUnavailable, "identity_unavailable")
		return false
	}
	if decision.UserID != principal.SubjectID || decision.ObjectKey != policy.AccessObject ||
		decision.Action != policy.AccessAction || decision.FieldKey != "" || decision.RecordID != "" ||
		decision.AuthorizationRevision != principal.AuthorizationRevision {
		handler.auditRejection(request, policy, principal, "reauthorization_decision_invalid")
		writeManagementError(response, http.StatusServiceUnavailable, "identity_unavailable")
		return false
	}
	if !decision.Allowed {
		handler.auditRejection(request, policy, principal, "reauthorization_denied")
		writeManagementError(response, http.StatusForbidden, "permission_denied")
		return false
	}
	return true
}

func (handler *managementHandler) auditRejection(
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
	reason string,
) {
	now := handler.clock.Now().UTC()
	random := make([]byte, 32)
	if _, err := rand.Read(random); now.IsZero() || err != nil {
		return
	}
	originDigest := ""
	if origins := request.Header.Values("Origin"); len(origins) == 1 {
		originDigest = domain.Fingerprint(origins[0])
	}
	event := domain.ManagementSecurityEvent{
		EventID: hex.EncodeToString(random), Event: domain.ManagementSecurityEventRejected,
		TenantID: principal.TenantID, UserID: principal.SubjectID,
		AuthorizationRevision: principal.AuthorizationRevision,
		EndpointPolicy:        policy.ID, Method: request.Method, Reason: reason,
		OriginDigest: originDigest, OccurredAt: now,
	}
	if event.Validate() == nil {
		_ = handler.auditor.RecordManagementSecurityEvent(request.Context(), event)
	}
}

func managementPrincipalFromRequest(request *http.Request, capability string) (domain.ManagementPrincipal, bool) {
	principal, ok := identitysdk.PrincipalFromContext(request.Context())
	if !ok || principal.ContractVersion != identitysdk.PrincipalContextContractVersion || !principal.Known ||
		principal.MustChangePassword || principal.Workload != nil || principal.AccessBundle == nil ||
		!domain.ValidIdentity(principal.TenantID) || !domain.ValidIdentity(principal.UserID) ||
		!domain.ValidIdentity(principal.AuthorizationRevision) || !principal.HasPermission(capability) ||
		principal.AccessBundle.Validate(time.Now().UTC()) != nil ||
		string(principal.AccessBundle.Subject.TenantID) != principal.TenantID ||
		string(principal.AccessBundle.Subject.SubjectID) != principal.UserID ||
		string(principal.AccessBundle.AuthorizationRevision) != principal.AuthorizationRevision {
		return domain.ManagementPrincipal{}, false
	}
	result := domain.ManagementPrincipal{
		TenantID:              principal.TenantID,
		SubjectID:             principal.UserID,
		AuthorizationRevision: principal.AuthorizationRevision,
		Capabilities:          map[string]struct{}{capability: {}},
	}
	return result, result.Validate(capability) == nil
}

func parseManagementQuery(requestURL *url.URL, resource string, scope handlers.DataScopeKind) (handlers.TimeRange, handlers.Page, error) {
	if requestURL == nil || len(requestURL.RawQuery) == 0 || len(requestURL.RawQuery) > 4096 {
		return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
	}
	values, err := url.ParseQuery(requestURL.RawQuery)
	if err != nil {
		return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
	}
	allowed := map[string]bool{"from_ms": true, "to_ms": true}
	if resource != "overview" {
		allowed["limit"], allowed["cursor"] = true, true
	}
	for key, entries := range values {
		if !allowed[key] || len(entries) != 1 || entries[0] == "" {
			return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
		}
	}
	fromMS, fromOK := uniqueInt64(values, "from_ms")
	toMS, toOK := uniqueInt64(values, "to_ms")
	if !fromOK || !toOK {
		return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
	}
	rangeValue := handlers.TimeRange{From: time.UnixMilli(fromMS).UTC(), To: time.UnixMilli(toMS).UTC()}
	if rangeValue.Validate() != nil {
		return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
	}
	page := handlers.Page{Limit: defaultManagementPageLimit}
	if resource == "overview" {
		if len(values) != 2 {
			return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
		}
		return rangeValue, page, nil
	}
	if limitValues := values["limit"]; len(limitValues) == 1 {
		limit, parseErr := strconv.ParseUint(limitValues[0], 10, 8)
		if parseErr != nil {
			return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
		}
		page.Limit = int(limit)
	}
	if cursorValues := values["cursor"]; len(cursorValues) == 1 {
		cursorPage, decodeErr := decodeManagementCursor(cursorValues[0], scope, resource, rangeValue)
		if decodeErr != nil {
			return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
		}
		page.BeforeAt, page.BeforeID = cursorPage.BeforeAt, cursorPage.BeforeID
	}
	if page.Validate() != nil {
		return handlers.TimeRange{}, handlers.Page{}, domain.ErrInvalid
	}
	return rangeValue, page, nil
}

func uniqueInt64(values url.Values, key string) (int64, bool) {
	entries := values[key]
	if len(entries) != 1 || entries[0] == "" {
		return 0, false
	}
	value, err := strconv.ParseInt(entries[0], 10, 64)
	return value, err == nil
}

func (handler *managementHandler) serveOverview(response http.ResponseWriter, ctx context.Context, scope handlers.DataScopeKind, principal domain.ManagementPrincipal, value handlers.TimeRange) {
	var result handlers.UsageOverview
	var err error
	if scope == handlers.DataScopeOwn {
		result, err = handlers.ReadOwnOverview(ctx, handler.application, principal, value)
	} else {
		result, err = handlers.ReadTenantOverview(ctx, handler.application, principal, value)
	}
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	writeManagementJSON(response, http.StatusOK, newOverviewResponse(scope, result))
}

func (handler *managementHandler) serveInvocations(response http.ResponseWriter, ctx context.Context, scope handlers.DataScopeKind, principal domain.ManagementPrincipal, value handlers.TimeRange, page handlers.Page) {
	var result handlers.InvocationList
	var err error
	if scope == handlers.DataScopeOwn {
		result, err = handlers.ReadOwnInvocations(ctx, handler.application, principal, value, page)
	} else {
		result, err = handlers.ReadTenantInvocations(ctx, handler.application, principal, value, page)
	}
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	responseValue, err := newInvocationListResponse(scope, value, result)
	if err != nil {
		writeManagementError(response, http.StatusServiceUnavailable, "unavailable")
		return
	}
	writeManagementJSON(response, http.StatusOK, responseValue)
}

func (handler *managementHandler) serveLedger(response http.ResponseWriter, ctx context.Context, scope handlers.DataScopeKind, principal domain.ManagementPrincipal, value handlers.TimeRange, page handlers.Page) {
	var result handlers.LedgerList
	var err error
	if scope == handlers.DataScopeOwn {
		result, err = handlers.ReadOwnLedger(ctx, handler.application, principal, value, page)
	} else {
		result, err = handlers.ReadTenantLedger(ctx, handler.application, principal, value, page)
	}
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	responseValue, err := newLedgerListResponse(scope, value, result)
	if err != nil {
		writeManagementError(response, http.StatusServiceUnavailable, "unavailable")
		return
	}
	writeManagementJSON(response, http.StatusOK, responseValue)
}

func writeManagementDomainError(response http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, domain.ErrInvalid):
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
	case errors.Is(err, domain.ErrForbidden):
		writeManagementError(response, http.StatusForbidden, "permission_denied")
	case errors.Is(err, domain.ErrNotFound):
		writeManagementError(response, http.StatusNotFound, "not_found")
	case errors.Is(err, domain.ErrConflict):
		writeManagementError(response, http.StatusConflict, "conflict")
	default:
		writeManagementError(response, http.StatusServiceUnavailable, "unavailable")
	}
}

func writeManagementIdentityError(response http.ResponseWriter, _ *http.Request, status int, code string) {
	if status == http.StatusUnauthorized {
		response.Header().Set("WWW-Authenticate", "Bearer")
	}
	if code == "auth.permission_denied" || code == "auth.password_change_required" {
		writeManagementError(response, http.StatusForbidden, code)
		return
	}
	if status == http.StatusServiceUnavailable {
		writeManagementError(response, status, "identity_unavailable")
		return
	}
	writeManagementError(response, status, "unauthorized")
}

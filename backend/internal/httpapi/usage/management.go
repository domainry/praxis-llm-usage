package usage

import (
	"context"
	"errors"
	"net/http"
	"net/url"
	"strconv"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identitymiddleware "github.com/domainry/domainry-identity-sdk/httpmiddleware"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	protocol "github.com/domainry/praxis-protocol/go/v9"
	"github.com/domainry/praxis-protocol/go/v9/managementhttp"
)

const defaultManagementPageLimit = 50

type ManagementApplication interface {
	ReadPolicies(context.Context, domain.ManagementPrincipal, domain.PolicyPage) (domain.PolicyList, error)
	ReadOverview(context.Context, domain.ManagementPrincipal, domain.DataScopeKind, domain.TimeRange) (domain.UsageOverview, error)
	ReadInvocations(context.Context, domain.ManagementPrincipal, domain.DataScopeKind, domain.TimeRange, domain.Page) (domain.InvocationList, error)
	ReadLedger(context.Context, domain.ManagementPrincipal, domain.DataScopeKind, domain.TimeRange, domain.Page) (domain.LedgerList, error)
	CreatePolicy(context.Context, domain.ManagementPrincipal, domain.CreatePolicyCommand) (domain.Policy, bool, error)
	UpdatePolicy(context.Context, domain.ManagementPrincipal, domain.UpdatePolicyCommand) (domain.Policy, bool, error)
	AdjustCredits(context.Context, domain.ManagementPrincipal, domain.AdjustCreditsCommand) (domain.CreditAdjustment, bool, error)
}

type Clock interface {
	Now() time.Time
}

type ManagementRateLimiter interface {
	AllowManagementRequest(context.Context, domain.ManagementRateLimitRequest) (domain.ManagementRateLimitDecision, error)
}

type ManagementSecurityAuditor interface {
	RecordManagementSecurityEvent(context.Context, domain.ManagementSecurityEvent) error
}

type ManagementDependencies struct {
	WebhookConfigured func(string) bool
	Authenticator     identitysdk.PrincipalAuthenticator
	Authorization     identitysdk.Authorization
	Application       ManagementApplication
	Clock             Clock
	RateLimiter       ManagementRateLimiter
	Auditor           ManagementSecurityAuditor
	AllowedOrigins    []string
	Development       bool
}

type managementHandler struct {
	webhookConfigured func(string) bool
	application       ManagementApplication
	authorization     identitysdk.Authorization
	clock             Clock
	rateLimiter       ManagementRateLimiter
	auditor           ManagementSecurityAuditor
	transport         http.Handler
}

func NewManagement(dependencies ManagementDependencies) (http.Handler, error) {
	if dependencies.Authenticator == nil || dependencies.Authorization == nil || dependencies.Application == nil ||
		dependencies.Clock == nil || dependencies.RateLimiter == nil || dependencies.Auditor == nil {
		return nil, errors.New("usage management dependencies are required")
	}
	origins, err := buildManagementOrigins(dependencies.AllowedOrigins, dependencies.Development)
	if err != nil {
		return nil, err
	}
	policies, err := buildManagementEndpointPolicies(origins)
	if err != nil {
		return nil, err
	}
	handler := &managementHandler{
		application: dependencies.Application, authorization: dependencies.Authorization,
		webhookConfigured: dependencies.WebhookConfigured, clock: dependencies.Clock, rateLimiter: dependencies.RateLimiter, auditor: dependencies.Auditor,
	}
	identity, err := identitymiddleware.New(
		dependencies.Authenticator,
		identitymiddleware.WithErrorWriter(handler.identityError),
	)
	if err != nil {
		return nil, err
	}
	securityPolicies := make([]protocol.ManagementEndpointSecurityPolicy, len(policies))
	for index, policy := range policies {
		securityPolicies[index] = policy.ManagementEndpointSecurityPolicy
	}
	registry, err := managementhttp.New(managementhttp.Config{
		Policies: securityPolicies,
		Observe:  handler.observeTransportRejection,
		Principal: func(ctx context.Context) managementhttp.PrincipalFacts {
			principal, ok := identitysdk.PrincipalFromContext(ctx)
			if !ok {
				return managementhttp.PrincipalFacts{}
			}
			return managementhttp.PrincipalFacts{
				TenantID: principal.TenantID, UserID: principal.UserID, AuthorizationRevision: principal.AuthorizationRevision,
			}
		},
		Reject: writeManagementTransportRejection,
	})
	if err != nil {
		return nil, err
	}
	for _, policy := range policies {
		endpointPolicy := policy
		endpoint := http.HandlerFunc(func(response http.ResponseWriter, request *http.Request) {
			handler.serveEndpoint(response, request, endpointPolicy)
		})
		var secured http.Handler = identity.RequirePermission(policy.Capability, endpoint)
		secured = identity.RequirePasswordChanged(secured)
		secured = identity.Authenticate(secured)
		secured = handler.requireManagementAccept(secured)
		secured = handler.withManagementPolicy(policy, secured)
		if err := registry.Handle(policy.ID, secured); err != nil {
			return nil, err
		}
	}
	handler.transport, err = registry.Handler()
	if err != nil {
		return nil, err
	}
	return handler, nil
}

func (handler *managementHandler) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	handler.transport.ServeHTTP(response, request)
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
	if policy.Kind == protocol.ManagementEndpointWrite && !handler.reauthorizeWrite(response, request, policy, principal) {
		return
	}
	if policy.Kind == protocol.ManagementEndpointWrite {
		handler.serveWrite(response, request, policy, principal)
		return
	}
	if policy.Resource == "policies" {
		page, err := parsePolicyPage(request.URL)
		if err != nil {
			writeManagementError(response, http.StatusBadRequest, "invalid_query")
			return
		}
		result, err := handler.application.ReadPolicies(request.Context(), principal, page)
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

func parsePolicyPage(requestURL *url.URL) (domain.PolicyPage, error) {
	if requestURL == nil || len(requestURL.RawQuery) == 0 || len(requestURL.RawQuery) > 4096 {
		return domain.PolicyPage{}, domain.ErrInvalid
	}
	values, err := url.ParseQuery(requestURL.RawQuery)
	if err != nil {
		return domain.PolicyPage{}, domain.ErrInvalid
	}
	for key, entries := range values {
		if key != "limit" && key != "cursor" || len(entries) != 1 || entries[0] == "" {
			return domain.PolicyPage{}, domain.ErrInvalid
		}
	}
	limitValues := values["limit"]
	if len(limitValues) != 1 {
		return domain.PolicyPage{}, domain.ErrInvalid
	}
	limit, err := strconv.ParseUint(limitValues[0], 10, 8)
	if err != nil {
		return domain.PolicyPage{}, domain.ErrInvalid
	}
	page := domain.PolicyPage{Limit: int(limit)}
	if cursorValues := values["cursor"]; len(cursorValues) == 1 {
		page.AfterID, err = decodePolicyCursor(cursorValues[0])
		if err != nil {
			return domain.PolicyPage{}, domain.ErrInvalid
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
		Scope: policy.RateLimitScope, MaximumRequests: int64(policy.RateLimit.MaximumRequests),
		WindowSeconds: int64(policy.RateLimit.WindowSeconds),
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
		Access:   identitysdk.AccessRequest{ObjectKey: policy.ExactPermission.Resource, Action: policy.ExactPermission.Action},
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
	if decision.UserID != principal.SubjectID || decision.ObjectKey != policy.ExactPermission.Resource ||
		decision.Action != policy.ExactPermission.Action || decision.FieldKey != "" || decision.RecordID != "" ||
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
	method, err := domain.ParseManagementMethod(request.Method)
	if err != nil {
		return
	}
	originDigest := ""
	if origins := request.Header.Values("Origin"); len(origins) == 1 {
		originDigest = domain.Fingerprint(origins[0])
	}
	handler.recordSecurityEvent(context.WithoutCancel(request.Context()), domain.ManagementSecurityEvent{
		Event:    domain.ManagementSecurityEventRejected,
		TenantID: principal.TenantID, UserID: principal.SubjectID,
		AuthorizationRevision: principal.AuthorizationRevision,
		EndpointPolicy:        policy.ID, Method: method, Reason: reason,
		OriginDigest: originDigest, OccurredAt: handler.clock.Now().UTC(),
	})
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

func parseManagementQuery(requestURL *url.URL, resource string, scope domain.DataScopeKind) (domain.TimeRange, domain.Page, error) {
	if requestURL == nil || len(requestURL.RawQuery) == 0 || len(requestURL.RawQuery) > 4096 {
		return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
	}
	values, err := url.ParseQuery(requestURL.RawQuery)
	if err != nil {
		return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
	}
	allowed := map[string]bool{"from_ms": true, "to_ms": true}
	if resource != "overview" {
		allowed["limit"], allowed["cursor"] = true, true
	}
	for key, entries := range values {
		if !allowed[key] || len(entries) != 1 || entries[0] == "" {
			return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
		}
	}
	fromMS, fromOK := uniqueInt64(values, "from_ms")
	toMS, toOK := uniqueInt64(values, "to_ms")
	if !fromOK || !toOK {
		return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
	}
	rangeValue := domain.TimeRange{From: time.UnixMilli(fromMS).UTC(), To: time.UnixMilli(toMS).UTC()}
	if rangeValue.Validate() != nil {
		return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
	}
	page := domain.Page{Limit: defaultManagementPageLimit}
	if resource == "overview" {
		if len(values) != 2 {
			return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
		}
		return rangeValue, page, nil
	}
	if limitValues := values["limit"]; len(limitValues) == 1 {
		limit, parseErr := strconv.ParseUint(limitValues[0], 10, 8)
		if parseErr != nil {
			return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
		}
		page.Limit = int(limit)
	}
	if cursorValues := values["cursor"]; len(cursorValues) == 1 {
		cursorPage, decodeErr := decodeManagementCursor(cursorValues[0], scope, resource, rangeValue)
		if decodeErr != nil {
			return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
		}
		page.BeforeAt, page.BeforeID = cursorPage.BeforeAt, cursorPage.BeforeID
	}
	if page.Validate() != nil {
		return domain.TimeRange{}, domain.Page{}, domain.ErrInvalid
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

func (handler *managementHandler) serveOverview(response http.ResponseWriter, ctx context.Context, scope domain.DataScopeKind, principal domain.ManagementPrincipal, value domain.TimeRange) {
	result, err := handler.application.ReadOverview(ctx, principal, scope, value)
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	writeManagementJSON(response, http.StatusOK, newOverviewResponse(scope, result))
}

func (handler *managementHandler) serveInvocations(response http.ResponseWriter, ctx context.Context, scope domain.DataScopeKind, principal domain.ManagementPrincipal, value domain.TimeRange, page domain.Page) {
	result, err := handler.application.ReadInvocations(ctx, principal, scope, value, page)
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

func (handler *managementHandler) serveLedger(response http.ResponseWriter, ctx context.Context, scope domain.DataScopeKind, principal domain.ManagementPrincipal, value domain.TimeRange, page domain.Page) {
	result, err := handler.application.ReadLedger(ctx, principal, scope, value, page)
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

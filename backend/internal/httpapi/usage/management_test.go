package usage

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strconv"
	"strings"
	"testing"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
	protocol "github.com/domainry/praxis-protocol/go/v9"
)

func TestManagementEndpointPoliciesExecuteFormalSecurityContract(t *testing.T) {
	policies, err := buildManagementEndpointPolicies([]string{"https://console.example.test"})
	if err != nil || len(policies) != 10 {
		t.Fatalf("policies=%d error=%v", len(policies), err)
	}
	for _, policy := range policies {
		if policy.CredentialMode != protocol.ManagementCredentialBearerOnly || policy.CSRF != protocol.ManagementCSRFNotApplicableBearerOnly ||
			policy.RateLimitScope != domain.ManagementRateLimitScopeTenantUserEndpoint || policy.RateLimit.MaximumRequests == 0 {
			t.Fatalf("incomplete policy: %#v", policy)
		}
		if policy.Kind == protocol.ManagementEndpointWrite &&
			(!policy.CORS.RequireOrigin || policy.Idempotency != protocol.ManagementIdempotencyRequired || !policy.Assurance.ReauthorizationRequired) {
			t.Fatalf("incomplete mutation policy: %#v", policy)
		}
		if policy.ID == "usage.credit.adjust" {
			foundReason := false
			for _, field := range policy.Body.Fields {
				foundReason = foundReason || field.JSONPointer == "/reason" && field.Kind == protocol.ManagementContentPlainText && field.Required
			}
			if !foundReason {
				t.Fatalf("adjustment reason is not declared PlainText: %#v", policy)
			}
		}
	}
}

func TestManagementOwnOverviewDerivesScopeAndMinimizesProjection(t *testing.T) {
	now := time.Now().UTC().Truncate(time.Millisecond)
	application := &managementApplicationStub{overview: handlers.UsageOverview{
		Balance:   handlers.BalanceAggregate{AccountCount: 1, BaseCreditUnits: 100, RemainingCreditUnits: 75},
		Aggregate: handlers.UsageAggregate{InvocationCount: 2, InputTokens: 12, ProviderCostMicros: 99},
	}}
	handler := newManagementTestHandler(t, managementIdentityPrincipal("tenant-a", "user-a", domain.CapabilityOwnRead), application, nil)
	request := managementRequest(http.MethodGet, managementPath("/me/overview", now.Add(-time.Hour), now, ""))
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)

	if response.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
	if application.overviewCalls != 1 || application.scope != (handlers.DataScope{Kind: handlers.DataScopeOwn, TenantID: "tenant-a", UserID: "user-a"}) {
		t.Fatalf("calls=%d scope=%#v", application.overviewCalls, application.scope)
	}
	body := response.Body.String()
	for _, forbidden := range []string{"tenant-a", "user-a", "provider_cost_micros", "AuthorizationRevision", "AccessBundle"} {
		if strings.Contains(body, forbidden) {
			t.Fatalf("own projection exposed %q: %s", forbidden, body)
		}
	}
	if !strings.Contains(body, `"scope":"own"`) || !strings.Contains(body, `"account_count":1`) {
		t.Fatalf("own projection missing expected facts: %s", body)
	}
}

func TestManagementTenantInvocationUsesPrincipalTenantAndReturnsAdminProjection(t *testing.T) {
	now := time.Now().UTC().Truncate(time.Millisecond)
	application := &managementApplicationStub{invocations: handlers.InvocationList{Items: []handlers.InvocationItem{{
		InvocationID: "invocation-a", RequestID: "request-a", UserID: "user-a", RouteKey: "route-a",
		Protocol: "openai_responses", Provider: "openai", ProviderModel: "<script>alert(1)</script>",
		Outcome: "completed", UsageSource: "provider", UsageTrusted: true,
		Tokens: domain.TokenUsage{Input: 2, Output: 3}, ChargedCreditUnits: 4, ProviderCostMicros: 5,
		OccurredAt: now.Add(-time.Minute), RecordedAt: now,
	}}}}
	handler := newManagementTestHandler(t, managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityTenantRead), application, nil)
	request := managementRequest(http.MethodGet, managementPath("/tenant/invocations", now.Add(-time.Hour), now, "limit=10"))
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)

	if response.Code != http.StatusOK || application.scope != (handlers.DataScope{Kind: handlers.DataScopeTenant, TenantID: "tenant-a"}) {
		t.Fatalf("status=%d scope=%#v body=%s", response.Code, application.scope, response.Body.String())
	}
	body := response.Body.String()
	if !strings.Contains(body, `"user_id":"user-a"`) || !strings.Contains(body, `"provider_cost_micros":5`) {
		t.Fatalf("tenant projection missing admin facts: %s", body)
	}
	if strings.Contains(body, "<script>") || !strings.Contains(body, `\u003cscript\u003e`) {
		t.Fatalf("JSON projection did not HTML-escape provider data: %s", body)
	}
}

func TestManagementCannotWidenOwnScopeOrSelfReportTenant(t *testing.T) {
	now := time.Now().UTC().Truncate(time.Millisecond)
	application := &managementApplicationStub{}
	handler := newManagementTestHandler(t, managementIdentityPrincipal("tenant-a", "user-a", domain.CapabilityOwnRead), application, nil)

	tenantRequest := managementRequest(http.MethodGet, managementPath("/tenant/overview", now.Add(-time.Hour), now, ""))
	tenantResponse := httptest.NewRecorder()
	handler.ServeHTTP(tenantResponse, tenantRequest)
	if tenantResponse.Code != http.StatusForbidden || application.overviewCalls != 0 {
		t.Fatalf("tenant escalation status=%d calls=%d", tenantResponse.Code, application.overviewCalls)
	}

	selfReported := managementRequest(http.MethodGet, managementPath("/me/overview", now.Add(-time.Hour), now, "tenant_id=tenant-b"))
	selfReportedResponse := httptest.NewRecorder()
	handler.ServeHTTP(selfReportedResponse, selfReported)
	if selfReportedResponse.Code != http.StatusBadRequest || application.overviewCalls != 0 {
		t.Fatalf("self-reported tenant status=%d calls=%d", selfReportedResponse.Code, application.overviewCalls)
	}

	headerRequest := managementRequest(http.MethodGet, managementPath("/me/overview", now.Add(-time.Hour), now, ""))
	headerRequest.Header.Set("X-Tenant-ID", "tenant-b")
	headerResponse := httptest.NewRecorder()
	handler.ServeHTTP(headerResponse, headerRequest)
	if headerResponse.Code != http.StatusBadRequest || application.overviewCalls != 0 {
		t.Fatalf("tenant header status=%d calls=%d", headerResponse.Code, application.overviewCalls)
	}
}

func TestManagementRejectsAmbiguousCredentialsAndNonHumanPrincipal(t *testing.T) {
	now := time.Now().UTC().Truncate(time.Millisecond)
	path := managementPath("/me/overview", now.Add(-time.Hour), now, "")
	application := &managementApplicationStub{}
	principal := managementIdentityPrincipal("tenant-a", "user-a", domain.CapabilityOwnRead)
	handler := newManagementTestHandler(t, principal, application, nil)

	missing := httptest.NewRequest(http.MethodGet, path, nil)
	missing.Header.Set("Accept", "application/json")
	missingResponse := httptest.NewRecorder()
	handler.ServeHTTP(missingResponse, missing)
	if missingResponse.Code != http.StatusUnauthorized || missingResponse.Header().Get("WWW-Authenticate") != "Bearer" {
		t.Fatalf("missing credential status=%d headers=%v", missingResponse.Code, missingResponse.Header())
	}

	duplicate := managementRequest(http.MethodGet, path)
	duplicate.Header.Add("Authorization", "Bearer second-token")
	duplicateResponse := httptest.NewRecorder()
	handler.ServeHTTP(duplicateResponse, duplicate)
	if duplicateResponse.Code != http.StatusUnauthorized {
		t.Fatalf("duplicate credential status=%d body=%s", duplicateResponse.Code, duplicateResponse.Body.String())
	}

	ambiguous := managementRequest(http.MethodGet, path)
	ambiguous.Header.Set("Authorization", "Bearer  management-token")
	ambiguousResponse := httptest.NewRecorder()
	handler.ServeHTTP(ambiguousResponse, ambiguous)
	if ambiguousResponse.Code != http.StatusUnauthorized {
		t.Fatalf("ambiguous credential status=%d body=%s", ambiguousResponse.Code, ambiguousResponse.Body.String())
	}

	ambientCookie := managementRequest(http.MethodGet, path)
	ambientCookie.Header.Set("Cookie", "session=ambient")
	ambientCookieResponse := httptest.NewRecorder()
	handler.ServeHTTP(ambientCookieResponse, ambientCookie)
	if ambientCookieResponse.Code != http.StatusUnauthorized {
		t.Fatalf("ambient cookie status=%d body=%s", ambientCookieResponse.Code, ambientCookieResponse.Body.String())
	}

	workloadPrincipal := principal
	workloadPrincipal.Workload = &identitysdk.WorkflowWorkloadPrincipalContext{WorkflowKey: "workflow-a"}
	workloadHandler := newManagementTestHandler(t, workloadPrincipal, application, nil)
	workloadResponse := httptest.NewRecorder()
	workloadHandler.ServeHTTP(workloadResponse, managementRequest(http.MethodGet, path))
	if workloadResponse.Code != http.StatusForbidden || application.overviewCalls != 0 {
		t.Fatalf("workload status=%d calls=%d", workloadResponse.Code, application.overviewCalls)
	}

	mismatch := principal
	bundle := *mismatch.AccessBundle
	bundle.Subject.TenantID = "tenant-b"
	mismatch.AccessBundle = &bundle
	mismatchHandler := newManagementTestHandler(t, mismatch, application, nil)
	mismatchResponse := httptest.NewRecorder()
	mismatchHandler.ServeHTTP(mismatchResponse, managementRequest(http.MethodGet, path))
	if mismatchResponse.Code != http.StatusForbidden || application.overviewCalls != 0 {
		t.Fatalf("bundle mismatch status=%d calls=%d", mismatchResponse.Code, application.overviewCalls)
	}

	expired := principal
	expiredBundle := *expired.AccessBundle
	expiredBundle.ExpiresAt = time.Now().UTC().Add(-time.Minute)
	expired.AccessBundle = &expiredBundle
	expiredHandler := newManagementTestHandler(t, expired, application, nil)
	expiredResponse := httptest.NewRecorder()
	expiredHandler.ServeHTTP(expiredResponse, managementRequest(http.MethodGet, path))
	if expiredResponse.Code != http.StatusForbidden || application.overviewCalls != 0 {
		t.Fatalf("expired bundle status=%d calls=%d", expiredResponse.Code, application.overviewCalls)
	}
}

func TestManagementCORSIsExactAndCredentialFree(t *testing.T) {
	now := time.Now().UTC().Truncate(time.Millisecond)
	application := &managementApplicationStub{}
	handler := newManagementTestHandler(
		t,
		managementIdentityPrincipal("tenant-a", "user-a", domain.CapabilityOwnRead),
		application,
		[]string{"https://console.example.test"},
	)
	path := managementPath("/me/overview", now.Add(-time.Hour), now, "")

	allowed := managementRequest(http.MethodGet, path)
	allowed.Header.Set("Origin", "https://console.example.test")
	allowedResponse := httptest.NewRecorder()
	handler.ServeHTTP(allowedResponse, allowed)
	if allowedResponse.Code != http.StatusOK || allowedResponse.Header().Get("Access-Control-Allow-Origin") != "https://console.example.test" ||
		allowedResponse.Header().Get("Access-Control-Allow-Credentials") != "" {
		t.Fatalf("allowed CORS status=%d headers=%v", allowedResponse.Code, allowedResponse.Header())
	}

	forbidden := managementRequest(http.MethodGet, path)
	forbidden.Header.Set("Origin", "https://console.example.test.attacker.invalid")
	forbiddenResponse := httptest.NewRecorder()
	handler.ServeHTTP(forbiddenResponse, forbidden)
	if forbiddenResponse.Code != http.StatusForbidden || forbiddenResponse.Header().Get("Access-Control-Allow-Origin") != "" {
		t.Fatalf("forbidden CORS status=%d headers=%v", forbiddenResponse.Code, forbiddenResponse.Header())
	}

	preflight := httptest.NewRequest(http.MethodOptions, path, nil)
	preflight.Header.Set("Origin", "https://console.example.test")
	preflight.Header.Set("Access-Control-Request-Method", http.MethodGet)
	preflight.Header.Set("Access-Control-Request-Headers", "Authorization")
	preflightResponse := httptest.NewRecorder()
	handler.ServeHTTP(preflightResponse, preflight)
	if preflightResponse.Code != http.StatusNoContent || preflightResponse.Header().Get("Access-Control-Allow-Headers") != "Authorization" ||
		preflightResponse.Header().Get("Access-Control-Allow-Credentials") != "" {
		t.Fatalf("preflight status=%d headers=%v", preflightResponse.Code, preflightResponse.Header())
	}

	badPreflight := preflight.Clone(preflight.Context())
	badPreflight.Header = preflight.Header.Clone()
	badPreflight.Header.Set("Access-Control-Request-Headers", "Authorization, X-Tenant-ID")
	badPreflightResponse := httptest.NewRecorder()
	handler.ServeHTTP(badPreflightResponse, badPreflight)
	if badPreflightResponse.Code != http.StatusForbidden {
		t.Fatalf("bad preflight status=%d", badPreflightResponse.Code)
	}
}

func TestManagementCreatePolicyUsesTrustedPrincipalAndOnlineAuthorization(t *testing.T) {
	application := &managementApplicationStub{createResult: domain.Policy{
		PolicyID: "policy-a", TenantID: "tenant-a", ScopeType: domain.ScopeUser,
		SubjectID: "user-b", Period: "monthly", BaseCreditUnits: 500, Status: "active", Revision: 1,
	}}
	authorization := &managementAuthorizationStub{}
	limiter := &managementRateLimiterStub{}
	auditor := &managementAuditorStub{}
	dependencies := managementTestDependencies(
		&managementAuthenticatorStub{principal: managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityPolicyManage)},
		application,
		[]string{"https://console.example.test"},
	)
	dependencies.Authorization, dependencies.RateLimiter, dependencies.Auditor = authorization, limiter, auditor
	handler, err := NewManagement(dependencies)
	if err != nil {
		t.Fatal(err)
	}
	body := `{"policy_id":"policy-a","scope_type":"user","subject_id":"user-b","period":"monthly","base_credit_units":500}`
	request := managementWriteRequest(ManagementBasePath+"/tenant/policies/create", body, "policy-a")
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)

	if response.Code != http.StatusCreated || response.Header().Get("ETag") != `"1"` ||
		response.Header().Get("Access-Control-Expose-Headers") != "ETag, Idempotency-Replayed" {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
	if application.createPrincipal.TenantID != "tenant-a" || application.createPrincipal.SubjectID != "admin-a" ||
		application.createCommand.PolicyID != "policy-a" || application.createCommand.SubjectID != "user-b" {
		t.Fatalf("principal=%#v command=%#v", application.createPrincipal, application.createCommand)
	}
	if limiter.request != (domain.ManagementRateLimitRequest{
		TenantID: "tenant-a", UserID: "admin-a", EndpointPolicy: "usage.policy.create",
		Scope: domain.ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 30, WindowSeconds: 60,
	}) {
		t.Fatalf("rate limit request=%#v", limiter.request)
	}
	if authorization.request.Access != (identitysdk.AccessRequest{ObjectKey: "usage.policy", Action: "manage"}) ||
		authorization.request.Identity.Principal.TenantID != "tenant-a" ||
		authorization.request.Facts["tenant_id"] != "tenant-a" ||
		authorization.request.Facts["endpoint_policy"] != "usage.policy.create" {
		t.Fatalf("reauthorization request=%#v", authorization.request)
	}
	if len(auditor.events) != 0 || strings.Contains(response.Body.String(), "tenant-a") || strings.Contains(response.Body.String(), "revision-a") {
		t.Fatalf("events=%#v body=%s", auditor.events, response.Body.String())
	}
}

func TestManagementWriteRequestRejectsAmbiguityAndSelfReportedTenant(t *testing.T) {
	tests := []struct {
		name   string
		body   string
		mutate func(*http.Request)
		status int
	}{
		{name: "missing origin", body: `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, mutate: func(request *http.Request) { request.Header.Del("Origin") }, status: http.StatusForbidden},
		{name: "wrong origin", body: `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, mutate: func(request *http.Request) {
			request.Header.Set("Origin", "https://console.example.test.attacker.invalid")
		}, status: http.StatusForbidden},
		{name: "missing content type", body: `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, mutate: func(request *http.Request) { request.Header.Del("Content-Type") }, status: http.StatusBadRequest},
		{name: "missing idempotency", body: `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, mutate: func(request *http.Request) { request.Header.Del("Idempotency-Key") }, status: http.StatusBadRequest},
		{name: "duplicate idempotency", body: `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, mutate: func(request *http.Request) { request.Header.Add("Idempotency-Key", "policy-b") }, status: http.StatusBadRequest},
		{name: "self reported tenant header", body: `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, mutate: func(request *http.Request) { request.Header.Set("X-Tenant-ID", "tenant-b") }, status: http.StatusBadRequest},
		{name: "self reported tenant body", body: `{"tenant_id":"tenant-b","policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, status: http.StatusBadRequest},
		{name: "duplicate json member", body: `{"policy_id":"policy-a","policy_id":"policy-b","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, status: http.StatusBadRequest},
		{name: "trailing json", body: `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}{}`, status: http.StatusBadRequest},
		{name: "idempotency mismatch", body: `{"policy_id":"policy-b","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, status: http.StatusBadRequest},
		{name: "query string", body: `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`, mutate: func(request *http.Request) { request.URL.RawQuery = "tenant_id=tenant-b" }, status: http.StatusBadRequest},
		{name: "oversized body", body: strings.Repeat(" ", (4<<10)+1), status: http.StatusBadRequest},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			application := &managementApplicationStub{}
			handler := newManagementTestHandler(
				t,
				managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityPolicyManage),
				application,
				[]string{"https://console.example.test"},
			)
			request := managementWriteRequest(ManagementBasePath+"/tenant/policies/create", test.body, "policy-a")
			if test.mutate != nil {
				test.mutate(request)
			}
			response := httptest.NewRecorder()
			handler.ServeHTTP(response, request)
			if response.Code != test.status || application.createCommand != (handlers.CreatePolicyCommand{}) {
				t.Fatalf("status=%d command=%#v body=%s", response.Code, application.createCommand, response.Body.String())
			}
		})
	}
}

func TestManagementWriteRateLimitAndReauthorizationFailClosedWithLowSensitivityAudit(t *testing.T) {
	principal := managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityPolicyManage)
	body := `{"policy_id":"policy-a","scope_type":"tenant","subject_id":"","period":"monthly","base_credit_units":100}`
	tests := []struct {
		name          string
		limiter       *managementRateLimiterStub
		authorization *managementAuthorizationStub
		status        int
		code          string
		reason        string
	}{
		{name: "rate limited", limiter: &managementRateLimiterStub{decision: domain.ManagementRateLimitDecision{RetryAfter: 1500 * time.Millisecond}}, authorization: &managementAuthorizationStub{}, status: http.StatusTooManyRequests, code: "rate_limited", reason: "rate_limited"},
		{name: "rate limiter unavailable", limiter: &managementRateLimiterStub{err: errors.New("database contains secret")}, authorization: &managementAuthorizationStub{}, status: http.StatusServiceUnavailable, code: "rate_limit_unavailable", reason: "rate_limit_unavailable"},
		{name: "reauthorization denied", limiter: &managementRateLimiterStub{}, authorization: deniedManagementAuthorization(principal, false), status: http.StatusForbidden, code: "permission_denied", reason: "reauthorization_denied"},
		{name: "reauthorization mismatch", limiter: &managementRateLimiterStub{}, authorization: deniedManagementAuthorization(principal, true), status: http.StatusServiceUnavailable, code: "identity_unavailable", reason: "reauthorization_decision_invalid"},
		{name: "reauthorization unavailable", limiter: &managementRateLimiterStub{}, authorization: &managementAuthorizationStub{err: errors.New("identity backend management-token")}, status: http.StatusServiceUnavailable, code: "identity_unavailable", reason: "reauthorization_unavailable"},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			application := &managementApplicationStub{}
			auditor := &managementAuditorStub{}
			dependencies := managementTestDependencies(&managementAuthenticatorStub{principal: principal}, application, []string{"https://console.example.test"})
			dependencies.Authorization, dependencies.RateLimiter, dependencies.Auditor = test.authorization, test.limiter, auditor
			handler, err := NewManagement(dependencies)
			if err != nil {
				t.Fatal(err)
			}
			request := managementWriteRequest(ManagementBasePath+"/tenant/policies/create", body, "policy-a")
			request.Header.Set("Authorization", "Bearer super-secret-token")
			response := httptest.NewRecorder()
			handler.ServeHTTP(response, request)
			if response.Code != test.status || !strings.Contains(response.Body.String(), `"code":"usage.`+test.code+`"`) ||
				strings.Contains(response.Body.String(), "secret") || application.createCommand != (handlers.CreatePolicyCommand{}) {
				t.Fatalf("status=%d command=%#v body=%s", response.Code, application.createCommand, response.Body.String())
			}
			if len(auditor.events) != 1 || auditor.events[0].Reason != test.reason ||
				auditor.events[0].TenantID != "tenant-a" || auditor.events[0].UserID != "admin-a" ||
				auditor.events[0].OriginDigest != domain.Fingerprint("https://console.example.test") {
				t.Fatalf("audit events=%#v", auditor.events)
			}
			encoded, err := json.Marshal(auditor.events[0])
			if err != nil {
				t.Fatal(err)
			}
			for _, forbidden := range []string{"super-secret-token", body, "policy-a:revision", "https://console.example.test"} {
				if strings.Contains(string(encoded), forbidden) {
					t.Fatalf("audit leaked %q: %s", forbidden, encoded)
				}
			}
		})
	}
}

func TestManagementWritePreflightRequiresExactHeaders(t *testing.T) {
	handler := newManagementTestHandler(
		t,
		managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityPolicyManage),
		&managementApplicationStub{},
		[]string{"https://console.example.test"},
	)
	request := httptest.NewRequest(http.MethodOptions, ManagementBasePath+"/tenant/policies/create", nil)
	request.Header.Set("Origin", "https://console.example.test")
	request.Header.Set("Access-Control-Request-Method", http.MethodPost)
	request.Header.Set("Access-Control-Request-Headers", "Idempotency-Key, Authorization, Content-Type")
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusNoContent || response.Header().Get("Access-Control-Allow-Methods") != http.MethodPost ||
		response.Header().Get("Access-Control-Allow-Headers") != "Authorization, Content-Type, Idempotency-Key" ||
		response.Header().Get("Access-Control-Allow-Credentials") != "" {
		t.Fatalf("status=%d headers=%v", response.Code, response.Header())
	}

	request.Header.Set("Access-Control-Request-Headers", "Authorization, Content-Type")
	badResponse := httptest.NewRecorder()
	handler.ServeHTTP(badResponse, request)
	if badResponse.Code != http.StatusForbidden {
		t.Fatalf("status=%d body=%s", badResponse.Code, badResponse.Body.String())
	}

	update := httptest.NewRequest(http.MethodOptions, ManagementBasePath+"/tenant/policies/update", nil)
	update.Header.Set("Origin", "https://console.example.test")
	update.Header.Set("Access-Control-Request-Method", http.MethodPost)
	update.Header.Set("Access-Control-Request-Headers", "Authorization, Content-Type, Idempotency-Key, If-Match")
	updateResponse := httptest.NewRecorder()
	handler.ServeHTTP(updateResponse, update)
	if updateResponse.Code != http.StatusNoContent ||
		updateResponse.Header().Get("Access-Control-Allow-Headers") != "Authorization, Content-Type, Idempotency-Key, If-Match" {
		t.Fatalf("update status=%d headers=%v", updateResponse.Code, updateResponse.Header())
	}
}

func TestManagementAdjustmentRejectsMarkupBeforeApplication(t *testing.T) {
	application := &managementApplicationStub{}
	handler := newManagementTestHandler(
		t,
		managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityCreditAdjust),
		application,
		[]string{"https://console.example.test"},
	)
	body := `{"adjustment_id":"adjustment-a","policy_id":"policy-a","credit_delta_units":10,"reason":"<img src=x onerror=alert(1)>"}`
	request := managementWriteRequest(ManagementBasePath+"/tenant/credit-adjustments", body, "adjustment-a")
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusBadRequest || application.adjustCommand != (handlers.AdjustCreditsCommand{}) ||
		strings.Contains(response.Body.String(), "img") {
		t.Fatalf("status=%d command=%#v body=%s", response.Code, application.adjustCommand, response.Body.String())
	}
}

func TestManagementUpdatePolicyBindsIdempotencyToExpectedRevision(t *testing.T) {
	application := &managementApplicationStub{
		updateResult: domain.Policy{
			PolicyID: "policy-a", TenantID: "tenant-a", ScopeType: domain.ScopeTenant,
			Period: "monthly", BaseCreditUnits: 250, Status: "active", Revision: 2,
		},
		updateReplayed: true,
	}
	handler := newManagementTestHandler(
		t,
		managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityPolicyManage),
		application,
		[]string{"https://console.example.test"},
	)
	body := `{"policy_id":"policy-a","base_credit_units":250,"status":"active"}`
	request := managementWriteRequest(ManagementBasePath+"/tenant/policies/update", body, "policy-a:revision:1")
	request.Header.Set("If-Match", `"1"`)
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusOK || application.updateCommand.ExpectedRevision != 1 ||
		response.Header().Get("ETag") != `"2"` || response.Header().Get("Idempotency-Replayed") != "true" ||
		response.Header().Get("Access-Control-Expose-Headers") != "ETag, Idempotency-Replayed" ||
		!strings.Contains(response.Body.String(), `"replayed":true`) {
		t.Fatalf("status=%d command=%#v body=%s", response.Code, application.updateCommand, response.Body.String())
	}

	request = managementWriteRequest(ManagementBasePath+"/tenant/policies/update", body, "policy-a:revision:2")
	badResponse := httptest.NewRecorder()
	handler.ServeHTTP(badResponse, request)
	if badResponse.Code != http.StatusBadRequest {
		t.Fatalf("status=%d body=%s", badResponse.Code, badResponse.Body.String())
	}
}

func TestManagementPolicyUpdateRequiresCanonicalStrongIfMatch(t *testing.T) {
	for _, test := range []struct {
		name   string
		values []string
		valid  bool
	}{
		{name: "valid", values: []string{`"12"`}, valid: true},
		{name: "missing"},
		{name: "weak", values: []string{`W/"12"`}},
		{name: "unquoted", values: []string{"12"}},
		{name: "leading zero", values: []string{`"012"`}},
		{name: "zero", values: []string{`"0"`}},
		{name: "increment overflow", values: []string{`"9223372036854775807"`}},
		{name: "duplicate", values: []string{`"1"`, `"1"`}},
	} {
		t.Run(test.name, func(t *testing.T) {
			request := httptest.NewRequest(http.MethodPost, "/", nil)
			for _, value := range test.values {
				request.Header.Add("If-Match", value)
			}
			got, err := expectedPolicyRevision(request)
			if test.valid && (err != nil || got != 12) {
				t.Fatalf("revision=%d error=%v", got, err)
			}
			if !test.valid && !errors.Is(err, domain.ErrInvalid) {
				t.Fatalf("revision=%d error=%v", got, err)
			}
		})
	}

	for _, policy := range managementEndpointPolicyTemplates {
		if policy.ExpectedVersionRequired != (policy.ID == "usage.policy.update") {
			t.Fatalf("policy=%s expected_version_required=%t", policy.ID, policy.ExpectedVersionRequired)
		}
	}
}

func TestManagementAdjustmentReturnsMinimalTenantBoundReceipt(t *testing.T) {
	now := time.Now().UTC().Truncate(time.Millisecond)
	application := &managementApplicationStub{adjustResult: domain.CreditAdjustment{
		AdjustmentID: "adjustment-a", CommandDigest: domain.Fingerprint("command"),
		AdjustmentDigest: domain.Fingerprint("adjustment"), TenantID: "tenant-a",
		AccountID: "account-a", PolicyID: "policy-a", PolicyRevision: 2,
		ScopeType: domain.ScopeUser, SubjectID: "user-b",
		PeriodStart: now.Add(-time.Hour), PeriodEnd: now.Add(time.Hour),
		CreditDeltaUnits: 10, AdjustedCreditUnits: 10, ConsumedCreditUnits: 2,
		RemainingCreditUnits: 108, Reason: "approved capacity",
		ActorID: "admin-a", AuthorizationRevision: "revision-a", CreatedAt: now,
	}}
	handler := newManagementTestHandler(
		t,
		managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityCreditAdjust),
		application,
		[]string{"https://console.example.test"},
	)
	body := `{"adjustment_id":"adjustment-a","policy_id":"policy-a","credit_delta_units":10,"reason":"approved capacity"}`
	request := managementWriteRequest(ManagementBasePath+"/tenant/credit-adjustments", body, "adjustment-a")
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusCreated || application.adjustPrincipal.TenantID != "tenant-a" ||
		application.adjustCommand.Reason != "approved capacity" ||
		strings.Contains(response.Body.String(), "tenant-a") || strings.Contains(response.Body.String(), "revision-a") ||
		strings.Contains(response.Body.String(), "command_digest") || strings.Contains(response.Body.String(), "adjustment_digest") {
		t.Fatalf("status=%d principal=%#v command=%#v body=%s", response.Code, application.adjustPrincipal, application.adjustCommand, response.Body.String())
	}
}

func TestManagementCursorCannotCrossScopeOrResource(t *testing.T) {
	now := time.Now().UTC().Truncate(time.Millisecond)
	application := &managementApplicationStub{invocations: handlers.InvocationList{
		Items:        []handlers.InvocationItem{{InvocationID: "invocation-a", RequestID: "request-a", UserID: "user-a", OccurredAt: now, RecordedAt: now}},
		NextBeforeAt: now, NextBeforeID: "invocation-a",
	}}
	principal := managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityOwnRead, domain.CapabilityTenantRead)
	handler := newManagementTestHandler(t, principal, application, nil)
	first := managementRequest(http.MethodGet, managementPath("/me/invocations", now.Add(-time.Hour), now, "limit=1"))
	firstResponse := httptest.NewRecorder()
	handler.ServeHTTP(firstResponse, first)
	if firstResponse.Code != http.StatusOK {
		t.Fatalf("first page status=%d body=%s", firstResponse.Code, firstResponse.Body.String())
	}
	var body struct {
		NextCursor string `json:"next_cursor"`
	}
	if err := json.Unmarshal(firstResponse.Body.Bytes(), &body); err != nil || body.NextCursor == "" {
		t.Fatalf("cursor response=%q error=%v", firstResponse.Body.String(), err)
	}
	crossScope := managementRequest(
		http.MethodGet,
		managementPath("/tenant/invocations", now.Add(-time.Hour), now, "limit=1&cursor="+url.QueryEscape(body.NextCursor)),
	)
	crossScopeResponse := httptest.NewRecorder()
	handler.ServeHTTP(crossScopeResponse, crossScope)
	if crossScopeResponse.Code != http.StatusBadRequest || application.invocationCalls != 1 {
		t.Fatalf("cross-scope status=%d calls=%d", crossScopeResponse.Code, application.invocationCalls)
	}
}

func TestManagementPolicyListUsesPrincipalTenantAndOpaqueCursor(t *testing.T) {
	application := &managementApplicationStub{policies: handlers.PolicyList{
		Items: []domain.Policy{{
			PolicyID: "policy-a", TenantID: "tenant-a", ScopeType: domain.ScopeTenant,
			Period: "monthly", BaseCreditUnits: 100, Status: "active", Revision: 1,
		}},
		NextAfterID: "policy-a",
	}}
	handler := newManagementTestHandler(t, managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityPolicyManage), application, nil)
	request := managementRequest(http.MethodGet, ManagementBasePath+"/tenant/policies?limit=1")
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusOK || application.policyTenantID != "tenant-a" || application.policyPage.Limit != 1 ||
		strings.Contains(response.Body.String(), "tenant-a") || !strings.Contains(response.Body.String(), `"next_cursor"`) {
		t.Fatalf("status=%d tenant=%q page=%#v body=%s", response.Code, application.policyTenantID, application.policyPage, response.Body.String())
	}
	var body struct {
		NextCursor string `json:"next_cursor"`
	}
	if err := json.Unmarshal(response.Body.Bytes(), &body); err != nil || body.NextCursor == "" {
		t.Fatalf("body=%s error=%v", response.Body.String(), err)
	}
	request = managementRequest(http.MethodGet, ManagementBasePath+"/tenant/policies?limit=1&cursor="+url.QueryEscape(body.NextCursor))
	response = httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusOK || application.policyPage.AfterID != "policy-a" {
		t.Fatalf("status=%d page=%#v body=%s", response.Code, application.policyPage, response.Body.String())
	}
}

func TestManagementAuthenticationFailureDoesNotReflectTokenOrBackendError(t *testing.T) {
	now := time.Now().UTC().Truncate(time.Millisecond)
	secret := "super-secret-management-token"
	authenticator := &managementAuthenticatorStub{err: errors.New("backend rejected " + secret)}
	handler, err := NewManagement(managementTestDependencies(authenticator, &managementApplicationStub{}, nil))
	if err != nil {
		t.Fatal(err)
	}
	request := managementRequest(http.MethodGet, managementPath("/me/overview", now.Add(-time.Hour), now, ""))
	request.Header.Set("Authorization", "Bearer "+secret)
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusUnauthorized || strings.Contains(response.Body.String(), secret) || strings.Contains(response.Body.String(), "backend") {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
}

func newManagementTestHandler(t *testing.T, principal identitysdk.Principal, application *managementApplicationStub, origins []string) http.Handler {
	t.Helper()
	handler, err := NewManagement(managementTestDependencies(&managementAuthenticatorStub{principal: principal}, application, origins))
	if err != nil {
		t.Fatal(err)
	}
	return handler
}

func managementTestDependencies(
	authenticator identitysdk.PrincipalAuthenticator,
	application *managementApplicationStub,
	origins []string,
) ManagementDependencies {
	if len(origins) == 0 {
		origins = []string{"https://console.example.test"}
	}
	return ManagementDependencies{
		Authenticator: authenticator, Authorization: &managementAuthorizationStub{}, Application: application,
		Clock: managementClock{}, RateLimiter: &managementRateLimiterStub{}, Auditor: &managementAuditorStub{},
		AllowedOrigins: origins,
	}
}

func managementRequest(method, path string) *http.Request {
	request := httptest.NewRequest(method, path, nil)
	request.Header.Set("Authorization", "Bearer management-token")
	request.Header.Set("Accept", "application/json")
	return request
}

func managementWriteRequest(path, body, idempotencyKey string) *http.Request {
	request := httptest.NewRequest(http.MethodPost, path, strings.NewReader(body))
	request.Header.Set("Authorization", "Bearer management-token")
	request.Header.Set("Accept", "application/json")
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Idempotency-Key", idempotencyKey)
	request.Header.Set("Origin", "https://console.example.test")
	return request
}

func deniedManagementAuthorization(principal identitysdk.Principal, mismatch bool) *managementAuthorizationStub {
	decision := identitysdk.AccessDecision{
		UserID: principal.UserID, ObjectKey: "usage.policy", Action: "manage",
		Allowed: false, AuthorizationRevision: principal.AuthorizationRevision,
	}
	if mismatch {
		decision.Allowed = true
		decision.AuthorizationRevision = "revision-other"
	}
	return &managementAuthorizationStub{decision: decision, configured: true}
}

func managementPath(path string, from, to time.Time, extra string) string {
	query := "from_ms=" + strconv.FormatInt(from.UnixMilli(), 10) + "&to_ms=" + strconv.FormatInt(to.UnixMilli(), 10)
	if extra != "" {
		query += "&" + extra
	}
	return ManagementBasePath + path + "?" + query
}

func managementIdentityPrincipal(tenantID, userID string, capabilities ...string) identitysdk.Principal {
	grants := make([]identitysdk.FunctionGrant, 0, len(capabilities))
	policies := make([]identitysdk.DataPolicy, 0, len(capabilities))
	for _, capability := range capabilities {
		separator := strings.LastIndexByte(capability, '.')
		resource, action := capability[:separator], capability[separator+1:]
		grants = append(grants, identitysdk.FunctionGrant{Resource: identitysdk.ResourceType(resource), Action: identitysdk.Action(action), Effect: identitysdk.EffectAllow})
		policies = append(policies, identitysdk.DataPolicy{
			Key: capability, Resource: identitysdk.ResourceType(resource), Action: identitysdk.Action(action),
			Effect: identitysdk.EffectAllow, DataScopes: []identitysdk.DataScope{identitysdk.DataScopeAll},
		})
	}
	bundle := &identitysdk.AccessBundle{
		ContractVersion: identitysdk.CurrentPolicyBundleVersion, AuthorizationRevision: "revision-a",
		ExpiresAt:      time.Now().UTC().Add(time.Hour),
		Subject:        identitysdk.Subject{TenantID: identitysdk.TenantID(tenantID), SubjectID: identitysdk.SubjectID(userID)},
		FunctionGrants: grants, DataPolicies: policies,
	}
	return identitysdk.Principal{
		ContractVersion: identitysdk.PrincipalContextContractVersion, Known: true,
		TenantID: tenantID, UserID: userID, AuthorizationRevision: "revision-a", AccessBundle: bundle,
	}
}

type managementAuthenticatorStub struct {
	principal identitysdk.Principal
	err       error
}

func (stub *managementAuthenticatorStub) Authenticate(context.Context, string) (identitysdk.Principal, error) {
	return stub.principal, stub.err
}

type managementAuthorizationStub struct {
	decision   identitysdk.AccessDecision
	configured bool
	err        error
	request    identitysdk.DecisionRequest
}

func (stub *managementAuthorizationStub) ResolveAccess(context.Context, identitysdk.AccessBundleRequest) (identitysdk.AccessBundle, error) {
	return identitysdk.AccessBundle{}, errors.New("not implemented")
}

func (stub *managementAuthorizationStub) Reauthorize(_ context.Context, request identitysdk.DecisionRequest) (identitysdk.AccessDecision, error) {
	stub.request = request
	if stub.err != nil {
		return identitysdk.AccessDecision{}, stub.err
	}
	if stub.configured {
		return stub.decision, nil
	}
	return identitysdk.AccessDecision{
		UserID: request.Identity.Principal.UserID, ObjectKey: request.Access.ObjectKey,
		Action: request.Access.Action, Allowed: true,
		AuthorizationRevision: request.Identity.Principal.AuthorizationRevision,
	}, nil
}

type managementRateLimiterStub struct {
	decision domain.ManagementRateLimitDecision
	err      error
	request  domain.ManagementRateLimitRequest
}

func (stub *managementRateLimiterStub) AllowManagementRequest(_ context.Context, request domain.ManagementRateLimitRequest) (domain.ManagementRateLimitDecision, error) {
	stub.request = request
	if stub.err != nil {
		return domain.ManagementRateLimitDecision{}, stub.err
	}
	if stub.decision != (domain.ManagementRateLimitDecision{}) {
		return stub.decision, nil
	}
	return domain.ManagementRateLimitDecision{Allowed: true}, nil
}

type managementAuditorStub struct {
	events []domain.ManagementSecurityEvent
	err    error
}

func (stub *managementAuditorStub) RecordManagementSecurityEvent(_ context.Context, event domain.ManagementSecurityEvent) error {
	stub.events = append(stub.events, event)
	return stub.err
}

type managementClock struct{}

func (managementClock) Now() time.Time { return time.Now().UTC() }

type managementApplicationStub struct {
	scope           handlers.DataScope
	overviewCalls   int
	invocationCalls int
	ledgerCalls     int
	overview        handlers.UsageOverview
	invocations     handlers.InvocationList
	ledger          handlers.LedgerList
	policies        handlers.PolicyList
	policyPage      handlers.PolicyPage
	policyTenantID  string
	createPrincipal domain.ManagementPrincipal
	createCommand   handlers.CreatePolicyCommand
	createResult    domain.Policy
	createReplayed  bool
	createErr       error
	updatePrincipal domain.ManagementPrincipal
	updateCommand   handlers.UpdatePolicyCommand
	updateResult    domain.Policy
	updateReplayed  bool
	updateErr       error
	adjustPrincipal domain.ManagementPrincipal
	adjustCommand   handlers.AdjustCreditsCommand
	adjustResult    domain.CreditAdjustment
	adjustReplayed  bool
	adjustErr       error
}

func (stub *managementApplicationStub) ReadOverview(_ context.Context, principal domain.ManagementPrincipal, scope domain.DataScopeKind, value domain.TimeRange) (domain.UsageOverview, error) {
	stub.scope, stub.overviewCalls = domain.DataScope{Kind: scope, TenantID: principal.TenantID}, stub.overviewCalls+1
	if scope == domain.DataScopeOwn {
		stub.scope.UserID = principal.SubjectID
	}
	result := stub.overview
	result.Range = value
	return result, nil
}

func (stub *managementApplicationStub) ReadInvocations(_ context.Context, principal domain.ManagementPrincipal, scope domain.DataScopeKind, _ domain.TimeRange, _ domain.Page) (domain.InvocationList, error) {
	stub.scope, stub.invocationCalls = domain.DataScope{Kind: scope, TenantID: principal.TenantID}, stub.invocationCalls+1
	if scope == domain.DataScopeOwn {
		stub.scope.UserID = principal.SubjectID
	}
	return stub.invocations, nil
}

func (stub *managementApplicationStub) ReadLedger(_ context.Context, principal domain.ManagementPrincipal, scope domain.DataScopeKind, _ domain.TimeRange, _ domain.Page) (domain.LedgerList, error) {
	stub.scope, stub.ledgerCalls = domain.DataScope{Kind: scope, TenantID: principal.TenantID}, stub.ledgerCalls+1
	if scope == domain.DataScopeOwn {
		stub.scope.UserID = principal.SubjectID
	}
	return stub.ledger, nil
}

func (stub *managementApplicationStub) ReadPolicies(_ context.Context, principal domain.ManagementPrincipal, page domain.PolicyPage) (domain.PolicyList, error) {
	stub.policyTenantID, stub.policyPage = principal.TenantID, page
	return stub.policies, nil
}

func (stub *managementApplicationStub) CreatePolicy(_ context.Context, principal domain.ManagementPrincipal, command handlers.CreatePolicyCommand) (domain.Policy, bool, error) {
	stub.createPrincipal, stub.createCommand = principal, command
	return stub.createResult, stub.createReplayed, stub.createErr
}

func (stub *managementApplicationStub) UpdatePolicy(_ context.Context, principal domain.ManagementPrincipal, command handlers.UpdatePolicyCommand) (domain.Policy, bool, error) {
	stub.updatePrincipal, stub.updateCommand = principal, command
	return stub.updateResult, stub.updateReplayed, stub.updateErr
}

func (stub *managementApplicationStub) AdjustCredits(_ context.Context, principal domain.ManagementPrincipal, command handlers.AdjustCreditsCommand) (domain.CreditAdjustment, bool, error) {
	stub.adjustPrincipal, stub.adjustCommand = principal, command
	return stub.adjustResult, stub.adjustReplayed, stub.adjustErr
}

func TestPolicyThresholdsRequireTenantWebhook(t *testing.T) {
	for _, configured := range []bool{false, true} {
		application := &managementApplicationStub{createResult: domain.Policy{
			PolicyID: "policy-a", TenantID: "tenant-a", ScopeType: domain.ScopeUser, SubjectID: "user-b", Period: "monthly", BaseCreditUnits: 500, Status: "active", Revision: 1, AlertThresholds: "80,100"}}
		deps := managementTestDependencies(&managementAuthenticatorStub{principal: managementIdentityPrincipal("tenant-a", "admin-a", domain.CapabilityPolicyManage)}, application, []string{"https://console.example.test"})
		deps.WebhookConfigured = func(tenant string) bool { return tenant == "tenant-a" && configured }
		h, err := NewManagement(deps)
		if err != nil {
			t.Fatal(err)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, managementWriteRequest(ManagementBasePath+"/tenant/policies/create", `{"policy_id":"policy-a","scope_type":"user","subject_id":"user-b","period":"monthly","base_credit_units":500,"alert_thresholds":"80,100"}`, "policy-a"))
		if configured && (w.Code != 201 || application.createCommand.AlertThresholds != "80,100" || !strings.Contains(w.Body.String(), "80,100")) || !configured && (w.Code != 422 || application.createCommand.PolicyID != "") {
			t.Fatal(w.Code, w.Body.String())
		}
	}
}

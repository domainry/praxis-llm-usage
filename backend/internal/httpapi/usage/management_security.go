package usage

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"net"
	"net/http"
	"net/url"
	"sort"
	"strings"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	"github.com/domainry/praxis-protocol/go/v9/managementhttp"
)

type managementPolicyContextKey struct{}

func buildManagementOrigins(values []string, development bool) ([]string, error) {
	seen := make(map[string]struct{}, len(values))
	result := make([]string, 0, len(values))
	for _, value := range values {
		origin, err := normalizeManagementOrigin(value, development)
		if err != nil {
			return nil, err
		}
		if _, duplicate := seen[origin]; duplicate {
			return nil, errors.New("usage management origin is duplicated")
		}
		seen[origin] = struct{}{}
		result = append(result, origin)
	}
	if len(result) == 0 {
		return nil, errors.New("usage management origins are required")
	}
	sort.Strings(result)
	return result, nil
}

func normalizeManagementOrigin(value string, development bool) (string, error) {
	value = strings.TrimSpace(value)
	origin, err := url.Parse(value)
	if err != nil || value == "" || origin.Scheme == "" || origin.Host == "" || origin.User != nil ||
		origin.Path != "" || origin.RawPath != "" || origin.RawQuery != "" || origin.Fragment != "" {
		return "", errors.New("usage management origin is invalid")
	}
	scheme := strings.ToLower(origin.Scheme)
	host := strings.ToLower(strings.TrimSuffix(origin.Hostname(), "."))
	address := net.ParseIP(host)
	loopback := host == "localhost" || address != nil && address.IsLoopback()
	if scheme != "https" && (!development || scheme != "http" || !loopback) {
		return "", errors.New("usage management origin must use HTTPS")
	}
	if origin.Host != strings.ToLower(origin.Host) || host == "" {
		return "", errors.New("usage management origin is not canonical")
	}
	return scheme + "://" + origin.Host, nil
}

func (handler *managementHandler) withManagementPolicy(policy ManagementEndpointPolicy, next http.Handler) http.Handler {
	return http.HandlerFunc(func(response http.ResponseWriter, request *http.Request) {
		ctx := context.WithValue(request.Context(), managementPolicyContextKey{}, policy)
		next.ServeHTTP(response, request.WithContext(ctx))
	})
}

func managementPolicyFromContext(ctx context.Context) ManagementEndpointPolicy {
	if ctx != nil {
		if policy, ok := ctx.Value(managementPolicyContextKey{}).(ManagementEndpointPolicy); ok {
			return policy
		}
	}
	return ManagementEndpointPolicy{}
}

func (handler *managementHandler) requireManagementAccept(next http.Handler) http.Handler {
	return http.HandlerFunc(func(response http.ResponseWriter, request *http.Request) {
		values := request.Header.Values("Accept")
		if len(values) != 1 || strings.ToLower(strings.TrimSpace(values[0])) != "application/json" {
			handler.recordRequestRejection(request, "accept_invalid")
			writeManagementError(response, http.StatusBadRequest, "invalid_request")
			return
		}
		next.ServeHTTP(response, request)
	})
}

func writeManagementTransportRejection(response http.ResponseWriter, rejection managementhttp.Rejection) {
	code := "invalid_request"
	switch rejection.Status {
	case http.StatusUnauthorized:
		code = "unauthorized"
	case http.StatusForbidden:
		code = "origin_forbidden"
	case http.StatusNotFound:
		code = "not_found"
	case http.StatusServiceUnavailable:
		code = "unavailable"
	}
	if rejection.Status == http.StatusUnauthorized {
		response.Header().Set("WWW-Authenticate", "Bearer")
	}
	writeManagementError(response, rejection.Status, code)
}

func (handler *managementHandler) observeTransportRejection(event managementhttp.RejectionEvent) {
	method, err := domain.ParseManagementMethod(string(event.Method))
	if err != nil {
		return
	}
	handler.recordSecurityEvent(context.Background(), domain.ManagementSecurityEvent{
		Event:    domain.ManagementSecurityEventRejected,
		TenantID: event.Principal.TenantID, UserID: event.Principal.UserID,
		AuthorizationRevision: event.Principal.AuthorizationRevision,
		EndpointPolicy:        event.PolicyID, Method: method, Reason: transportRejectionReason(event.Reason),
		OriginDigest: event.OriginDigest, OccurredAt: handler.clock.Now().UTC(),
	})
}

func transportRejectionReason(reason string) string {
	switch reason {
	case managementhttp.CodeOriginRequired:
		return "origin_required"
	case managementhttp.CodeOriginForbidden:
		return "origin_forbidden"
	case managementhttp.CodePreflightInvalid:
		return "preflight_invalid"
	case managementhttp.CodeRouteNotFound:
		return "route_not_found"
	case managementhttp.CodeRequestTargetInvalid:
		return "request_target_invalid"
	case managementhttp.CodeAuthorizationInvalid:
		return "authorization_invalid"
	case managementhttp.CodeCSRFInvalid:
		return "csrf_invalid"
	default:
		return "request_shape_invalid"
	}
}

func (handler *managementHandler) identityError(response http.ResponseWriter, request *http.Request, status int, code string) {
	reason := "authentication_failed"
	publicCode := "unauthorized"
	if code == "auth.permission_denied" {
		status, publicCode, reason = http.StatusForbidden, code, "authorization_denied"
	} else if code == "auth.password_change_required" {
		status, publicCode, reason = http.StatusForbidden, code, "password_change_required"
	} else if status >= http.StatusInternalServerError {
		status, publicCode, reason = http.StatusServiceUnavailable, "identity_unavailable", "authentication_unavailable"
	}
	if status == http.StatusUnauthorized {
		response.Header().Set("WWW-Authenticate", "Bearer")
	}
	handler.recordRequestRejection(request, reason)
	writeManagementError(response, status, publicCode)
}

func (handler *managementHandler) recordRequestRejection(request *http.Request, reason string) {
	if request == nil {
		return
	}
	method, err := domain.ParseManagementMethod(request.Method)
	if err != nil {
		return
	}
	policy := managementPolicyFromContext(request.Context())
	event := domain.ManagementSecurityEvent{
		Event: domain.ManagementSecurityEventRejected, EndpointPolicy: policy.ID,
		Method: method, Reason: reason, OccurredAt: handler.clock.Now().UTC(),
	}
	if origins := request.Header.Values("Origin"); len(origins) == 1 {
		event.OriginDigest = domain.Fingerprint(origins[0])
	}
	if principal, ok := identitysdk.PrincipalFromContext(request.Context()); ok {
		event.TenantID, event.UserID = principal.TenantID, principal.UserID
		event.AuthorizationRevision = principal.AuthorizationRevision
	}
	handler.recordSecurityEvent(context.WithoutCancel(request.Context()), event)
}

func (handler *managementHandler) recordSecurityEvent(ctx context.Context, event domain.ManagementSecurityEvent) {
	random := make([]byte, 32)
	if _, err := rand.Read(random); err != nil {
		return
	}
	event.EventID = hex.EncodeToString(random)
	if event.Validate() != nil {
		return
	}
	auditContext, cancel := context.WithTimeout(ctx, 500*time.Millisecond)
	defer cancel()
	_ = handler.auditor.RecordManagementSecurityEvent(auditContext, event)
}

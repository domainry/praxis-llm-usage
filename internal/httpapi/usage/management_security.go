package usage

import (
	"errors"
	"net"
	"net/http"
	"net/url"
	"slices"
	"strings"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

const managementTokenLimit = 16 << 10

type managementOrigins struct {
	allowed map[string]struct{}
}

func newManagementOrigins(values []string, development bool) (managementOrigins, error) {
	result := managementOrigins{allowed: make(map[string]struct{}, len(values))}
	for _, value := range values {
		origin, err := normalizeManagementOrigin(value, development)
		if err != nil {
			return managementOrigins{}, err
		}
		if _, duplicate := result.allowed[origin]; duplicate {
			return managementOrigins{}, errors.New("usage management origin is duplicated")
		}
		result.allowed[origin] = struct{}{}
	}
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

func (origins managementOrigins) authorize(response http.ResponseWriter, request *http.Request) (bool, bool) {
	values := request.Header.Values("Origin")
	if len(values) == 0 {
		return false, true
	}
	if len(values) != 1 || strings.TrimSpace(values[0]) != values[0] {
		writeManagementError(response, http.StatusForbidden, "origin_forbidden")
		return false, false
	}
	if _, allowed := origins.allowed[values[0]]; !allowed {
		writeManagementError(response, http.StatusForbidden, "origin_forbidden")
		return false, false
	}
	response.Header().Set("Access-Control-Allow-Origin", values[0])
	response.Header().Add("Vary", "Origin")
	return true, true
}

func validateManagementRequestShape(request *http.Request, policy ManagementEndpointPolicy) (int, bool) {
	if request == nil || request.URL == nil || request.Method != policy.Method || len(request.TransferEncoding) != 0 {
		return http.StatusBadRequest, false
	}
	for _, header := range []string{
		"Cookie", "Forwarded", "X-Forwarded-For", "X-Forwarded-Host", "X-Forwarded-Proto",
		"X-Tenant-ID", "X-Domainry-Tenant-ID", "X-Praxis-Tenant-ID", "X-User-ID", "X-Domainry-User-ID",
		"X-Principal-ID", "X-Authorization-Revision", "DPoP", "Content-Encoding",
		"Access-Control-Request-Method", "Access-Control-Request-Headers",
		"Access-Control-Request-Private-Network",
	} {
		if len(request.Header.Values(header)) != 0 {
			return http.StatusBadRequest, false
		}
	}
	accepts := request.Header.Values("Accept")
	if len(accepts) != 1 || strings.TrimSpace(strings.ToLower(accepts[0])) != "application/json" {
		return http.StatusBadRequest, false
	}
	if policy.Write {
		if request.URL.RawQuery != "" || request.ContentLength < 1 || request.ContentLength > policy.BodyLimit ||
			request.Body == nil || request.Body == http.NoBody {
			return http.StatusBadRequest, false
		}
		contentTypes := request.Header.Values("Content-Type")
		if len(contentTypes) != 1 || strings.TrimSpace(strings.ToLower(contentTypes[0])) != "application/json" {
			return http.StatusBadRequest, false
		}
		idempotencyKeys := request.Header.Values("Idempotency-Key")
		if len(idempotencyKeys) != 1 || idempotencyKeys[0] != strings.TrimSpace(idempotencyKeys[0]) ||
			!domain.ValidIdentity(idempotencyKeys[0]) {
			return http.StatusBadRequest, false
		}
	} else if request.ContentLength > 0 || request.Body != nil && request.Body != http.NoBody ||
		len(request.Header.Values("Idempotency-Key")) != 0 || len(request.Header.Values("Content-Type")) != 0 {
		return http.StatusBadRequest, false
	}
	if !validManagementBearer(request) {
		return http.StatusUnauthorized, false
	}
	return http.StatusOK, true
}

func validManagementBearer(request *http.Request) bool {
	values := request.Header.Values("Authorization")
	if len(values) != 1 || strings.Contains(values[0], ",") {
		return false
	}
	parts := strings.Fields(values[0])
	return len(parts) == 2 && values[0] == parts[0]+" "+parts[1] && strings.EqualFold(parts[0], "Bearer") &&
		parts[1] == strings.TrimSpace(parts[1]) &&
		len(parts[1]) > 0 && len(parts[1]) <= managementTokenLimit && !strings.ContainsAny(parts[1], "\r\n")
}

func validateManagementPreflight(request *http.Request, policy ManagementEndpointPolicy, knownPath bool) bool {
	if request == nil || request.Method != http.MethodOptions || !knownPath ||
		request.ContentLength > 0 || len(request.TransferEncoding) != 0 || request.Body != nil && request.Body != http.NoBody {
		return false
	}
	for _, header := range []string{
		"Authorization", "Cookie", "Forwarded", "X-Forwarded-For", "X-Forwarded-Host", "X-Forwarded-Proto",
		"X-Tenant-ID", "X-Domainry-Tenant-ID", "X-Praxis-Tenant-ID", "X-User-ID", "X-Domainry-User-ID",
		"X-Principal-ID", "X-Authorization-Revision", "DPoP", "Idempotency-Key", "Content-Type",
		"Content-Encoding", "Access-Control-Request-Private-Network",
	} {
		if len(request.Header.Values(header)) != 0 {
			return false
		}
	}
	methods := request.Header.Values("Access-Control-Request-Method")
	if len(methods) != 1 || methods[0] != policy.Method {
		return false
	}
	values := request.Header.Values("Access-Control-Request-Headers")
	if len(values) != 1 {
		return false
	}
	headers := strings.Split(values[0], ",")
	for index := range headers {
		headers[index] = strings.ToLower(strings.TrimSpace(headers[index]))
	}
	slices.Sort(headers)
	expected := []string{"authorization"}
	if policy.Write {
		expected = []string{"authorization", "content-type", "idempotency-key"}
	}
	return slices.Equal(headers, expected)
}

func writeManagementPreflight(response http.ResponseWriter, policy ManagementEndpointPolicy) {
	response.Header().Set("Access-Control-Allow-Methods", policy.Method)
	allowedHeaders := "Authorization"
	if policy.Write {
		allowedHeaders = "Authorization, Content-Type, Idempotency-Key"
	}
	response.Header().Set("Access-Control-Allow-Headers", allowedHeaders)
	response.Header().Set("Access-Control-Max-Age", "600")
	response.Header().Add("Vary", "Access-Control-Request-Method")
	response.Header().Add("Vary", "Access-Control-Request-Headers")
	response.WriteHeader(http.StatusNoContent)
}

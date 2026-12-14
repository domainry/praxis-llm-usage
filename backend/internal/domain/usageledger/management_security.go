package usageledger

import (
	"encoding/hex"
	"time"
)

const (
	ManagementRateLimitScopeTenantUserEndpoint = "tenant_user_endpoint"
	MaximumManagementRateLimitRequests         = 10_000
	MaximumManagementRateLimitWindowSeconds    = 3_600
	ManagementSecurityEventRejected            = "usage.management.request_rejected"
)

type ManagementMethod string

const (
	ManagementMethodGet     ManagementMethod = "GET"
	ManagementMethodPost    ManagementMethod = "POST"
	ManagementMethodHead    ManagementMethod = "HEAD"
	ManagementMethodPut     ManagementMethod = "PUT"
	ManagementMethodPatch   ManagementMethod = "PATCH"
	ManagementMethodDelete  ManagementMethod = "DELETE"
	ManagementMethodOptions ManagementMethod = "OPTIONS"
)

func ParseManagementMethod(value string) (ManagementMethod, error) {
	method := ManagementMethod(value)
	if method.Validate() != nil {
		return "", ErrInvalid
	}
	return method, nil
}

func (method ManagementMethod) Validate() error {
	switch method {
	case ManagementMethodGet, ManagementMethodPost, ManagementMethodHead, ManagementMethodPut,
		ManagementMethodPatch, ManagementMethodDelete, ManagementMethodOptions:
		return nil
	default:
		return ErrInvalid
	}
}

type ManagementRateLimitRequest struct {
	TenantID        string
	UserID          string
	EndpointPolicy  string
	Scope           string
	MaximumRequests int64
	WindowSeconds   int64
}

func (request ManagementRateLimitRequest) hasValidSubject() bool {
	return ValidIdentity(request.TenantID) && ValidIdentity(request.UserID) && ValidIdentity(request.EndpointPolicy)
}

func (request ManagementRateLimitRequest) hasSupportedScope() bool {
	return request.Scope == ManagementRateLimitScopeTenantUserEndpoint
}

func (request ManagementRateLimitRequest) hasValidQuota() bool {
	return request.MaximumRequests >= 1 && request.MaximumRequests <= MaximumManagementRateLimitRequests
}

func (request ManagementRateLimitRequest) hasValidWindow() bool {
	return request.WindowSeconds >= 1 && request.WindowSeconds <= MaximumManagementRateLimitWindowSeconds
}

func (request ManagementRateLimitRequest) Validate() error {
	if !request.hasValidSubject() || !request.hasSupportedScope() ||
		!request.hasValidQuota() || !request.hasValidWindow() {
		return ErrInvalid
	}
	return nil
}

type ManagementRateLimitDecision struct {
	Allowed    bool
	RetryAfter time.Duration
}

func (decision ManagementRateLimitDecision) Validate() error {
	if decision.Allowed {
		if decision.RetryAfter != 0 {
			return ErrInvalid
		}
		return nil
	}
	if decision.RetryAfter <= 0 || decision.RetryAfter > time.Hour {
		return ErrInvalid
	}
	return nil
}

type ManagementSecurityEvent struct {
	EventID               string
	Event                 string
	TenantID              string
	UserID                string
	AuthorizationRevision string
	EndpointPolicy        string
	Method                ManagementMethod
	Reason                string
	OriginDigest          string
	OccurredAt            time.Time
}

func (event ManagementSecurityEvent) hasValidIdentityFields() bool {
	return validDigest(event.EventID) && event.Event == ManagementSecurityEventRejected && ValidIdentity(event.EndpointPolicy)
}

func (event ManagementSecurityEvent) hasValidRejectionContext() bool {
	return ValidIdentity(event.Reason) && event.Method.Validate() == nil && !event.OccurredAt.IsZero()
}

func (event ManagementSecurityEvent) hasValidOriginDigest() bool {
	return event.OriginDigest == "" || validDigest(event.OriginDigest)
}

func (event ManagementSecurityEvent) hasValidPrincipalBinding() bool {
	if event.TenantID == "" {
		return event.UserID == "" && event.AuthorizationRevision == ""
	}
	return ValidIdentity(event.TenantID) && ValidIdentity(event.UserID) && ValidIdentity(event.AuthorizationRevision)
}

func (event ManagementSecurityEvent) Validate() error {
	if !event.hasValidIdentityFields() || !event.hasValidRejectionContext() ||
		!event.hasValidOriginDigest() || !event.hasValidPrincipalBinding() {
		return ErrInvalid
	}
	return nil
}

func validDigest(value string) bool {
	decoded, err := hex.DecodeString(value)
	return err == nil && len(decoded) == 32
}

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

type ManagementRateLimitRequest struct {
	TenantID        string
	UserID          string
	EndpointPolicy  string
	Scope           string
	MaximumRequests int64
	WindowSeconds   int64
}

func (request ManagementRateLimitRequest) Validate() error {
	if !ValidIdentity(request.TenantID) || !ValidIdentity(request.UserID) || !ValidIdentity(request.EndpointPolicy) ||
		request.Scope != ManagementRateLimitScopeTenantUserEndpoint ||
		request.MaximumRequests < 1 || request.MaximumRequests > MaximumManagementRateLimitRequests ||
		request.WindowSeconds < 1 || request.WindowSeconds > MaximumManagementRateLimitWindowSeconds {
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
	Method                string
	Reason                string
	OriginDigest          string
	OccurredAt            time.Time
}

func (event ManagementSecurityEvent) Validate() error {
	if !validDigest(event.EventID) || event.Event != ManagementSecurityEventRejected ||
		!ValidIdentity(event.EndpointPolicy) || !ValidIdentity(event.Reason) ||
		!validManagementMethod(event.Method) || event.OriginDigest != "" && !validDigest(event.OriginDigest) ||
		event.OccurredAt.IsZero() {
		return ErrInvalid
	}
	if event.TenantID == "" {
		if event.UserID != "" || event.AuthorizationRevision != "" {
			return ErrInvalid
		}
		return nil
	}
	if !ValidIdentity(event.TenantID) || !ValidIdentity(event.UserID) || !ValidIdentity(event.AuthorizationRevision) {
		return ErrInvalid
	}
	return nil
}

func validDigest(value string) bool {
	decoded, err := hex.DecodeString(value)
	return err == nil && len(decoded) == 32
}

func validManagementMethod(value string) bool {
	switch value {
	case "GET", "POST", "HEAD", "PUT", "PATCH", "DELETE", "OPTIONS":
		return true
	default:
		return false
	}
}

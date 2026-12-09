package usageledger

import (
	"testing"
	"time"
)

func TestManagementRateLimitContractsRejectUnscopedOrAmbiguousValues(t *testing.T) {
	request := ManagementRateLimitRequest{
		TenantID: "tenant-a", UserID: "admin-a", EndpointPolicy: "usage.policy.create",
		Scope: ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 30, WindowSeconds: 60,
	}
	if err := request.Validate(); err != nil {
		t.Fatal(err)
	}
	invalid := []ManagementRateLimitRequest{
		{},
		{TenantID: "tenant-a", UserID: "admin-a", EndpointPolicy: "usage.policy.create", Scope: "tenant", MaximumRequests: 30, WindowSeconds: 60},
		{TenantID: "tenant-a", UserID: "admin-a", EndpointPolicy: "usage.policy.create", Scope: ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 0, WindowSeconds: 60},
		{TenantID: "tenant-a", UserID: "admin-a", EndpointPolicy: "usage.policy.create", Scope: ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 30, WindowSeconds: 0},
	}
	for _, value := range invalid {
		if value.Validate() == nil {
			t.Fatalf("invalid request accepted: %#v", value)
		}
	}
	for _, decision := range []ManagementRateLimitDecision{{Allowed: true}, {RetryAfter: time.Second}} {
		if err := decision.Validate(); err != nil {
			t.Fatalf("valid decision %#v: %v", decision, err)
		}
	}
	for _, decision := range []ManagementRateLimitDecision{{Allowed: true, RetryAfter: time.Second}, {}, {RetryAfter: time.Hour + time.Second}} {
		if decision.Validate() == nil {
			t.Fatalf("invalid decision accepted: %#v", decision)
		}
	}
}

func TestManagementSecurityEventContainsOnlyLowSensitivityFacts(t *testing.T) {
	now := time.Now().UTC()
	event := ManagementSecurityEvent{
		EventID: Fingerprint("event-a"), Event: ManagementSecurityEventRejected,
		TenantID: "tenant-a", UserID: "admin-a", AuthorizationRevision: "revision-a",
		EndpointPolicy: "usage.policy.create", Method: "POST", Reason: "rate_limited",
		OriginDigest: Fingerprint("https://console.example.test"), OccurredAt: now,
	}
	if err := event.Validate(); err != nil {
		t.Fatal(err)
	}
	anonymous := event
	anonymous.TenantID, anonymous.UserID, anonymous.AuthorizationRevision = "", "", ""
	if err := anonymous.Validate(); err != nil {
		t.Fatalf("anonymous transport rejection must be auditable: %v", err)
	}
	for _, mutate := range []func(*ManagementSecurityEvent){
		func(value *ManagementSecurityEvent) { value.EventID = "raw-request-id" },
		func(value *ManagementSecurityEvent) { value.Reason = "Bearer secret" },
		func(value *ManagementSecurityEvent) { value.OriginDigest = "https://console.example.test" },
		func(value *ManagementSecurityEvent) { value.Method = "TRACE" },
		func(value *ManagementSecurityEvent) { value.TenantID = "" },
	} {
		candidate := event
		mutate(&candidate)
		if candidate.Validate() == nil {
			t.Fatalf("unsafe event accepted: %#v", candidate)
		}
	}
}

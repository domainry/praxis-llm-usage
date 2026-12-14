package usageledger

import (
	"context"
	"errors"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

type queryCapture struct {
	scope DataScope
	calls int
}

func (capture *queryCapture) UsageOverview(_ context.Context, scope DataScope, value TimeRange) (UsageOverview, error) {
	capture.scope, capture.calls = scope, capture.calls+1
	return UsageOverview{Range: value}, nil
}

func (capture *queryCapture) UsageInvocations(_ context.Context, scope DataScope, _ TimeRange, _ Page) (InvocationList, error) {
	capture.scope, capture.calls = scope, capture.calls+1
	return InvocationList{}, nil
}

func (capture *queryCapture) UsageLedger(_ context.Context, scope DataScope, _ TimeRange, _ Page) (LedgerList, error) {
	capture.scope, capture.calls = scope, capture.calls+1
	return LedgerList{}, nil
}

func TestReadQueriesDeriveOwnAndTenantScopeFromPrincipal(t *testing.T) {
	now := time.Now().UTC()
	rangeValue := TimeRange{From: now.Add(-time.Hour), To: now}
	page := Page{Limit: 50}
	principal := domain.ManagementPrincipal{
		TenantID: "tenant-a", SubjectID: "user-a", AuthorizationRevision: "revision-a",
		Capabilities: map[string]struct{}{domain.CapabilityOwnRead: {}, domain.CapabilityTenantRead: {}},
	}

	own := &queryCapture{}
	if _, err := ReadOwnOverview(t.Context(), own, principal, rangeValue); err != nil {
		t.Fatal(err)
	}
	if _, err := ReadOwnInvocations(t.Context(), own, principal, rangeValue, page); err != nil {
		t.Fatal(err)
	}
	if _, err := ReadOwnLedger(t.Context(), own, principal, rangeValue, page); err != nil {
		t.Fatal(err)
	}
	if own.calls != 3 || own.scope.Kind != DataScopeOwn || own.scope.TenantID != "tenant-a" || own.scope.UserID != "user-a" {
		t.Fatalf("own capture=%#v", own)
	}

	tenant := &queryCapture{}
	if _, err := ReadTenantOverview(t.Context(), tenant, principal, rangeValue); err != nil {
		t.Fatal(err)
	}
	if _, err := ReadTenantInvocations(t.Context(), tenant, principal, rangeValue, page); err != nil {
		t.Fatal(err)
	}
	if _, err := ReadTenantLedger(t.Context(), tenant, principal, rangeValue, page); err != nil {
		t.Fatal(err)
	}
	if tenant.calls != 3 || tenant.scope.Kind != DataScopeTenant || tenant.scope.TenantID != "tenant-a" || tenant.scope.UserID != "" {
		t.Fatalf("tenant capture=%#v", tenant)
	}
}

func TestReadQueriesRejectMissingCapabilityAndInvalidWindowBeforeAdapter(t *testing.T) {
	now := time.Now().UTC()
	principal := domain.ManagementPrincipal{
		TenantID: "tenant-a", SubjectID: "user-a", AuthorizationRevision: "revision-a",
		Capabilities: map[string]struct{}{},
	}
	capture := &queryCapture{}
	_, err := ReadOwnOverview(t.Context(), capture, principal, TimeRange{From: now.Add(-time.Hour), To: now})
	if !errors.Is(err, domain.ErrForbidden) || capture.calls != 0 {
		t.Fatalf("error=%v calls=%d", err, capture.calls)
	}
	principal.Capabilities[domain.CapabilityOwnRead] = struct{}{}
	_, err = ReadOwnInvocations(t.Context(), capture, principal, TimeRange{From: now, To: now}, Page{Limit: 50})
	if !errors.Is(err, domain.ErrForbidden) || capture.calls != 0 {
		t.Fatalf("error=%v calls=%d", err, capture.calls)
	}
	_, err = ReadOwnLedger(t.Context(), capture, principal, TimeRange{From: now.Add(-time.Hour), To: now}, Page{Limit: 201})
	if !errors.Is(err, domain.ErrForbidden) || capture.calls != 0 {
		t.Fatalf("error=%v calls=%d", err, capture.calls)
	}
}

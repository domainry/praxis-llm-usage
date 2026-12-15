package usageledger

import (
	"sync"
	"testing"
)

func TestQ01HierarchicalQuotaAndSharedBudgets(t *testing.T) {
	policies := []Policy{
		{PolicyID: "pol-tenant", TenantID: "t1", ScopeType: ScopeTenant, SubjectID: "t1", Period: "2026-12", BaseCreditUnits: 10000, Status: "active"},
		{PolicyID: "pol-org", TenantID: "t1", ScopeType: ScopeOrganization, SubjectID: "org-rd", Period: "2026-12", BaseCreditUnits: 3000, Status: "active"},
		{PolicyID: "pol-role", TenantID: "t1", ScopeType: ScopeRole, SubjectID: "senior", Period: "2026-12", BaseCreditUnits: 1500, Status: "active"},
		{PolicyID: "pol-user", TenantID: "t1", ScopeType: ScopeUser, SubjectID: "emp-vip", Period: "2026-12", BaseCreditUnits: 2000, Status: "active"},
	}

	// User override wins over role/org/tenant
	vip := QuotaMemberContext{TenantID: "t1", UserID: "emp-vip", OrgIDs: []string{"org-rd"}, Roles: []string{"senior"}}
	resVIP := ResolveEffectiveQuota(policies, vip, "2026-12")
	if resVIP.MatchedScope != ScopeUser || resVIP.BaseCreditUnits != 2000 || resVIP.OrgSharedBudgetUnits != 3000 || resVIP.TenantSharedBudgetUnits != 10000 {
		t.Fatalf("unexpected VIP resolution: %+v", resVIP)
	}

	// Role wins over org/tenant
	senior := QuotaMemberContext{TenantID: "t1", UserID: "emp-sr", OrgIDs: []string{"org-rd"}, Roles: []string{"senior"}}
	resSr := ResolveEffectiveQuota(policies, senior, "2026-12")
	if resSr.MatchedScope != ScopeRole || resSr.BaseCreditUnits != 1500 {
		t.Fatalf("unexpected senior resolution: %+v", resSr)
	}

	// Shared org budget blocks consumption even when personal quota has room!
	if ok, reason := CheckSharedAndPersonalBudget(resSr, 200, 100, 0, 2900, 5000); ok || reason != "organization_shared_budget_exceeded" {
		t.Fatalf("expected org shared budget block, got ok=%v reason=%s", ok, reason)
	}
	// Shared tenant budget blocks consumption
	if ok, reason := CheckSharedAndPersonalBudget(resSr, 200, 100, 0, 1000, 9900); ok || reason != "tenant_shared_budget_exceeded" {
		t.Fatalf("expected tenant shared budget block, got ok=%v reason=%s", ok, reason)
	}
	// Within all 3 ceilings -> allowed
	if ok, _ := CheckSharedAndPersonalBudget(resSr, 200, 100, 0, 1000, 5000); !ok {
		t.Fatal("expected consumption within all ceilings to be allowed")
	}
}

func TestQ02ReportIncludesZeroUsageMembers(t *testing.T) {
	policies := []Policy{
		{PolicyID: "pol-tenant", TenantID: "t1", ScopeType: ScopeTenant, SubjectID: "t1", Period: "2026-12", BaseCreditUnits: 1000, Status: "active"},
	}
	members := []QuotaMemberContext{
		{TenantID: "t1", UserID: "emp-active", DisplayName: "Alice"},
		{TenantID: "t1", UserID: "emp-zero", DisplayName: "Bob"},
	}
	report := BuildAccountQuotaReport(members, policies, "2026-12", map[string]AccountUsageTotals{
		"emp-active": {UsedCredits: 350, AdjustedCredits: 200, InvocationCount: 12},
	})
	if len(report) != 2 {
		t.Fatalf("expected 2 members including zero-usage member, got %d", len(report))
	}
	if report[0].RemainingCredits != 850 || report[1].UserID != "emp-zero" || report[1].UsedCredits != 0 || report[1].RemainingCredits != 1000 {
		t.Fatalf("unexpected Q02 report: %+v", report)
	}
}

func TestQ03TopupApprovalConcurrencySelfApprovalAndCrossPeriod(t *testing.T) {
	coord := NewQuotaTopupCoordinator()
	req, err := coord.Submit(QuotaTopupRequest{
		ID: "topup-1", TenantID: "t1", UserID: "emp-1", Period: "2026-12", RequestedCredits: 500, Reason: "Q4 release sprint",
	})
	if err != nil {
		t.Fatal(err)
	}

	// Self-approval forbidden
	if _, err := coord.Review("t1", req.ID, "emp-1", "approved", "self", "2026-12", false); err != ErrSelfApprovalForbidden {
		t.Fatalf("expected ErrSelfApprovalForbidden, got %v", err)
	}
	// Cross-period without confirm rejected
	if _, err := coord.Review("t1", req.ID, "admin-1", "approved", "ok", "2027-01", false); err != ErrCrossPeriodConfirmReq {
		t.Fatalf("expected ErrCrossPeriodConfirmReq, got %v", err)
	}

	// Concurrent approvals: ONLY ONE succeeds and balance increases EXACTLY ONCE (+500)!
	var wg sync.WaitGroup
	successes := 0
	var mu sync.Mutex
	for i := 0; i < 8; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if res, rErr := coord.Review("t1", req.ID, "admin-1", "approved", "approved", "2026-12", false); rErr == nil && res.LedgerReceiptID != "" {
				mu.Lock()
				successes++
				mu.Unlock()
			}
		}()
	}
	wg.Wait()
	if successes != 1 || coord.CreditedBalance("emp-1") != 500 {
		t.Fatalf("expected exactly 1 approval and balance 500, got successes=%d balance=%d", successes, coord.CreditedBalance("emp-1"))
	}
}

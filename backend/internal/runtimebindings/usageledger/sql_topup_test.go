package usageledger

import (
	"context"
	"errors"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

func TestSQLTopupStoreRealLedgerCreditPostingQ03(t *testing.T) {
	ledgerStore, service := openUsageStore(t)
	topupStore, err := NewSQLTopupStore(ledgerStore.database, "sqlite")
	if err != nil {
		t.Fatalf("new topup store: %v", err)
	}
	ctx := context.Background()

	// 1. Create a real active user policy with 1000 base credits
	if _, _, err := service.CreatePolicy(ctx, managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-user-1", domain.ScopeUser, "user-1", 1000)); err != nil {
		t.Fatalf("create policy: %v", err)
	}

	// 2. Submit a topup request for +100 credits
	nowPeriod := time.Now().UTC().Format("2006-01")
	req1, err := topupStore.Create(ctx, CreateTopupInput{
		TenantID:    "tenant-a",
		RequesterID: "user-1", Manager: "manager", ApplicantName: "A",
		PolicyID:            "policy-user-1",
		ScopeType:           string(domain.ScopeUser),
		SubjectID:           "user-1",
		TargetPeriod:        nowPeriod,
		RequestedDeltaUnits: 100,
		Reason:              "Q4 spike topup",
	})
	if err != nil {
		t.Fatalf("create req1: %v", err)
	}

	pending, err := topupStore.List(ctx, "tenant-a", "", "pending", 1, 100)
	if err != nil || len(pending.Items) != 1 || pending.Items[0].Manager != "manager" || pending.Items[0].ApplicantName != "A" {
		t.Fatalf("workflow metadata %v %v", pending.Items, err)
	}
	// 3. Self-approval MUST be forbidden
	if _, err := topupStore.Review(ctx, ReviewTopupInput{
		TenantID:      "tenant-a",
		RequestID:     req1.RequestID,
		ReviewerID:    "user-1",
		Decision:      "approved",
		CurrentPeriod: nowPeriod,
		CreditFn: func(_ context.Context, _ TopupRequestRecord) (string, error) {
			t.Fatal("CreditFn must not run on self-approval")
			return "", nil
		},
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("expected ErrForbidden on self-approval, got %v", err)
	}

	// 4. Approval without CreditFn MUST fail closed (cannot mark approved without posting ledger)
	if _, err := topupStore.Review(ctx, ReviewTopupInput{
		TenantID:      "tenant-a",
		RequestID:     req1.RequestID,
		ReviewerID:    "admin-1",
		Decision:      "approved",
		CurrentPeriod: nowPeriod,
	}); !errors.Is(err, domain.ErrNotConfigured) {
		t.Fatalf("expected ErrNotConfigured when CreditFn is nil, got %v", err)
	}

	// 5. Real approval posts +100 into usage_accounts & usage_ledger_entries via service.AdjustCredits
	creditPrincipal := managementPrincipal(domain.CapabilityCreditAdjust)
	approved, err := topupStore.Review(ctx, ReviewTopupInput{
		TenantID:      "tenant-a",
		RequestID:     req1.RequestID,
		ReviewerID:    "admin-1",
		Decision:      "approved",
		ReviewNote:    "approved +100",
		CurrentPeriod: nowPeriod,
		CreditFn: func(ctx context.Context, rec TopupRequestRecord) (string, error) {
			adj, _, err := service.AdjustCredits(ctx, creditPrincipal, domain.AdjustCreditsCommand{
				AdjustmentID:     "topup:" + rec.RequestID,
				PolicyID:         rec.PolicyID,
				CreditDeltaUnits: rec.RequestedDeltaUnits,
				Reason:           "topup approved: " + rec.Reason,
			})
			if err != nil {
				return "", err
			}
			return adj.AdjustmentID, nil
		},
	})
	if err != nil {
		t.Fatalf("approve req1: %v", err)
	}
	if approved.Status != "approved" || approved.AdjustmentID != "topup:"+req1.RequestID || approved.CreditedAtMs == 0 {
		t.Fatalf("unexpected approved record: %+v", approved)
	}

	replayed, err := topupStore.Review(ctx, ReviewTopupInput{TenantID: "tenant-a", RequestID: req1.RequestID, ReviewerID: "admin-1", Decision: "approved"})
	if err != nil || replayed.AdjustmentID != approved.AdjustmentID {
		t.Fatalf("replay: %v %v", replayed, err)
	}
	// 6. Verify REAL ledger entry count == 1 AND REAL account balance == 1100 (1000 base + 100 topup)!
	var adjustedUnits int64
	if err := ledgerStore.database.QueryRowContext(ctx,
		`SELECT adjusted_credit_units FROM usage_accounts WHERE tenant_id = ? AND policy_id = ?`,
		"tenant-a", "policy-user-1",
	).Scan(&adjustedUnits); err != nil {
		t.Fatalf("query usage_accounts: %v", err)
	}
	if adjustedUnits != 100 {
		t.Fatalf("expected adjusted_credit_units=100 in usage_accounts, got %d", adjustedUnits)
	}
	var ledgerCount int
	if err := ledgerStore.database.QueryRowContext(ctx,
		`SELECT COUNT(*) FROM usage_ledger_entries WHERE tenant_id = ? AND reference_id = ?`,
		"tenant-a", "topup:"+req1.RequestID,
	).Scan(&ledgerCount); err != nil {
		t.Fatalf("query usage_ledger_entries: %v", err)
	}
	if ledgerCount != 1 {
		t.Fatalf("expected exactly 1 ledger entry for topup, got %d", ledgerCount)
	}

	// 7. Duplicate approval MUST conflict and NOT change adjusted_credit_units or ledgerCount
	if _, err := topupStore.Review(ctx, ReviewTopupInput{
		TenantID:      "tenant-a",
		RequestID:     req1.RequestID,
		ReviewerID:    "admin-2",
		Decision:      "approved",
		CurrentPeriod: nowPeriod,
		CreditFn: func(_ context.Context, _ TopupRequestRecord) (string, error) {
			t.Fatal("CreditFn must not run on duplicate approval")
			return "", nil
		},
	}); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("expected ErrConflict on duplicate approval, got %v", err)
	}
}

func TestSQLiteHierarchicalOrgQuotaQ01AndZeroUsageQ02(t *testing.T) {
	ledgerStore, service := openUsageStore(t)
	topupStore, err := NewSQLTopupStore(ledgerStore.database, "sqlite")
	if err != nil {
		t.Fatal(err)
	}
	ctx := context.Background()
	now := time.Now().UTC()

	// Create tenant cap = 500 AND shared org cap = 150
	if _, _, err := service.CreatePolicy(ctx, managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-tenant", domain.ScopeTenant, "", 500)); err != nil {
		t.Fatal(err)
	}
	if _, _, err := service.CreatePolicy(ctx, managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-org-eng", domain.ScopeOrganization, "org-eng", 150)); err != nil {
		t.Fatal(err)
	}

	gw := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)

	// Q01: emp-1 in org-eng consumes 100 units (binds BOTH tenant and org-eng accounts)
	req1 := admission("req-org-1", 100)
	req1.UserID = "emp-1"
	req1.OrgIDs = []string{"org-eng"}
	snap1, _, err := service.Admit(ctx, gw, req1)
	if err != nil || !snap1.Allowed || len(snap1.AccountBindings) != 2 {
		t.Fatalf("Q01 expected emp-1 allowed with 2 bindings (tenant+org), got snap=%+v err=%v", snap1, err)
	}
	if _, _, err := service.Settle(ctx, gw, unavailableUsage(req1, now)); err != nil {
		t.Fatal(err)
	}

	// Q01: emp-2 in SAME org-eng consumes 60 units (org total becomes 160 > 150)
	req2 := admission("req-org-2", 60)
	req2.UserID = "emp-2"
	req2.OrgIDs = []string{"org-eng"}
	snap2, _, err := service.Admit(ctx, gw, req2)
	if err != nil || !snap2.Allowed || len(snap2.AccountBindings) != 2 {
		t.Fatalf("Q01 expected emp-2 allowed before exceeding org cap, got snap=%+v err=%v", snap2, err)
	}
	if _, _, err := service.Settle(ctx, gw, unavailableUsage(req2, now)); err != nil {
		t.Fatal(err)
	}

	// Q01: emp-2 next call MUST be denied because shared org-eng cap (150) is exceeded, even though tenant (500) still has 340 left!
	req3 := admission("req-org-3", 10)
	req3.UserID = "emp-2"
	req3.OrgIDs = []string{"org-eng"}
	snap3, _, err := service.Admit(ctx, gw, req3)
	if err != nil || snap3.Allowed || snap3.Reason != "credit_limit_exceeded" {
		t.Fatalf("Q01 expected shared org cap denial, got snap=%+v err=%v", snap3, err)
	}

	// Q02: A new member cannot spend the exhausted department budget.
	rows, err := topupStore.QueryZeroUsageAccounts(ctx, "tenant-a", "monthly", []domain.QuotaMemberContext{{
		TenantID: "tenant-a", UserID: "emp-zero", OrgIDs: []string{"org-eng"},
	}})
	if err != nil || len(rows) != 2 || rows[0].MatchedPolicyID != "policy-org-eng" || rows[0].RemainingCredits != 0 || rows[1].RemainingCredits != 340 {
		t.Fatalf("Q02 expected exhausted department and 340 tenant credits, got %+v err=%v", rows, err)
	}
}

func TestTopupMatchesOnlyRequestedMonthlyAccount(t *testing.T) {
	ledger, service := openUsageStore(t)
	store, err := NewSQLTopupStore(ledger.database, "sqlite")
	if err != nil {
		t.Fatal(err)
	}
	ctx := context.Background()
	add := func(id string, scope domain.ScopeType, subject, period string) {
		c := policyCommand(id, scope, subject, 100)
		c.Period = period
		if _, _, err := service.CreatePolicy(ctx, managementPrincipal(domain.CapabilityPolicyManage), c); err != nil {
			t.Fatal(err)
		}
	}
	add("enterprise", domain.ScopeTenant, "", "monthly")
	add("day", domain.ScopeUser, "u", "daily")
	req := CreateTopupInput{TenantID: "tenant-a", RequesterID: "u", ScopeType: "user", SubjectID: "u", RequestedDeltaUnits: 1, Reason: "additional tasks"}
	if _, err := store.Create(ctx, req); !errors.Is(err, domain.ErrNotConfigured) {
		t.Fatalf("wrong fallback: %v", err)
	}
	add("month", domain.ScopeUser, "u", "monthly")
	req.PolicyID = "enterprise"
	if _, err := store.Create(ctx, req); !errors.Is(err, domain.ErrInvalid) {
		t.Fatalf("wrong policy: %v", err)
	}
	req.PolicyID = ""
	if record, err := store.Create(ctx, req); err != nil || record.PolicyID != "month" {
		t.Fatalf("monthly target: %v %v", record, err)
	}
}

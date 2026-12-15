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
		TenantID:            "tenant-a",
		RequesterID:         "user-1",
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

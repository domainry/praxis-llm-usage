package usageledger

import (
	"context"
	"database/sql"
	"errors"
	"testing"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	_ "modernc.org/sqlite"
)

func TestSQLTopupStoreWorkflow(t *testing.T) {
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		t.Fatalf("open sqlite: %v", err)
	}
	defer db.Close()

	store, err := NewSQLTopupStore(db, "sqlite")
	if err != nil {
		t.Fatalf("new topup store: %v", err)
	}
	ctx := context.Background()

	req1, err := store.Create(ctx, CreateTopupInput{
		TenantID:            "tenant-a",
		RequesterID:         "user-1",
		ScopeType:           string(domain.ScopeUser),
		SubjectID:           "user-1",
		TargetPeriod:        "2026-12",
		RequestedDeltaUnits: 500,
		Reason:              "need more quota for Q4 migration",
	})
	if err != nil {
		t.Fatalf("create req1: %v", err)
	}
	_, err = store.Create(ctx, CreateTopupInput{
		TenantID:            "tenant-a",
		RequesterID:         "user-2",
		ScopeType:           string(domain.ScopeOrganization),
		SubjectID:           "org-eng",
		TargetPeriod:        "2026-12",
		RequestedDeltaUnits: 2000,
		Reason:              "org sprint",
	})
	if err != nil {
		t.Fatalf("create req2: %v", err)
	}

	// Real SQL pagination check
	page1, err := store.List(ctx, "tenant-a", "", "", 1, 1)
	if err != nil {
		t.Fatalf("list page1: %v", err)
	}
	if page1.Total != 2 || len(page1.Items) != 1 {
		t.Fatalf("expected total=2, len=1, got total=%d len=%d", page1.Total, len(page1.Items))
	}

	// Self-approval must be forbidden
	if _, err := store.Review(ctx, ReviewTopupInput{
		TenantID:      "tenant-a",
		RequestID:     req1.RequestID,
		ReviewerID:    "user-1",
		Decision:      "approved",
		CurrentPeriod: "2026-12",
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("expected ErrForbidden on self-approval, got %v", err)
	}

	// Cross-period without confirm must conflict
	if _, err := store.Review(ctx, ReviewTopupInput{
		TenantID:      "tenant-a",
		RequestID:     req1.RequestID,
		ReviewerID:    "admin-1",
		Decision:      "approved",
		CurrentPeriod: "2027-01",
	}); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("expected ErrConflict on cross-period without confirm, got %v", err)
	}

	// Approve with different reviewer in same period succeeds
	approved, err := store.Review(ctx, ReviewTopupInput{
		TenantID:      "tenant-a",
		RequestID:     req1.RequestID,
		ReviewerID:    "admin-1",
		Decision:      "approved",
		ReviewNote:    "LGTM",
		CurrentPeriod: "2026-12",
	})
	if err != nil {
		t.Fatalf("approve req1: %v", err)
	}
	if approved.Status != "approved" || approved.CreditedAtMs == 0 {
		t.Fatalf("expected approved with credited_at_ms, got %+v", approved)
	}

	// Double review must conflict
	if _, err := store.Review(ctx, ReviewTopupInput{
		TenantID:      "tenant-a",
		RequestID:     req1.RequestID,
		ReviewerID:    "admin-2",
		Decision:      "rejected",
		CurrentPeriod: "2026-12",
	}); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("expected ErrConflict on second review, got %v", err)
	}
}

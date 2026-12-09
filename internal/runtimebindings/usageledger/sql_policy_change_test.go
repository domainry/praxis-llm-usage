package usageledger

import (
	"context"
	"errors"
	"strings"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
)

func TestSQLitePolicyChangeAuditPersistsTrustedActorAndTenantScope(t *testing.T) {
	store, service := openUsageStore(t)
	principal := managementPrincipal(domain.CapabilityPolicyManage)
	created, replayed, err := service.CreatePolicy(
		t.Context(), principal, policyCommand("policy-audit", domain.ScopeUser, "user-a", 100),
	)
	if err != nil || replayed {
		t.Fatalf("created=%#v replayed=%t error=%v", created, replayed, err)
	}

	var change domain.PolicyChange
	err = store.withinWrite(t.Context(), func(ctx context.Context, transaction *sqlTransaction) error {
		var loadErr error
		change, loadErr = transaction.PolicyChangeForRevision(ctx, principal.TenantID, created.PolicyID, created.Revision)
		return loadErr
	})
	if err != nil || !change.Binds(created) || change.Operation != domain.PolicyCreated ||
		change.ActorID != principal.SubjectID || change.AuthorizationRevision != principal.AuthorizationRevision {
		t.Fatalf("change=%#v error=%v", change, err)
	}
	err = store.withinWrite(t.Context(), func(ctx context.Context, transaction *sqlTransaction) error {
		_, loadErr := transaction.PolicyChangeForRevision(ctx, "tenant-b", created.PolicyID, created.Revision)
		return loadErr
	})
	if !errors.Is(err, domain.ErrNotFound) {
		t.Fatalf("cross-tenant policy change lookup error=%v", err)
	}
}

func TestSQLitePolicyUpdateRollsBackWhenAuditCannotCommit(t *testing.T) {
	store, service := openUsageStore(t)
	principal := managementPrincipal(domain.CapabilityPolicyManage)
	created, _, err := service.CreatePolicy(
		t.Context(), principal, policyCommand("policy-rollback", domain.ScopeTenant, "", 100),
	)
	if err != nil {
		t.Fatal(err)
	}
	updated := created
	updated.BaseCreditUnits = 250
	updated.Revision = 2
	now := time.Now().UTC().Truncate(time.Millisecond)
	collision := domain.PolicyChange{
		ChangeID: "policy_change_collision", CommandDigest: domain.Fingerprint("collision"),
		Operation: domain.PolicyUpdated, TenantID: updated.TenantID, PolicyID: updated.PolicyID,
		ScopeType: updated.ScopeType, SubjectID: updated.SubjectID, Period: updated.Period,
		BaseCreditUnits: updated.BaseCreditUnits, Status: updated.Status,
		PreviousRevision: 1, PolicyRevision: 2, ActorID: "admin-other",
		AuthorizationRevision: "revision-other", OccurredAt: now,
	}
	collision.ChangeDigest = collision.ExpectedDigest()
	if err := store.withinWrite(t.Context(), func(ctx context.Context, transaction *sqlTransaction) error {
		return transaction.insertPolicyChange(ctx, collision)
	}); err != nil {
		t.Fatal(err)
	}

	_, _, err = service.UpdatePolicy(t.Context(), principal, handlers.UpdatePolicyCommand{
		PolicyID: created.PolicyID, ExpectedRevision: 1, BaseCreditUnits: 250, Status: "active",
	})
	if !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("audit collision update error=%v", err)
	}
	var baseCreditUnits, revision int64
	err = store.database.QueryRowContext(
		t.Context(),
		"SELECT base_credit_units, revision FROM usage_policies WHERE tenant_id = ? AND policy_id = ?",
		principal.TenantID,
		created.PolicyID,
	).Scan(&baseCreditUnits, &revision)
	if err != nil || baseCreditUnits != 100 || revision != 1 {
		t.Fatalf("policy update escaped rolled back audit transaction: credits=%d revision=%d error=%v", baseCreditUnits, revision, err)
	}
}

func TestSQLitePolicyChangeAuditSchemaStoresNoRequestCredentials(t *testing.T) {
	store, _ := openUsageStore(t)
	rows, err := store.database.QueryContext(t.Context(), "PRAGMA table_info(usage_policy_changes)")
	if err != nil {
		t.Fatal(err)
	}
	defer rows.Close()
	columns := map[string]struct{}{}
	for rows.Next() {
		var sequence, notNull, primaryKey int
		var name, dataType string
		var defaultValue any
		if err := rows.Scan(&sequence, &name, &dataType, &notNull, &defaultValue, &primaryKey); err != nil {
			t.Fatal(err)
		}
		columns[name] = struct{}{}
	}
	if err := rows.Err(); err != nil {
		t.Fatal(err)
	}
	for _, required := range []string{"tenant_id", "policy_id", "operation", "actor_id", "authorization_revision", "command_digest", "change_digest", "policy_revision"} {
		if _, ok := columns[required]; !ok {
			t.Fatalf("missing policy change audit column %q", required)
		}
	}
	for column := range columns {
		lower := strings.ToLower(column)
		for _, forbidden := range []string{"token", "secret", "credential", "cookie", "authorization_header", "request_body", "payload"} {
			if strings.Contains(lower, forbidden) {
				t.Fatalf("policy change audit stores forbidden column %q", column)
			}
		}
	}
}

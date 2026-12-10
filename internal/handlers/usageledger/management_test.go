package usageledger

import (
	"errors"
	"math"
	"reflect"
	"testing"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

func TestPolicyManagementDerivesTenantAndSupportsExactReplay(t *testing.T) {
	application, store, _ := testService(t, nil)
	principal := managementPrincipal(domain.CapabilityPolicyManage)
	command := CreatePolicyCommand{
		PolicyID: "policy-tenant", ScopeType: domain.ScopeTenant, Period: "monthly", BaseCreditUnits: 100,
	}
	created, replayed, err := application.CreatePolicy(t.Context(), principal, command)
	change := store.policyChanges[policyChangeKey(principal.TenantID, created.PolicyID, created.Revision)]
	if err != nil || replayed || created.TenantID != principal.TenantID || created.Revision != 1 || len(store.policies) != 1 ||
		len(store.policyChanges) != 1 || !change.Binds(created) || change.ActorID != principal.SubjectID ||
		change.AuthorizationRevision != principal.AuthorizationRevision {
		t.Fatalf("created=%#v change=%#v replayed=%t policies=%#v error=%v", created, change, replayed, store.policies, err)
	}
	replayedPolicy, replayed, err := application.CreatePolicy(t.Context(), principal, command)
	if err != nil || !replayed || !reflect.DeepEqual(replayedPolicy, created) || len(store.policies) != 1 {
		t.Fatalf("replayed=%#v replayedFlag=%t policies=%#v error=%v", replayedPolicy, replayed, store.policies, err)
	}
	command.BaseCreditUnits++
	if _, _, err := application.CreatePolicy(t.Context(), principal, command); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("changed replay error=%v", err)
	}
	changedPrincipal := principal
	changedPrincipal.AuthorizationRevision = "auth-revision-2"
	command.BaseCreditUnits--
	if _, _, err := application.CreatePolicy(t.Context(), changedPrincipal, command); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("changed principal replay error=%v", err)
	}
	otherTenant := principal
	otherTenant.TenantID = "tenant-b"
	userPolicy := CreatePolicyCommand{
		PolicyID: "policy-user", ScopeType: domain.ScopeUser, SubjectID: "user-b", Period: "daily", BaseCreditUnits: 50,
	}
	created, _, err = application.CreatePolicy(t.Context(), otherTenant, userPolicy)
	if err != nil || created.TenantID != "tenant-b" || created.SubjectID != "user-b" {
		t.Fatalf("other tenant policy=%#v error=%v", created, err)
	}
}

func TestPolicyManagementRequiresCapabilityBeforePersistence(t *testing.T) {
	application, store, _ := testService(t, nil)
	command := CreatePolicyCommand{PolicyID: "policy-tenant", ScopeType: domain.ScopeTenant, Period: "monthly", BaseCreditUnits: 100}
	if _, _, err := application.CreatePolicy(t.Context(), managementPrincipal(), command); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("create error=%v", err)
	}
	if len(store.policies) != 0 {
		t.Fatalf("unauthorized create reached persistence: %#v", store.policies)
	}
}

func TestPolicyUpdateUsesExpectedRevisionAndOnlyAffectsFutureAccounts(t *testing.T) {
	application, store, _ := testService(t, []domain.Policy{tenantPolicy(100)})
	principal := managementPrincipal(domain.CapabilityPolicyManage)
	updated, replayed, err := application.UpdatePolicy(t.Context(), principal, UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 250, Status: "active",
	})
	change := store.policyChanges[policyChangeKey(principal.TenantID, updated.PolicyID, updated.Revision)]
	if err != nil || replayed || updated.Revision != 2 || updated.BaseCreditUnits != 250 || store.policies[0] != updated ||
		len(store.policyChanges) != 1 || !change.Binds(updated) || change.Operation != domain.PolicyUpdated ||
		change.ActorID != principal.SubjectID || change.AuthorizationRevision != principal.AuthorizationRevision {
		t.Fatalf("updated=%#v change=%#v replayed=%t policies=%#v error=%v", updated, change, replayed, store.policies, err)
	}
	replayedUpdate, replayed, err := application.UpdatePolicy(t.Context(), principal, UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 250, Status: "active",
	})
	if err != nil || !replayed || replayedUpdate != updated {
		t.Fatalf("replayed update=%#v replayed=%t error=%v", replayedUpdate, replayed, err)
	}
	if _, _, err := application.UpdatePolicy(t.Context(), principal, UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 300, Status: "active",
	}); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("stale update error=%v", err)
	}
	changedPrincipal := principal
	changedPrincipal.SubjectID = "admin-b"
	if _, _, err := application.UpdatePolicy(t.Context(), changedPrincipal, UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 250, Status: "active",
	}); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("changed actor replay error=%v", err)
	}
	if _, _, err := application.UpdatePolicy(t.Context(), principal, UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: math.MaxInt64, BaseCreditUnits: 250, Status: "active",
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("overflow revision error=%v", err)
	}
}

func TestCreditAdjustmentIsAtomicAuditedAndIdempotent(t *testing.T) {
	application, store, _ := testService(t, []domain.Policy{tenantPolicy(100)})
	principal := managementPrincipal(domain.CapabilityCreditAdjust)
	command := AdjustCreditsCommand{
		AdjustmentID: "adjustment-1", PolicyID: "policy-tenant", CreditDeltaUnits: 50, Reason: "approved capacity increase",
	}
	adjustment, replayed, err := application.AdjustCredits(t.Context(), principal, command)
	if err != nil || replayed || adjustment.AdjustedCreditUnits != 50 || adjustment.RemainingCreditUnits != 150 ||
		adjustment.ActorID != principal.SubjectID || adjustment.AuthorizationRevision != principal.AuthorizationRevision ||
		len(store.accounts) != 1 || len(store.adjustments) != 1 || len(store.ledger) != 1 {
		t.Fatalf("adjustment=%#v replayed=%t accounts=%#v ledger=%#v error=%v", adjustment, replayed, store.accounts, store.ledger, err)
	}
	replayedAdjustment, replayed, err := application.AdjustCredits(t.Context(), principal, command)
	if err != nil || !replayed || !reflect.DeepEqual(replayedAdjustment, adjustment) || len(store.ledger) != 1 {
		t.Fatalf("replayed=%#v replayedFlag=%t ledger=%#v error=%v", replayedAdjustment, replayed, store.ledger, err)
	}
	command.CreditDeltaUnits++
	if _, _, err := application.AdjustCredits(t.Context(), principal, command); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("changed replay error=%v", err)
	}
}

func TestCreditAdjustmentReplayRejectsTamperedDerivedResult(t *testing.T) {
	application, store, _ := testService(t, []domain.Policy{tenantPolicy(100)})
	principal := managementPrincipal(domain.CapabilityCreditAdjust)
	command := AdjustCreditsCommand{
		AdjustmentID: "adjustment-tampered", PolicyID: "policy-tenant", CreditDeltaUnits: 50, Reason: "approved capacity increase",
	}
	adjustment, _, err := application.AdjustCredits(t.Context(), principal, command)
	if err != nil {
		t.Fatal(err)
	}
	adjustment.RemainingCreditUnits++
	store.adjustments[principal.TenantID+"\x00"+command.AdjustmentID] = adjustment
	if _, _, err := application.AdjustCredits(t.Context(), principal, command); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("tampered replay error=%v", err)
	}
}

func TestCreditReductionToZeroRejectsOnlyTheNextInvocation(t *testing.T) {
	application, store, _ := testService(t, []domain.Policy{tenantPolicy(100)})
	principal := managementPrincipal(domain.CapabilityCreditAdjust)
	adjustment, _, err := application.AdjustCredits(t.Context(), principal, AdjustCreditsCommand{
		AdjustmentID: "adjustment-zero", PolicyID: "policy-tenant", CreditDeltaUnits: -100, Reason: "suspend remaining capacity",
	})
	if err != nil || adjustment.RemainingCreditUnits != 0 {
		t.Fatalf("adjustment=%#v error=%v", adjustment, err)
	}
	snapshot, _, err := application.Admit(t.Context(), gatewayPrincipal(domain.CapabilityAdmit), admissionRequest("request-after-adjustment", 1))
	if err != nil || snapshot.Allowed || snapshot.Reason != "credit_limit_exceeded" || len(store.admissions) != 1 {
		t.Fatalf("snapshot=%#v error=%v", snapshot, err)
	}
}

func TestCreditAdjustmentCannotCrossTenantOrBypassCapability(t *testing.T) {
	application, store, _ := testService(t, []domain.Policy{tenantPolicy(100)})
	command := AdjustCreditsCommand{
		AdjustmentID: "adjustment-forbidden", PolicyID: "policy-tenant", CreditDeltaUnits: 10, Reason: "approved increase",
	}
	if _, _, err := application.AdjustCredits(t.Context(), managementPrincipal(), command); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("missing capability error=%v", err)
	}
	otherTenant := managementPrincipal(domain.CapabilityCreditAdjust)
	otherTenant.TenantID = "tenant-b"
	if _, _, err := application.AdjustCredits(t.Context(), otherTenant, command); !errors.Is(err, domain.ErrNotFound) {
		t.Fatalf("cross-tenant adjustment error=%v", err)
	}
	if len(store.accounts) != 0 || len(store.adjustments) != 0 || len(store.ledger) != 0 {
		t.Fatalf("forbidden adjustment mutated state: accounts=%#v adjustments=%#v ledger=%#v", store.accounts, store.adjustments, store.ledger)
	}
}

func TestCreditAdjustmentRejectsControlCharactersBeforePersistence(t *testing.T) {
	application, store, _ := testService(t, []domain.Policy{tenantPolicy(100)})
	_, _, err := application.AdjustCredits(t.Context(), managementPrincipal(domain.CapabilityCreditAdjust), AdjustCreditsCommand{
		AdjustmentID: "adjustment-invalid", PolicyID: "policy-tenant", CreditDeltaUnits: 10, Reason: "approved\nBearer secret",
	})
	if !errors.Is(err, domain.ErrForbidden) || len(store.accounts) != 0 || len(store.adjustments) != 0 {
		t.Fatalf("error=%v accounts=%#v adjustments=%#v", err, store.accounts, store.adjustments)
	}
}

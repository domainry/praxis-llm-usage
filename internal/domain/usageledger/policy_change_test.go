package usageledger

import (
	"testing"
	"time"
)

func TestPolicyChangeBindsActorAuthorizationAndResult(t *testing.T) {
	change := PolicyChange{
		ChangeID: "policy_change_a", CommandDigest: Fingerprint("command"), Operation: PolicyCreated,
		TenantID: "tenant-a", PolicyID: "policy-a", ScopeType: ScopeTenant, Period: "monthly",
		BaseCreditUnits: 100, Status: "active", PolicyRevision: 1,
		ActorID: "admin-a", AuthorizationRevision: "revision-a",
		OccurredAt: time.Date(2026, time.December, 9, 8, 0, 0, 0, time.UTC),
	}
	change.ChangeDigest = change.ExpectedDigest()
	if err := change.Validate(); err != nil || !change.Binds(change.Policy()) {
		t.Fatalf("valid policy change rejected: change=%#v error=%v", change, err)
	}

	for name, mutate := range map[string]func(*PolicyChange){
		"actor":                  func(value *PolicyChange) { value.ActorID = "admin-b" },
		"authorization revision": func(value *PolicyChange) { value.AuthorizationRevision = "revision-b" },
		"tenant":                 func(value *PolicyChange) { value.TenantID = "tenant-b" },
		"policy result":          func(value *PolicyChange) { value.BaseCreditUnits++ },
		"policy revision":        func(value *PolicyChange) { value.PolicyRevision++ },
	} {
		t.Run(name, func(t *testing.T) {
			candidate := change
			mutate(&candidate)
			if candidate.Validate() == nil {
				t.Fatalf("tampered policy change accepted: %#v", candidate)
			}
		})
	}
}

func TestUpdatedPolicyChangeRequiresAdjacentRevision(t *testing.T) {
	change := PolicyChange{
		ChangeID: "policy_change_b", CommandDigest: Fingerprint("update"), Operation: PolicyUpdated,
		TenantID: "tenant-a", PolicyID: "policy-a", ScopeType: ScopeUser, SubjectID: "user-a", Period: "daily",
		BaseCreditUnits: 200, Status: "disabled", PreviousRevision: 4, PolicyRevision: 5,
		ActorID: "admin-a", AuthorizationRevision: "revision-a",
		OccurredAt: time.Date(2026, time.December, 9, 8, 0, 0, 0, time.UTC),
	}
	change.ChangeDigest = change.ExpectedDigest()
	if err := change.Validate(); err != nil {
		t.Fatal(err)
	}
	change.PolicyRevision++
	change.ChangeDigest = change.ExpectedDigest()
	if err := change.Validate(); err == nil {
		t.Fatal("non-adjacent policy revision accepted")
	}
}

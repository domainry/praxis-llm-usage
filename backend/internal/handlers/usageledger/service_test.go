package usageledger

import (
	"context"
	"errors"
	"reflect"
	"strconv"
	"sync"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

func TestSettlementCanCrossLimitAndOnlyNextAdmissionIsDenied(t *testing.T) {
	service, store, now := testService(t, []domain.Policy{tenantPolicy(100)})
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admissionRequest("request-1", 110)
	snapshot, replayed, err := service.Admit(t.Context(), principal, request)
	if err != nil || replayed || !snapshot.Allowed || len(snapshot.AccountBindings) != 1 {
		t.Fatalf("admission=%#v replayed=%t error=%v", snapshot, replayed, err)
	}
	binding := snapshot.AccountBindings[0]
	if binding.PolicyID != "policy-tenant" || binding.PolicyRevision != 1 {
		t.Fatalf("admission did not freeze policy binding: %#v", binding)
	}
	if store.accounts[binding.AccountID].ConsumedCreditUnits != 0 {
		t.Fatalf("admit debited account before settlement: %#v", store.accounts[binding.AccountID])
	}
	settlement, replayed, err := service.Settle(t.Context(), principal, untrustedEvidence(request, now))
	if err != nil || replayed || settlement.Invocation.Charge.ChargedCreditUnits != 110 || len(settlement.Entries) != 1 {
		t.Fatalf("settlement=%#v replayed=%t error=%v", settlement, replayed, err)
	}
	if settlement.Invocation.UsageTrusted || settlement.Invocation.UsageSource != "request_limit" || settlement.Invocation.Tokens != (domain.TokenUsage{Output: 110}) || settlement.Invocation.Charge.ProviderCostMicros != 220 {
		t.Fatalf("untrusted usage was not bound to the frozen request limit: %#v", settlement.Invocation)
	}
	if settlement.Invocation.SettlementApplicationID != principal.ApplicationID || settlement.Invocation.SettlementAuthorizationRevision != principal.AuthorizationRevision {
		t.Fatalf("settlement principal was not persisted: %#v", settlement.Invocation)
	}
	if settlement.Entries[0].RemainingAfterUnits != -10 || store.accounts[binding.AccountID].ConsumedCreditUnits != 110 {
		t.Fatalf("entry=%#v account=%#v", settlement.Entries[0], store.accounts[binding.AccountID])
	}
	next := admissionRequest("request-2", 1)
	nextSnapshot, _, err := service.Admit(t.Context(), principal, next)
	if err != nil || nextSnapshot.Allowed || nextSnapshot.Reason != "credit_limit_exceeded" {
		t.Fatalf("next admission=%#v error=%v", nextSnapshot, err)
	}
}

func TestRuntimeSelfReportCannotReachUsageCapabilities(t *testing.T) {
	service, store, now := testService(t, []domain.Policy{tenantPolicy(1_000)})
	principal := domain.ServicePrincipal{
		TenantID: "tenant-a", ApplicationID: "praxis-code-runtime", AuthorizationRevision: "auth-revision-1",
		Capabilities: map[string]struct{}{domain.CapabilityAdmit: {}, domain.CapabilitySettle: {}},
	}
	request := admissionRequest("request-runtime-report", 100)
	if _, _, err := service.Admit(t.Context(), principal, request); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("runtime admission error=%v", err)
	}
	if _, _, err := service.Settle(t.Context(), principal, trustedEvidence(request, now)); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("runtime settlement error=%v", err)
	}
	if len(store.accounts) != 0 || len(store.admissions) != 0 || len(store.settlements) != 0 {
		t.Fatalf("runtime reached usage capabilities: accounts=%d admissions=%d settlements=%d", len(store.accounts), len(store.admissions), len(store.settlements))
	}
}

func TestExternalAgentUsageIsAdvisoryAndCannotDebitLedger(t *testing.T) {
	service, store, now := testService(t, []domain.Policy{tenantPolicy(1_000)})
	principal := controlPrincipal(domain.CapabilityObserveAgent)
	observation := externalAgentObservation(now)

	first, replayed, err := service.ObserveExternalAgent(t.Context(), principal, observation)
	if err != nil || replayed || first.UsageTrusted || first.UsageSource != "external_agent_reported" ||
		first.ObserverApplicationID != domain.ControlApplication {
		t.Fatalf("first=%#v replayed=%t error=%v", first, replayed, err)
	}
	second, replayed, err := service.ObserveExternalAgent(t.Context(), principal, observation)
	if err != nil || !replayed || !reflect.DeepEqual(first, second) {
		t.Fatalf("second=%#v replayed=%t error=%v", second, replayed, err)
	}
	refreshedPrincipal := principal
	refreshedPrincipal.AuthorizationRevision = "auth-revision-2"
	third, replayed, err := service.ObserveExternalAgent(t.Context(), refreshedPrincipal, observation)
	if err != nil || !replayed || !reflect.DeepEqual(first, third) {
		t.Fatalf("third=%#v replayed=%t error=%v", third, replayed, err)
	}
	if len(store.externalObservations) != 1 || len(store.accounts) != 0 || len(store.admissions) != 0 ||
		len(store.settlements) != 0 || len(store.ledger) != 0 {
		t.Fatalf("observation reached billing state: observations=%d accounts=%d admissions=%d settlements=%d ledger=%d",
			len(store.externalObservations), len(store.accounts), len(store.admissions), len(store.settlements), len(store.ledger))
	}

	changed := observation
	changed.Tokens.Output++
	if _, _, err := service.ObserveExternalAgent(t.Context(), principal, changed); !errors.Is(err, domain.ErrIdempotencyConflict) {
		t.Fatalf("changed observation error=%v", err)
	}
	if _, _, err := service.ObserveExternalAgent(t.Context(), gatewayPrincipal(domain.CapabilityObserveAgent), observation); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("gateway observation error=%v", err)
	}
}

func TestAdmissionWithoutPolicyIsPersistedAsDeniedAndReplayed(t *testing.T) {
	service, store, _ := testService(t, nil)
	principal := gatewayPrincipal(domain.CapabilityAdmit)
	request := admissionRequest("request-no-policy", 10)
	first, replayed, err := service.Admit(t.Context(), principal, request)
	if err != nil || replayed || first.Allowed || first.Reason != "not_configured" {
		t.Fatalf("first=%#v replayed=%t error=%v", first, replayed, err)
	}
	second, replayed, err := service.Admit(t.Context(), principal, request)
	if err != nil || !replayed || !reflect.DeepEqual(first, second) || len(store.admissions) != 1 {
		t.Fatalf("second=%#v replayed=%t error=%v", second, replayed, err)
	}
}

func TestAdmissionReplayRequiresExactPrincipalAndRequestBinding(t *testing.T) {
	service, _, _ := testService(t, []domain.Policy{tenantPolicy(1_000)})
	principal := gatewayPrincipal(domain.CapabilityAdmit)
	request := admissionRequest("request-bound-admission", 100)
	if snapshot, _, err := service.Admit(t.Context(), principal, request); err != nil || !snapshot.Allowed {
		t.Fatalf("admission=%#v error=%v", snapshot, err)
	}

	changedPrincipal := principal
	changedPrincipal.AuthorizationRevision = "auth-revision-2"
	if _, _, err := service.Admit(t.Context(), changedPrincipal, request); !errors.Is(err, domain.ErrIdempotencyConflict) {
		t.Fatalf("changed principal replay error=%v", err)
	}

	mutations := map[string]func(*domain.AdmissionRequest){
		"user":                func(value *domain.AdmissionRequest) { value.UserID = "user-b" },
		"runtime":             func(value *domain.AdmissionRequest) { value.RuntimeID = "runtime-b" },
		"route":               func(value *domain.AdmissionRequest) { value.RouteKey = "route-b" },
		"route revision":      func(value *domain.AdmissionRequest) { value.RouteRevision = "route-revision-2" },
		"connection":          func(value *domain.AdmissionRequest) { value.ConnectionKey = "connection-b" },
		"connection revision": func(value *domain.AdmissionRequest) { value.ConnectionRevision = "connection-revision-2" },
		"protocol":            func(value *domain.AdmissionRequest) { value.Protocol = "openai_chat" },
		"provider":            func(value *domain.AdmissionRequest) { value.Provider = "anthropic" },
		"model":               func(value *domain.AdmissionRequest) { value.ProviderModel = "claude-sonnet" },
		"output limit":        func(value *domain.AdmissionRequest) { value.MaxOutputTokens++ },
		"pricing revision":    func(value *domain.AdmissionRequest) { value.Pricing.PricingRevision = "pricing-revision-2" },
		"pricing rate":        func(value *domain.AdmissionRequest) { value.Pricing.OutputCreditUnitsPerMillion++ },
	}
	for name, mutate := range mutations {
		t.Run(name, func(t *testing.T) {
			changed := request
			mutate(&changed)
			if _, _, err := service.Admit(t.Context(), principal, changed); !errors.Is(err, domain.ErrIdempotencyConflict) {
				t.Fatalf("changed request replay error=%v", err)
			}
		})
	}
}

func TestAdmissionFreezesPolicyRevisionWithoutCreatingAnotherBalance(t *testing.T) {
	service, store, _ := testService(t, []domain.Policy{tenantPolicy(1_000)})
	principal := gatewayPrincipal(domain.CapabilityAdmit)
	first, _, err := service.Admit(t.Context(), principal, admissionRequest("request-policy-1", 10))
	if err != nil || len(first.AccountBindings) != 1 || first.AccountBindings[0].PolicyRevision != 1 {
		t.Fatalf("first=%#v error=%v", first, err)
	}
	store.policies[0].Revision = 2
	second, _, err := service.Admit(t.Context(), principal, admissionRequest("request-policy-2", 10))
	if err != nil || len(second.AccountBindings) != 1 || second.AccountBindings[0].PolicyRevision != 2 {
		t.Fatalf("second=%#v error=%v", second, err)
	}
	if first.AccountBindings[0].AccountID != second.AccountBindings[0].AccountID || len(store.accounts) != 1 {
		t.Fatalf("policy revision created another balance: first=%#v second=%#v accounts=%#v", first, second, store.accounts)
	}
}

func TestAdmissionDigestRejectsTamperedPolicyBinding(t *testing.T) {
	service, store, _ := testService(t, []domain.Policy{tenantPolicy(1_000)})
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admissionRequest("request-tampered-binding", 10)
	if _, _, err := service.Admit(t.Context(), principal, request); err != nil {
		t.Fatal(err)
	}
	key := principal.TenantID + "\x00" + request.RequestID
	record := store.admissions[key]
	record.Snapshot.AccountBindings[0].PolicyRevision++
	store.admissions[key] = record
	if _, _, err := service.Admit(t.Context(), principal, request); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("tampered admission replay error=%v", err)
	}
	if _, _, err := service.Settle(t.Context(), principal, trustedEvidence(request, time.Date(2026, time.December, 8, 0, 0, 0, 0, time.UTC))); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("tampered admission settlement error=%v", err)
	}
}

func TestSettlementRejectsAccountScopeChangedAfterAdmission(t *testing.T) {
	service, store, now := testService(t, []domain.Policy{tenantPolicy(1_000)})
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admissionRequest("request-account-scope-tampered", 10)
	snapshot, _, err := service.Admit(t.Context(), principal, request)
	if err != nil {
		t.Fatal(err)
	}
	account := store.accounts[snapshot.AccountBindings[0].AccountID]
	account.SubjectID = "tenant-other"
	store.accounts[account.AccountID] = account
	if _, _, err := service.Settle(t.Context(), principal, trustedEvidence(request, now)); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("tampered account scope error=%v", err)
	}
}

func TestSettlementIsIdempotentAndChangedEvidenceConflicts(t *testing.T) {
	service, _, now := testService(t, []domain.Policy{tenantPolicy(1_000_000)})
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admissionRequest("request-replay", 100)
	if snapshot, _, err := service.Admit(t.Context(), principal, request); err != nil || !snapshot.Allowed {
		t.Fatalf("admission=%#v error=%v", snapshot, err)
	}
	evidence := trustedEvidence(request, now)
	first, replayed, err := service.Settle(t.Context(), principal, evidence)
	if err != nil || replayed {
		t.Fatalf("first=%#v replayed=%t error=%v", first, replayed, err)
	}
	second, replayed, err := service.Settle(t.Context(), principal, evidence)
	if err != nil || !replayed || !reflect.DeepEqual(first, second) {
		t.Fatalf("second=%#v replayed=%t error=%v", second, replayed, err)
	}
	evidence.Tokens.Output++
	if _, _, err := service.Settle(t.Context(), principal, evidence); !errors.Is(err, domain.ErrIdempotencyConflict) {
		t.Fatalf("changed settlement error=%v", err)
	}
}

func TestSettlementCannotChangeFrozenRoutePricingOrProvider(t *testing.T) {
	service, _, now := testService(t, []domain.Policy{tenantPolicy(1_000_000)})
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admissionRequest("request-bound", 100)
	if _, _, err := service.Admit(t.Context(), principal, request); err != nil {
		t.Fatal(err)
	}
	base := trustedEvidence(request, now)
	fixtures := []domain.InvocationEvidence{base, base, base, base}
	fixtures[0].RouteKey = "other-route"
	fixtures[1].ConnectionRevision = "other-connection"
	fixtures[2].PricingRevision = "other-pricing"
	fixtures[3].ProviderModel = "other-model"
	for _, evidence := range fixtures {
		if _, _, err := service.Settle(t.Context(), principal, evidence); !errors.Is(err, domain.ErrConflict) {
			t.Fatalf("changed evidence=%#v error=%v", evidence, err)
		}
	}
}

func TestFailureBeforeProviderCreatesZeroChargeWithoutLedgerDebit(t *testing.T) {
	service, store, now := testService(t, []domain.Policy{tenantPolicy(100)})
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admissionRequest("request-not-reached", 100)
	snapshot, _, err := service.Admit(t.Context(), principal, request)
	if err != nil {
		t.Fatal(err)
	}
	evidence := trustedEvidence(request, now)
	evidence.Outcome = "gateway_rejected"
	evidence.ReachedProvider = false
	evidence.UsageSource = "not_reached"
	evidence.UsageTrusted = false
	evidence.Tokens = domain.TokenUsage{}
	evidence.ProviderReference = ""
	settlement, _, err := service.Settle(t.Context(), principal, evidence)
	if err != nil {
		t.Fatal(err)
	}
	accountID := snapshot.AccountBindings[0].AccountID
	if settlement.Invocation.Charge.ChargedCreditUnits != 0 || len(settlement.Entries) != 0 || store.accounts[accountID].ConsumedCreditUnits != 0 {
		t.Fatalf("settlement=%#v account=%#v", settlement, store.accounts[accountID])
	}
}

func TestTenantAndUserAccountsAreBothDebitedAtomically(t *testing.T) {
	userPolicy := tenantPolicy(500)
	userPolicy.PolicyID = "policy-user"
	userPolicy.ScopeType = domain.ScopeUser
	userPolicy.SubjectID = "user-a"
	service, store, now := testService(t, []domain.Policy{tenantPolicy(500), userPolicy})
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admissionRequest("request-two-accounts", 50)
	snapshot, _, err := service.Admit(t.Context(), principal, request)
	if err != nil || len(snapshot.AccountBindings) != 2 {
		t.Fatalf("snapshot=%#v error=%v", snapshot, err)
	}
	settlement, _, err := service.Settle(t.Context(), principal, untrustedEvidence(request, now))
	if err != nil || len(settlement.Entries) != 2 {
		t.Fatalf("settlement=%#v error=%v", settlement, err)
	}
	for _, binding := range snapshot.AccountBindings {
		if store.accounts[binding.AccountID].ConsumedCreditUnits != 50 {
			t.Fatalf("account=%#v", store.accounts[binding.AccountID])
		}
	}
}

type fixedClock struct {
	now time.Time
}

func (clock fixedClock) Now() time.Time {
	return clock.now
}

type testApplication struct {
	capabilities *testCapabilities
}

type testCapabilities struct {
	*memoryStore
	fixedClock
}

func (application *testApplication) Admit(ctx context.Context, principal domain.ServicePrincipal, request domain.AdmissionRequest) (domain.AdmissionSnapshot, bool, error) {
	return Admit(ctx, application.capabilities, principal, request)
}

func (application *testApplication) Settle(ctx context.Context, principal domain.ServicePrincipal, evidence domain.InvocationEvidence) (domain.Settlement, bool, error) {
	return Settle(ctx, application.capabilities, principal, evidence)
}

func (application *testApplication) ObserveExternalAgent(ctx context.Context, principal domain.ServicePrincipal, observation domain.ExternalAgentUsageObservation) (domain.ExternalAgentUsageRecord, bool, error) {
	return ObserveExternalAgent(ctx, application.capabilities, principal, observation)
}

func (application *testApplication) CreatePolicy(ctx context.Context, principal domain.ManagementPrincipal, command CreatePolicyCommand) (domain.Policy, bool, error) {
	return CreatePolicy(ctx, application.capabilities, principal, command)
}

func (application *testApplication) UpdatePolicy(ctx context.Context, principal domain.ManagementPrincipal, command UpdatePolicyCommand) (domain.Policy, bool, error) {
	return UpdatePolicy(ctx, application.capabilities, principal, command)
}

func (application *testApplication) AdjustCredits(ctx context.Context, principal domain.ManagementPrincipal, command AdjustCreditsCommand) (domain.CreditAdjustment, bool, error) {
	return AdjustCredits(ctx, application.capabilities, principal, command)
}

func testService(t *testing.T, policies []domain.Policy) (*testApplication, *memoryStore, time.Time) {
	t.Helper()
	store := &memoryStore{
		policies: policies, accounts: map[string]domain.Account{}, admissions: map[string]domain.AdmissionRecord{},
		settlements: map[string]domain.Settlement{}, adjustments: map[string]domain.CreditAdjustment{},
		policyChanges: map[string]domain.PolicyChange{}, externalObservations: map[string]domain.ExternalAgentUsageRecord{},
	}
	now := time.Date(2026, time.December, 8, 0, 0, 0, 0, time.UTC)
	return &testApplication{capabilities: &testCapabilities{memoryStore: store, fixedClock: fixedClock{now: now}}}, store, now
}

func gatewayPrincipal(capabilities ...string) domain.ServicePrincipal {
	grants := map[string]struct{}{}
	for _, capability := range capabilities {
		grants[capability] = struct{}{}
	}
	return domain.ServicePrincipal{TenantID: "tenant-a", ApplicationID: "praxis-llm-gateway", AuthorizationRevision: "auth-revision-1", Capabilities: grants}
}

func controlPrincipal(capabilities ...string) domain.ServicePrincipal {
	grants := map[string]struct{}{}
	for _, capability := range capabilities {
		grants[capability] = struct{}{}
	}
	return domain.ServicePrincipal{TenantID: "tenant-a", ApplicationID: domain.ControlApplication, AuthorizationRevision: "auth-revision-1", Capabilities: grants}
}

func externalAgentObservation(now time.Time) domain.ExternalAgentUsageObservation {
	return domain.ExternalAgentUsageObservation{
		ObservationID: "observation-a", UserID: "user-a", RuntimeID: "runtime-a", WorkspaceID: "workspace-a",
		SessionID: "session-a", RunID: "run-a", MessageID: "message-a", AgentProvider: "codex-acp",
		ProviderModel: "current", Tokens: domain.TokenUsage{Input: 10, Output: 20},
		SourceEventSequence: 7, ObservedAt: now.Add(-time.Second),
	}
}

func managementPrincipal(capabilities ...string) domain.ManagementPrincipal {
	grants := map[string]struct{}{}
	for _, capability := range capabilities {
		grants[capability] = struct{}{}
	}
	return domain.ManagementPrincipal{TenantID: "tenant-a", SubjectID: "admin-a", AuthorizationRevision: "auth-revision-1", Capabilities: grants}
}

func tenantPolicy(limit int64) domain.Policy {
	return domain.Policy{PolicyID: "policy-tenant", TenantID: "tenant-a", ScopeType: domain.ScopeTenant, Period: "monthly", BaseCreditUnits: limit, Status: "active", Revision: 1}
}

func admissionRequest(requestID string, maximum int64) domain.AdmissionRequest {
	return domain.AdmissionRequest{
		RequestID: requestID, UserID: "user-a", RuntimeID: "runtime-a", RouteKey: "route-a", RouteRevision: "route-revision-1",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-1", Protocol: "openai_responses",
		Provider: "openai", ProviderModel: "gpt-5", MaxOutputTokens: maximum,
		Pricing: domain.PricingSnapshot{
			PricingRevision: "pricing-revision-1", Currency: "USD", OutputProviderMicrosPerMillion: 2_000_000,
			OutputCreditUnitsPerMillion: 1_000_000,
		},
	}
}

func untrustedEvidence(request domain.AdmissionRequest, now time.Time) domain.InvocationEvidence {
	evidence := trustedEvidence(request, now)
	evidence.UsageTrusted = false
	evidence.UsageSource = "unavailable"
	evidence.Tokens = domain.TokenUsage{Output: 1}
	return evidence
}

func trustedEvidence(request domain.AdmissionRequest, now time.Time) domain.InvocationEvidence {
	return domain.InvocationEvidence{
		RequestID: request.RequestID, RouteKey: request.RouteKey, RouteRevision: request.RouteRevision,
		ConnectionKey: request.ConnectionKey, ConnectionRevision: request.ConnectionRevision,
		PricingRevision: request.Pricing.PricingRevision, Protocol: request.Protocol, Provider: request.Provider,
		ProviderModel: request.ProviderModel, Outcome: "success", ReachedProvider: true, UsageSource: "provider_response",
		UsageTrusted: true, Tokens: domain.TokenUsage{Input: 10, Output: 20}, HTTPStatus: 200,
		ProviderReference: "provider-request-1", DurationMillis: 100, OccurredAt: now,
	}
}

type memoryStore struct {
	mutex                sync.Mutex
	policies             []domain.Policy
	accounts             map[string]domain.Account
	admissions           map[string]domain.AdmissionRecord
	settlements          map[string]domain.Settlement
	adjustments          map[string]domain.CreditAdjustment
	policyChanges        map[string]domain.PolicyChange
	externalObservations map[string]domain.ExternalAgentUsageRecord
	ledger               []domain.LedgerEntry
}

func (store *memoryStore) WithinAdmit(ctx context.Context, operation func(context.Context, AdmitTransactionCapabilities) error) error {
	store.mutex.Lock()
	defer store.mutex.Unlock()
	return operation(ctx, store)
}

func (store *memoryStore) WithinSettlement(ctx context.Context, operation func(context.Context, SettlementTransactionCapabilities) error) error {
	store.mutex.Lock()
	defer store.mutex.Unlock()
	return operation(ctx, store)
}

func (store *memoryStore) WithinExternalAgentObservation(ctx context.Context, operation func(context.Context, ExternalAgentObservationTransactionCapabilities) error) error {
	store.mutex.Lock()
	defer store.mutex.Unlock()
	return operation(ctx, store)
}

func (store *memoryStore) ExternalAgentObservation(_ context.Context, tenantID, observationID string) (domain.ExternalAgentUsageRecord, error) {
	record, ok := store.externalObservations[tenantID+"\x00"+observationID]
	if !ok {
		return domain.ExternalAgentUsageRecord{}, domain.ErrNotFound
	}
	return record, nil
}

func (store *memoryStore) SaveExternalAgentObservation(_ context.Context, record domain.ExternalAgentUsageRecord) error {
	key := record.TenantID + "\x00" + record.ObservationID
	if _, exists := store.externalObservations[key]; exists {
		return domain.ErrConflict
	}
	store.externalObservations[key] = record
	return nil
}

func (store *memoryStore) WithinPolicyCreation(ctx context.Context, operation func(context.Context, CreatePolicyTransactionCapabilities) error) error {
	store.mutex.Lock()
	defer store.mutex.Unlock()
	return operation(ctx, store)
}

func (store *memoryStore) WithinPolicyUpdate(ctx context.Context, operation func(context.Context, UpdatePolicyTransactionCapabilities) error) error {
	store.mutex.Lock()
	defer store.mutex.Unlock()
	return operation(ctx, store)
}

func (store *memoryStore) WithinCreditAdjustment(ctx context.Context, operation func(context.Context, CreditAdjustmentTransactionCapabilities) error) error {
	store.mutex.Lock()
	defer store.mutex.Unlock()
	return operation(ctx, store)
}

func (store *memoryStore) PolicyForUpdate(_ context.Context, tenantID, policyID string) (domain.Policy, error) {
	for _, policy := range store.policies {
		if policy.TenantID == tenantID && policy.PolicyID == policyID {
			return policy, nil
		}
	}
	return domain.Policy{}, domain.ErrNotFound
}

func (store *memoryStore) PolicyChangeForRevision(_ context.Context, tenantID, policyID string, revision int64) (domain.PolicyChange, error) {
	change, ok := store.policyChanges[policyChangeKey(tenantID, policyID, revision)]
	if !ok {
		return domain.PolicyChange{}, domain.ErrNotFound
	}
	return change, nil
}

func (store *memoryStore) InsertPolicy(_ context.Context, policy domain.Policy, change domain.PolicyChange) error {
	if !change.Binds(policy) || change.Operation != domain.PolicyCreated {
		return domain.ErrInvalid
	}
	for _, existing := range store.policies {
		if existing.TenantID == policy.TenantID && (existing.PolicyID == policy.PolicyID ||
			existing.ScopeType == policy.ScopeType && existing.SubjectID == policy.SubjectID && existing.Period == policy.Period) {
			return domain.ErrConflict
		}
	}
	key := policyChangeKey(change.TenantID, change.PolicyID, change.PolicyRevision)
	if _, exists := store.policyChanges[key]; exists {
		return domain.ErrConflict
	}
	store.policies = append(store.policies, policy)
	store.policyChanges[key] = change
	return nil
}

func (store *memoryStore) SavePolicy(_ context.Context, policy domain.Policy, expectedRevision int64, change domain.PolicyChange) error {
	if !change.Binds(policy) || change.Operation != domain.PolicyUpdated || change.PreviousRevision != expectedRevision {
		return domain.ErrInvalid
	}
	key := policyChangeKey(change.TenantID, change.PolicyID, change.PolicyRevision)
	if _, exists := store.policyChanges[key]; exists {
		return domain.ErrConflict
	}
	for index, existing := range store.policies {
		if existing.TenantID == policy.TenantID && existing.PolicyID == policy.PolicyID {
			if existing.Revision != expectedRevision {
				return domain.ErrConflict
			}
			store.policies[index] = policy
			store.policyChanges[key] = change
			return nil
		}
	}
	return domain.ErrNotFound
}

func policyChangeKey(tenantID, policyID string, revision int64) string {
	return tenantID + "\x00" + policyID + "\x00" + strconv.FormatInt(revision, 10)
}

func (store *memoryStore) CreditAdjustment(_ context.Context, tenantID, adjustmentID string) (domain.CreditAdjustment, error) {
	adjustment, ok := store.adjustments[tenantID+"\x00"+adjustmentID]
	if !ok {
		return domain.CreditAdjustment{}, domain.ErrNotFound
	}
	return adjustment, nil
}

func (store *memoryStore) SaveCreditAdjustment(_ context.Context, account domain.Account, adjustment domain.CreditAdjustment, entry domain.LedgerEntry) error {
	key := adjustment.TenantID + "\x00" + adjustment.AdjustmentID
	if _, exists := store.adjustments[key]; exists {
		return domain.ErrConflict
	}
	store.accounts[account.AccountID] = account
	store.adjustments[key] = adjustment
	store.ledger = append(store.ledger, entry)
	return nil
}

func (store *memoryStore) Admission(_ context.Context, tenantID, requestID string) (domain.AdmissionRecord, error) {
	record, ok := store.admissions[tenantID+"\x00"+requestID]
	if !ok {
		return domain.AdmissionRecord{}, domain.ErrNotFound
	}
	return record, nil
}

func (store *memoryStore) AdmissionForSettlement(ctx context.Context, tenantID, requestID string) (domain.AdmissionRecord, error) {
	return store.Admission(ctx, tenantID, requestID)
}

func (store *memoryStore) ActivePolicies(_ context.Context, tenantID, userID string) ([]domain.Policy, error) {
	result := []domain.Policy{}
	for _, policy := range store.policies {
		if policy.TenantID == tenantID && policy.Applies(userID) {
			result = append(result, policy)
		}
	}
	return result, nil
}

func (store *memoryStore) AccountForUpdate(_ context.Context, desired domain.Account) (domain.Account, error) {
	if account, ok := store.accounts[desired.AccountID]; ok {
		return account, nil
	}
	store.accounts[desired.AccountID] = desired
	return desired, nil
}

func (store *memoryStore) SaveAdmission(_ context.Context, record domain.AdmissionRecord) error {
	key := record.TenantID + "\x00" + record.Request.RequestID
	if _, exists := store.admissions[key]; exists {
		return domain.ErrConflict
	}
	store.admissions[key] = record
	return nil
}

func (store *memoryStore) Settlement(_ context.Context, tenantID, requestID string) (domain.Settlement, error) {
	settlement, ok := store.settlements[tenantID+"\x00"+requestID]
	if !ok {
		return domain.Settlement{}, domain.ErrNotFound
	}
	return settlement, nil
}

func (store *memoryStore) AccountByIDForUpdate(_ context.Context, tenantID, accountID string) (domain.Account, error) {
	account, ok := store.accounts[accountID]
	if !ok || account.TenantID != tenantID {
		return domain.Account{}, domain.ErrNotFound
	}
	return account, nil
}

func (store *memoryStore) SaveSettlement(_ context.Context, invocation domain.Invocation, accounts []domain.Account, entries []domain.LedgerEntry) error {
	key := invocation.TenantID + "\x00" + invocation.RequestID
	if _, exists := store.settlements[key]; exists {
		return domain.ErrConflict
	}
	for _, account := range accounts {
		store.accounts[account.AccountID] = account
	}
	store.settlements[key] = domain.Settlement{Invocation: invocation, Entries: append([]domain.LedgerEntry(nil), entries...)}
	return nil
}

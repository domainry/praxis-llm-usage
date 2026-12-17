package usageledger

import (
	"context"
	"encoding/json"
	"errors"
	"path/filepath"
	"sync"
	"testing"
	"time"

	"github.com/domainry/domainry-orm/query"
	"github.com/domainry/praxis-llm-usage/internal/composition/databasehost"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
)

func TestSQLiteExternalAgentUsageRemainsOutsideBillingLedger(t *testing.T) {
	store, application := openUsageStore(t)
	runExternalAgentObservationContract(t, store, application, "tenant-external-agent")
}

func TestSQLiteSettlementCrossesAccountAndNextAdmissionIsDenied(t *testing.T) {
	_, service := openUsageStore(t)
	now := time.Now().UTC()
	if _, _, err := service.CreatePolicy(t.Context(), managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-tenant", domain.ScopeTenant, "", 100)); err != nil {
		t.Fatal(err)
	}
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admission("request-1", 110)
	snapshot, replayed, err := service.Admit(t.Context(), principal, request)
	if err != nil || replayed || !snapshot.Allowed || len(snapshot.AccountBindings) != 1 {
		t.Fatalf("snapshot=%#v replayed=%t error=%v", snapshot, replayed, err)
	}
	settlement, replayed, err := service.Settle(t.Context(), principal, unavailableUsage(request, now))
	if err != nil || replayed || settlement.Invocation.Charge.ChargedCreditUnits != 110 || len(settlement.Entries) != 1 {
		t.Fatalf("settlement=%#v replayed=%t error=%v", settlement, replayed, err)
	}
	next, _, err := service.Admit(t.Context(), principal, admission("request-2", 1))
	if err != nil || next.Allowed || next.Reason != "credit_limit_exceeded" {
		t.Fatalf("next=%#v error=%v", next, err)
	}
}

func TestSQLiteSettlementIsAtomicAndConcurrentReplayDebitsOnce(t *testing.T) {
	store, service := openUsageStore(t)
	now := time.Now().UTC()
	if _, _, err := service.CreatePolicy(t.Context(), managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-tenant", domain.ScopeTenant, "", 1_000)); err != nil {
		t.Fatal(err)
	}
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admission("request-concurrent", 100)
	snapshot, _, err := service.Admit(t.Context(), principal, request)
	if err != nil {
		t.Fatal(err)
	}
	evidence := unavailableUsage(request, now)
	var wait sync.WaitGroup
	results := make(chan bool, 2)
	errorsChannel := make(chan error, 2)
	for range 2 {
		wait.Add(1)
		go func() {
			defer wait.Done()
			_, replayed, settleErr := service.Settle(t.Context(), principal, evidence)
			results <- replayed
			errorsChannel <- settleErr
		}()
	}
	wait.Wait()
	close(results)
	close(errorsChannel)
	for settleErr := range errorsChannel {
		if settleErr != nil {
			t.Fatal(settleErr)
		}
	}
	replayedCount := 0
	for replayed := range results {
		if replayed {
			replayedCount++
		}
	}
	if replayedCount != 1 {
		t.Fatalf("replayed count = %d", replayedCount)
	}
	var account domain.Account
	if err := store.withinWrite(t.Context(), func(ctx context.Context, transaction *sqlTransaction) error {
		var loadErr error
		account, loadErr = transaction.AccountByIDForUpdate(ctx, "tenant-a", snapshot.AccountBindings[0].AccountID)
		return loadErr
	}); err != nil {
		t.Fatal(err)
	}
	if account.ConsumedCreditUnits != 100 || account.Revision != 2 {
		t.Fatalf("account=%#v", account)
	}
}

func TestSQLiteSettlementRejectsChangedEvidenceAndCrossTenantScope(t *testing.T) {
	_, service := openUsageStore(t)
	now := time.Now().UTC()
	if _, _, err := service.CreatePolicy(t.Context(), managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-tenant", domain.ScopeTenant, "", 1_000)); err != nil {
		t.Fatal(err)
	}
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	request := admission("request-bound", 100)
	if _, _, err := service.Admit(t.Context(), principal, request); err != nil {
		t.Fatal(err)
	}
	evidence := unavailableUsage(request, now)
	if _, _, err := service.Settle(t.Context(), principal, evidence); err != nil {
		t.Fatal(err)
	}
	evidence.RouteRevision = "route-revision-other"
	if _, _, err := service.Settle(t.Context(), principal, evidence); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("changed evidence error=%v", err)
	}
	otherTenant := principal
	otherTenant.TenantID = "tenant-b"
	if _, _, err := service.Settle(t.Context(), otherTenant, unavailableUsage(request, now)); !errors.Is(err, domain.ErrNotFound) {
		t.Fatalf("cross-tenant settlement error=%v", err)
	}
}

func TestSQLitePolicyManagementIsTenantBoundAndRevisionChecked(t *testing.T) {
	_, service := openUsageStore(t)
	principal := managementPrincipal(domain.CapabilityPolicyManage)
	command := policyCommand("policy-tenant", domain.ScopeTenant, "", 100)
	created, replayed, err := service.CreatePolicy(t.Context(), principal, command)
	if err != nil || replayed || created.TenantID != "tenant-a" || created.Revision != 1 {
		t.Fatalf("created=%#v replayed=%t error=%v", created, replayed, err)
	}
	if _, replayed, err := service.CreatePolicy(t.Context(), principal, command); err != nil || !replayed {
		t.Fatalf("replayed=%t error=%v", replayed, err)
	}
	command.BaseCreditUnits = 101
	if _, _, err := service.CreatePolicy(t.Context(), principal, command); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("changed replay error=%v", err)
	}
	updated, replayed, err := service.UpdatePolicy(t.Context(), principal, handlers.UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 250, Status: "active",
	})
	if err != nil || replayed || updated.Revision != 2 || updated.BaseCreditUnits != 250 {
		t.Fatalf("updated=%#v replayed=%t error=%v", updated, replayed, err)
	}
	if _, replayed, err := service.UpdatePolicy(t.Context(), principal, handlers.UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 250, Status: "active",
	}); err != nil || !replayed {
		t.Fatalf("replayed=%t error=%v", replayed, err)
	}
	if _, _, err := service.UpdatePolicy(t.Context(), principal, handlers.UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 300, Status: "active",
	}); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("stale update error=%v", err)
	}
	otherTenant := principal
	otherTenant.TenantID = "tenant-b"
	otherPolicy, replayed, err := service.CreatePolicy(t.Context(), otherTenant, policyCommand("policy-tenant", domain.ScopeTenant, "", 75))
	if err != nil || replayed || otherPolicy.TenantID != "tenant-b" {
		t.Fatalf("other tenant policy=%#v replayed=%t error=%v", otherPolicy, replayed, err)
	}
	if _, _, err := service.UpdatePolicy(t.Context(), otherTenant, handlers.UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 80, Status: "active",
	}); err != nil {
		t.Fatalf("other tenant update error=%v", err)
	}
	missingTenant := principal
	missingTenant.TenantID = "tenant-c"
	if _, _, err := service.UpdatePolicy(t.Context(), missingTenant, handlers.UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 2, BaseCreditUnits: 300, Status: "active",
	}); !errors.Is(err, domain.ErrNotFound) {
		t.Fatalf("cross-tenant update error=%v", err)
	}
}

func TestSQLitePolicyQueryIsTenantBoundAndKeysetPaginated(t *testing.T) {
	store, service := openUsageStore(t)
	manager := managementPrincipal(domain.CapabilityPolicyManage)
	for index, policyID := range []string{"policy-a", "policy-b"} {
		if _, _, err := service.CreatePolicy(t.Context(), manager, policyCommand(policyID, domain.ScopeUser, "user-"+string(rune('a'+index)), 100)); err != nil {
			t.Fatal(err)
		}
	}
	other := manager
	other.TenantID = "tenant-b"
	if _, _, err := service.CreatePolicy(t.Context(), other, policyCommand("policy-other", domain.ScopeTenant, "", 100)); err != nil {
		t.Fatal(err)
	}
	first, err := store.UsagePolicies(t.Context(), "tenant-a", handlers.PolicyPage{Limit: 1})
	if err != nil || len(first.Items) != 1 || first.Items[0].PolicyID != "policy-a" || first.NextAfterID != "policy-a" {
		t.Fatalf("first=%#v error=%v", first, err)
	}
	second, err := store.UsagePolicies(t.Context(), "tenant-a", handlers.PolicyPage{Limit: 1, AfterID: first.NextAfterID})
	if err != nil || len(second.Items) != 1 || second.Items[0].PolicyID != "policy-b" || second.NextAfterID != "" {
		t.Fatalf("second=%#v error=%v", second, err)
	}
	for _, page := range []handlers.PolicyList{first, second} {
		for _, policy := range page.Items {
			if policy.TenantID != "tenant-a" || policy.PolicyID == "policy-other" {
				t.Fatalf("cross-tenant policy leaked: %#v", policy)
			}
		}
	}
}

func TestSQLiteCurrentAccountFreezesBaseWhileAdmissionTracksPolicyRevision(t *testing.T) {
	store, service := openUsageStore(t)
	manager := managementPrincipal(domain.CapabilityPolicyManage)
	if _, _, err := service.CreatePolicy(t.Context(), manager, policyCommand("policy-tenant", domain.ScopeTenant, "", 100)); err != nil {
		t.Fatal(err)
	}
	first, _, err := service.Admit(t.Context(), gatewayPrincipal(domain.CapabilityAdmit), admission("request-policy-1", 1))
	if err != nil {
		t.Fatal(err)
	}
	if _, _, err := service.UpdatePolicy(t.Context(), manager, handlers.UpdatePolicyCommand{
		PolicyID: "policy-tenant", ExpectedRevision: 1, BaseCreditUnits: 250, Status: "active",
	}); err != nil {
		t.Fatal(err)
	}
	second, _, err := service.Admit(t.Context(), gatewayPrincipal(domain.CapabilityAdmit), admission("request-policy-2", 1))
	if err != nil || second.AccountBindings[0].PolicyRevision != 2 || first.AccountBindings[0].AccountID != second.AccountBindings[0].AccountID {
		t.Fatalf("first=%#v second=%#v error=%v", first, second, err)
	}
	var account domain.Account
	if err := store.withinWrite(t.Context(), func(ctx context.Context, transaction *sqlTransaction) error {
		var loadErr error
		account, loadErr = transaction.AccountByIDForUpdate(ctx, "tenant-a", first.AccountBindings[0].AccountID)
		return loadErr
	}); err != nil {
		t.Fatal(err)
	}
	if account.BaseCreditUnits != 100 {
		t.Fatalf("current-period base was rewritten: %#v", account)
	}
}

func TestSQLiteCreditAdjustmentIsAtomicAndConcurrentReplayAppliesOnce(t *testing.T) {
	store, service := openUsageStore(t)
	if _, _, err := service.CreatePolicy(t.Context(), managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-tenant", domain.ScopeTenant, "", 100)); err != nil {
		t.Fatal(err)
	}
	principal := managementPrincipal(domain.CapabilityCreditAdjust)
	command := handlers.AdjustCreditsCommand{
		AdjustmentID: "adjustment-concurrent", PolicyID: "policy-tenant", CreditDeltaUnits: 50, Reason: "approved capacity increase",
	}
	var wait sync.WaitGroup
	replayedResults := make(chan bool, 2)
	errorsChannel := make(chan error, 2)
	for range 2 {
		wait.Add(1)
		go func() {
			defer wait.Done()
			_, replayed, adjustErr := service.AdjustCredits(t.Context(), principal, command)
			replayedResults <- replayed
			errorsChannel <- adjustErr
		}()
	}
	wait.Wait()
	close(replayedResults)
	close(errorsChannel)
	for adjustErr := range errorsChannel {
		if adjustErr != nil {
			t.Fatal(adjustErr)
		}
	}
	replayedCount := 0
	for replayed := range replayedResults {
		if replayed {
			replayedCount++
		}
	}
	if replayedCount != 1 {
		t.Fatalf("replayed count=%d", replayedCount)
	}
	var adjusted, ledgerEntries int
	if err := store.database.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM usage_credit_adjustments WHERE tenant_id = ?", "tenant-a").Scan(&adjusted); err != nil {
		t.Fatal(err)
	}
	if err := store.database.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM usage_ledger_entries WHERE tenant_id = ? AND entry_type = ?", "tenant-a", "adjustment").Scan(&ledgerEntries); err != nil {
		t.Fatal(err)
	}
	if adjusted != 1 || ledgerEntries != 1 {
		t.Fatalf("adjustments=%d ledger=%d", adjusted, ledgerEntries)
	}
	if _, _, err := service.AdjustCredits(t.Context(), principal, handlers.AdjustCreditsCommand{
		AdjustmentID: "adjustment-zero", PolicyID: "policy-tenant", CreditDeltaUnits: -150, Reason: "suspend remaining capacity",
	}); err != nil {
		t.Fatal(err)
	}
	snapshot, _, err := service.Admit(t.Context(), gatewayPrincipal(domain.CapabilityAdmit), admission("request-after-zero", 1))
	if err != nil || snapshot.Allowed || snapshot.Reason != "credit_limit_exceeded" {
		t.Fatalf("snapshot=%#v error=%v", snapshot, err)
	}
}

func TestSQLiteCreditAdjustmentCannotReadAnotherTenantPolicy(t *testing.T) {
	_, service := openUsageStore(t)
	if _, _, err := service.CreatePolicy(t.Context(), managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-tenant", domain.ScopeTenant, "", 100)); err != nil {
		t.Fatal(err)
	}
	principal := managementPrincipal(domain.CapabilityCreditAdjust)
	principal.TenantID = "tenant-b"
	_, _, err := service.AdjustCredits(t.Context(), principal, handlers.AdjustCreditsCommand{
		AdjustmentID: "adjustment-cross-tenant", PolicyID: "policy-tenant", CreditDeltaUnits: 10, Reason: "approved increase",
	})
	if !errors.Is(err, domain.ErrNotFound) {
		t.Fatalf("cross-tenant adjustment error=%v", err)
	}
}

func TestSQLiteCreditAdjustmentReplayRejectsTamperedStoredResult(t *testing.T) {
	store, service := openUsageStore(t)
	if _, _, err := service.CreatePolicy(t.Context(), managementPrincipal(domain.CapabilityPolicyManage), policyCommand("policy-tenant", domain.ScopeTenant, "", 100)); err != nil {
		t.Fatal(err)
	}
	principal := managementPrincipal(domain.CapabilityCreditAdjust)
	command := handlers.AdjustCreditsCommand{
		AdjustmentID: "adjustment-tampered", PolicyID: "policy-tenant", CreditDeltaUnits: 10, Reason: "approved increase",
	}
	if _, _, err := service.AdjustCredits(t.Context(), principal, command); err != nil {
		t.Fatal(err)
	}
	var payload string
	if err := store.database.QueryRowContext(
		t.Context(), "SELECT payload_json FROM usage_credit_adjustments WHERE tenant_id = ? AND adjustment_id = ?",
		"tenant-a", command.AdjustmentID,
	).Scan(&payload); err != nil {
		t.Fatal(err)
	}
	var adjustment domain.CreditAdjustment
	if err := json.Unmarshal([]byte(payload), &adjustment); err != nil {
		t.Fatal(err)
	}
	adjustment.RemainingCreditUnits++
	tampered, err := json.Marshal(adjustment)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := store.database.ExecContext(
		t.Context(), "UPDATE usage_credit_adjustments SET payload_json = ? WHERE tenant_id = ? AND adjustment_id = ?",
		string(tampered), "tenant-a", command.AdjustmentID,
	); err != nil {
		t.Fatal(err)
	}
	if _, _, err := service.AdjustCredits(t.Context(), principal, command); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("tampered replay error=%v", err)
	}
}

func TestSQLiteUsageQueriesEnforcePrincipalScopeAndKeysetPagination(t *testing.T) {
	store, service := openUsageStore(t)
	manager := managementPrincipal(domain.CapabilityPolicyManage)
	for _, command := range []handlers.CreatePolicyCommand{
		policyCommand("policy-user-a", domain.ScopeUser, "user-a", 1_000),
		policyCommand("policy-user-b", domain.ScopeUser, "user-b", 1_000),
	} {
		if _, _, err := service.CreatePolicy(t.Context(), manager, command); err != nil {
			t.Fatal(err)
		}
	}
	gateway := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	settledAt := time.Now().UTC()
	for index, userID := range []string{"user-a", "user-b"} {
		request := admission("request-query-"+userID, int64(10+index))
		request.OrgIDs = []string{"dept-" + userID, "parent"}
		if index == 1 {
			request.Pricing.Currency = "CNY"
		}
		request.UserID = userID
		if _, _, err := service.Admit(t.Context(), gateway, request); err != nil {
			t.Fatal(err)
		}
		if _, _, err := service.Settle(t.Context(), gateway, unavailableUsage(request, settledAt.Add(time.Duration(index)*time.Millisecond))); err != nil {
			t.Fatal(err)
		}
	}

	otherManager := manager
	otherManager.TenantID = "tenant-b"
	if _, _, err := service.CreatePolicy(t.Context(), otherManager, policyCommand("policy-user-c", domain.ScopeUser, "user-c", 1_000)); err != nil {
		t.Fatal(err)
	}
	otherGateway := gateway
	otherGateway.TenantID = "tenant-b"
	otherRequest := admission("request-query-user-c", 99)
	otherRequest.UserID = "user-c"
	if _, _, err := service.Admit(t.Context(), otherGateway, otherRequest); err != nil {
		t.Fatal(err)
	}
	if _, _, err := service.Settle(t.Context(), otherGateway, unavailableUsage(otherRequest, settledAt.Add(2*time.Millisecond))); err != nil {
		t.Fatal(err)
	}

	rangeValue := handlers.TimeRange{From: settledAt.Add(-time.Minute), To: settledAt.Add(time.Minute)}
	ownPrincipal := domain.ManagementPrincipal{
		TenantID: "tenant-a", SubjectID: "user-a", AuthorizationRevision: "auth-revision-user-a",
		Capabilities: map[string]struct{}{domain.CapabilityOwnRead: {}},
	}
	ownOverview, err := handlers.ReadOwnOverview(t.Context(), store, ownPrincipal, rangeValue)
	if err != nil {
		t.Fatal(err)
	}
	if ownOverview.Balance.AccountCount != 1 || ownOverview.Aggregate.InvocationCount != 1 ||
		ownOverview.Aggregate.ChargedCreditUnits != 10 || ownOverview.Balance.ConsumedCreditUnits != 10 {
		t.Fatalf("own overview=%#v", ownOverview)
	}
	ownInvocations, err := handlers.ReadOwnInvocations(t.Context(), store, ownPrincipal, rangeValue, handlers.Page{Limit: 50})
	if err != nil || len(ownInvocations.Items) != 1 || ownInvocations.Items[0].UserID != "user-a" {
		t.Fatalf("own invocations=%#v error=%v", ownInvocations, err)
	}
	ownLedger, err := handlers.ReadOwnLedger(t.Context(), store, ownPrincipal, rangeValue, handlers.Page{Limit: 50})
	if err != nil || len(ownLedger.Items) != 1 || ownLedger.Items[0].ReferenceID != "request-query-user-a" {
		t.Fatalf("own ledger=%#v error=%v", ownLedger, err)
	}

	tenantPrincipal := managementPrincipal(domain.CapabilityTenantRead)
	tenantOverview, err := handlers.ReadTenantOverview(t.Context(), store, tenantPrincipal, rangeValue)
	if err != nil {
		t.Fatal(err)
	}
	report := tenantOverview.Analysis
	if report == nil || len(report.Departments) != 2 || report.Departments[0].Key != "dept-user-b" || report.Members[0].Tokens != 11 || len(report.Models) != 1 || report.Models[0].Tokens != 21 || ownOverview.Analysis != nil {
		t.Fatalf("unexpected analysis %#v", report)
	}
	var total int64
	for _, day := range report.Days {
		total += day.Tokens
	}
	if total != 21 {
		t.Fatalf("daily total %d", total)
	}
	if tenantOverview.Balance.AccountCount != 2 || tenantOverview.Aggregate.InvocationCount != 2 ||
		tenantOverview.Aggregate.ChargedCreditUnits != 21 || tenantOverview.Balance.ConsumedCreditUnits != 21 {
		t.Fatalf("tenant overview=%#v", tenantOverview)
	}
	first, err := handlers.ReadTenantInvocations(t.Context(), store, tenantPrincipal, rangeValue, handlers.Page{Limit: 1})
	if err != nil || len(first.Items) != 1 || first.NextBeforeID == "" || first.Items[0].UserID == "user-c" {
		t.Fatalf("first page=%#v error=%v", first, err)
	}
	second, err := handlers.ReadTenantInvocations(t.Context(), store, tenantPrincipal, rangeValue, handlers.Page{
		Limit: 1, BeforeAt: first.NextBeforeAt, BeforeID: first.NextBeforeID,
	})
	if err != nil || len(second.Items) != 1 || second.Items[0].InvocationID == first.Items[0].InvocationID || second.Items[0].UserID == "user-c" {
		t.Fatalf("second page=%#v error=%v", second, err)
	}
	for _, item := range append(first.Items, second.Items...) {
		if item.OrganizationID != "dept-"+item.UserID || item.Currency != map[string]string{"user-a": "USD", "user-b": "CNY"}[item.UserID] {
			t.Fatalf("billing fact mismatch %#v", item)
		}
	}
	tenantLedger, err := handlers.ReadTenantLedger(t.Context(), store, tenantPrincipal, rangeValue, handlers.Page{Limit: 50})
	if err != nil || len(tenantLedger.Items) != 2 {
		t.Fatalf("tenant ledger=%#v error=%v", tenantLedger, err)
	}
}

type systemClock struct{}

func (systemClock) Now() time.Time {
	return time.Now().UTC()
}

type sqliteApplication struct {
	capabilities *sqliteCapabilities
}

type sqliteCapabilities struct {
	*SQLStore
	systemClock
}

func (application *sqliteApplication) Admit(ctx context.Context, principal domain.ServicePrincipal, request domain.AdmissionRequest) (domain.AdmissionSnapshot, bool, error) {
	return handlers.Admit(ctx, application.capabilities, principal, request)
}

func (application *sqliteApplication) Settle(ctx context.Context, principal domain.ServicePrincipal, evidence domain.InvocationEvidence) (domain.Settlement, bool, error) {
	return handlers.Settle(ctx, application.capabilities, principal, evidence)
}

func (application *sqliteApplication) ObserveExternalAgent(ctx context.Context, principal domain.ServicePrincipal, observation domain.ExternalAgentUsageObservation) (domain.ExternalAgentUsageRecord, bool, error) {
	return handlers.ObserveExternalAgent(ctx, application.capabilities, principal, observation)
}

func (application *sqliteApplication) CreatePolicy(ctx context.Context, principal domain.ManagementPrincipal, command handlers.CreatePolicyCommand) (domain.Policy, bool, error) {
	return handlers.CreatePolicy(ctx, application.capabilities, principal, command)
}

func (application *sqliteApplication) UpdatePolicy(ctx context.Context, principal domain.ManagementPrincipal, command handlers.UpdatePolicyCommand) (domain.Policy, bool, error) {
	return handlers.UpdatePolicy(ctx, application.capabilities, principal, command)
}

func (application *sqliteApplication) AdjustCredits(ctx context.Context, principal domain.ManagementPrincipal, command handlers.AdjustCreditsCommand) (domain.CreditAdjustment, bool, error) {
	return handlers.AdjustCredits(ctx, application.capabilities, principal, command)
}

func openUsageStore(t *testing.T) (*SQLStore, *sqliteApplication) {
	t.Helper()
	host, err := databasehost.Open(t.Context(), databasehost.Config{Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "usage.db")})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = host.Close() })
	coordinator, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	if err := ApplyMigrations(t.Context(), coordinator, host.Database(), host.Profile(), host.Renderer()); err != nil {
		t.Fatal(err)
	}
	store, err := NewSQLStore(host.Database(), host.Profile(), host.Renderer(), host.Driver())
	if err != nil {
		t.Fatal(err)
	}
	return store, &sqliteApplication{capabilities: &sqliteCapabilities{SQLStore: store}}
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

func runExternalAgentObservationContract(t *testing.T, store *SQLStore, application *sqliteApplication, tenantID string) {
	t.Helper()
	invocationsBefore := tableCount(t, store, invocationTable)
	ledgerBefore := tableCount(t, store, ledgerTable)
	principal := controlPrincipal(domain.CapabilityObserveAgent)
	principal.TenantID = tenantID
	observation := domain.ExternalAgentUsageObservation{
		ObservationID: "observation-a", UserID: "user-a", RuntimeID: "runtime-a", WorkspaceID: "workspace-a",
		SessionID: "session-a", RunID: "run-a", MessageID: "message-a", AgentProvider: "codex-acp",
		ProviderModel: "current", Tokens: domain.TokenUsage{Input: 10, Output: 20},
		SourceEventSequence: 7, ObservedAt: time.Now().UTC().Add(-time.Second),
	}
	first, replayed, err := application.ObserveExternalAgent(t.Context(), principal, observation)
	if err != nil || replayed || first.UsageTrusted || first.UsageSource != "external_agent_reported" {
		t.Fatalf("first=%#v replayed=%t error=%v", first, replayed, err)
	}
	second, replayed, err := application.ObserveExternalAgent(t.Context(), principal, observation)
	if err != nil || !replayed || second.ObservationDigest != first.ObservationDigest {
		t.Fatalf("second=%#v replayed=%t error=%v", second, replayed, err)
	}
	changed := observation
	changed.Tokens.Output++
	if _, _, err := application.ObserveExternalAgent(t.Context(), principal, changed); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("changed observation error=%v", err)
	}
	observations := tableCount(t, store, externalObservationTable, query.Equal("tenant_id", tenantID))
	invocationsAfter := tableCount(t, store, invocationTable)
	ledgerAfter := tableCount(t, store, ledgerTable)
	if observations != 1 || invocationsAfter != invocationsBefore || ledgerAfter != ledgerBefore {
		t.Fatalf("observations=%d invocations=%d→%d ledger=%d→%d", observations, invocationsBefore, invocationsAfter, ledgerBefore, ledgerAfter)
	}
}

func tableCount(t *testing.T, store *SQLStore, table string, predicates ...query.Predicate) int {
	t.Helper()
	builder := query.NewSelectBuilder(store.renderer, table).Projections(query.Project(query.CountAll()))
	if len(predicates) > 0 {
		builder = builder.Where(query.And(predicates...))
	}
	statement, arguments, err := builder.Build()
	if err != nil {
		t.Fatal(err)
	}
	var count int
	if err := store.database.QueryRowContext(t.Context(), statement, arguments...).Scan(&count); err != nil {
		t.Fatal(err)
	}
	return count
}

func managementPrincipal(capabilities ...string) domain.ManagementPrincipal {
	grants := map[string]struct{}{}
	for _, capability := range capabilities {
		grants[capability] = struct{}{}
	}
	return domain.ManagementPrincipal{TenantID: "tenant-a", SubjectID: "admin-a", AuthorizationRevision: "auth-revision-1", Capabilities: grants}
}

func policy(id string, scope domain.ScopeType, subject string, limit int64) domain.Policy {
	return domain.Policy{PolicyID: id, TenantID: "tenant-a", ScopeType: scope, SubjectID: subject, Period: "monthly", BaseCreditUnits: limit, Status: "active", Revision: 1}
}

func policyCommand(id string, scope domain.ScopeType, subject string, limit int64) handlers.CreatePolicyCommand {
	return handlers.CreatePolicyCommand{PolicyID: id, ScopeType: scope, SubjectID: subject, Period: "monthly", BaseCreditUnits: limit}
}

func admission(requestID string, maximum int64) domain.AdmissionRequest {
	return domain.AdmissionRequest{
		RequestID: requestID, UserID: "user-a", RuntimeID: "runtime-a", RouteKey: "route-a", RouteRevision: "route-revision-1",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-1", Protocol: "openai_responses",
		Provider: "openai", ProviderModel: "gpt-5", MaxOutputTokens: maximum,
		Pricing: domain.PricingSnapshot{PricingRevision: "pricing-revision-1", Currency: "USD", OutputCreditUnitsPerMillion: 1_000_000},
	}
}

func unavailableUsage(request domain.AdmissionRequest, now time.Time) domain.InvocationEvidence {
	return domain.InvocationEvidence{
		RequestID: request.RequestID, RouteKey: request.RouteKey, RouteRevision: request.RouteRevision,
		ConnectionKey: request.ConnectionKey, ConnectionRevision: request.ConnectionRevision,
		PricingRevision: request.Pricing.PricingRevision, Protocol: request.Protocol, Provider: request.Provider,
		ProviderModel: request.ProviderModel, Outcome: "success", ReachedProvider: true, UsageSource: "unavailable",
		UsageTrusted: false, HTTPStatus: 200, ProviderReference: "provider-request-1", DurationMillis: 100, OccurredAt: now,
	}
}

package usageledger

import (
	"context"
	"errors"
	"os"
	"sync"
	"testing"
	"time"

	"github.com/domainry/praxis-llm-usage/internal/composition/databasehost"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
)

func TestExternalDatabaseUsageLedgerContract(t *testing.T) {
	tests := []struct {
		name      string
		driver    string
		dsnEnv    string
		schemaEnv string
	}{
		{name: "postgres", driver: "postgres", dsnEnv: "PRAXIS_LLM_USAGE_TEST_POSTGRES_DSN", schemaEnv: "PRAXIS_LLM_USAGE_TEST_POSTGRES_SCHEMA"},
		{name: "mysql", driver: "mysql", dsnEnv: "PRAXIS_LLM_USAGE_TEST_MYSQL_DSN"},
		{name: "tidb", driver: "tidb", dsnEnv: "PRAXIS_LLM_USAGE_TEST_TIDB_DSN"},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			dsn := os.Getenv(test.dsnEnv)
			if dsn == "" {
				t.Skip("external database DSN is not configured")
			}
			host, err := databasehost.Open(t.Context(), databasehost.Config{
				Driver: test.driver, DSN: dsn, Schema: os.Getenv(test.schemaEnv),
			})
			if err != nil {
				t.Fatal(err)
			}
			defer host.Close()
			coordinator, err := databasehost.NewMigrationCoordinator(host)
			if err != nil {
				t.Fatal(err)
			}
			for range 2 {
				if err := ApplyMigrations(t.Context(), coordinator, host.Database(), host.Profile(), host.Renderer()); err != nil {
					t.Fatal(err)
				}
			}
			store, err := NewSQLStore(host.Database(), host.Profile(), host.Renderer(), host.Driver())
			if err != nil {
				t.Fatal(err)
			}
			service := &sqliteApplication{capabilities: &sqliteCapabilities{SQLStore: store}}
			runExternalUsageContract(t, store, service)
			runExternalUsageQueryContract(t, store, service)
			runExternalAgentObservationContract(t, store, service, "tenant-external-agent")
		})
	}
}

func runExternalUsageQueryContract(t *testing.T, store *SQLStore, service *sqliteApplication) {
	t.Helper()
	manager := managementPrincipal(domain.CapabilityPolicyManage)
	manager.TenantID = "tenant-query"
	for _, userID := range []string{"user-query-a", "user-query-b"} {
		if _, _, err := service.CreatePolicy(t.Context(), manager, policyCommand("policy-"+userID, domain.ScopeUser, userID, 1_000)); err != nil {
			t.Fatal(err)
		}
	}
	policies, err := handlers.ReadTenantPolicies(t.Context(), store, manager, handlers.PolicyPage{Limit: 1})
	if err != nil || len(policies.Items) != 1 || policies.NextAfterID == "" {
		t.Fatalf("policy page=%#v error=%v", policies, err)
	}
	nextPolicies, err := handlers.ReadTenantPolicies(t.Context(), store, manager, handlers.PolicyPage{Limit: 1, AfterID: policies.NextAfterID})
	if err != nil || len(nextPolicies.Items) != 1 || nextPolicies.Items[0].PolicyID == policies.Items[0].PolicyID {
		t.Fatalf("next policy page=%#v error=%v", nextPolicies, err)
	}
	rateRequest := domain.ManagementRateLimitRequest{
		TenantID: manager.TenantID, UserID: manager.SubjectID, EndpointPolicy: "usage.policy.list",
		Scope: domain.ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 1, WindowSeconds: 60,
	}
	allowed, err := store.AllowManagementRequest(t.Context(), rateRequest)
	if err != nil || !allowed.Allowed {
		t.Fatalf("first rate decision=%#v error=%v", allowed, err)
	}
	denied, err := store.AllowManagementRequest(t.Context(), rateRequest)
	if err != nil || denied.Allowed || denied.RetryAfter <= 0 {
		t.Fatalf("second rate decision=%#v error=%v", denied, err)
	}
	gateway := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	gateway.TenantID = manager.TenantID
	settledAt := time.Now().UTC()
	for index, userID := range []string{"user-query-a", "user-query-b"} {
		request := admission("request-"+userID, int64(20+index))
		request.UserID = userID
		if _, _, err := service.Admit(t.Context(), gateway, request); err != nil {
			t.Fatal(err)
		}
		if _, _, err := service.Settle(t.Context(), gateway, unavailableUsage(request, settledAt.Add(time.Duration(index)*time.Millisecond))); err != nil {
			t.Fatal(err)
		}
	}
	rangeValue := handlers.TimeRange{From: settledAt.Add(-time.Minute), To: settledAt.Add(time.Minute)}
	own := domain.ManagementPrincipal{
		TenantID: manager.TenantID, SubjectID: "user-query-a", AuthorizationRevision: "query-own-revision",
		Capabilities: map[string]struct{}{domain.CapabilityOwnRead: {}},
	}
	ownOverview, err := handlers.ReadOwnOverview(t.Context(), store, own, rangeValue)
	if err != nil || ownOverview.Balance.AccountCount != 1 || ownOverview.Aggregate.InvocationCount != 1 || ownOverview.Aggregate.ChargedCreditUnits != 20 {
		t.Fatalf("own overview=%#v error=%v", ownOverview, err)
	}
	tenant := domain.ManagementPrincipal{
		TenantID: manager.TenantID, SubjectID: "query-admin", AuthorizationRevision: "query-tenant-revision",
		Capabilities: map[string]struct{}{domain.CapabilityTenantRead: {}},
	}
	tenantOverview, err := handlers.ReadTenantOverview(t.Context(), store, tenant, rangeValue)
	if err != nil || tenantOverview.Balance.AccountCount != 2 || tenantOverview.Aggregate.InvocationCount != 2 || tenantOverview.Aggregate.ChargedCreditUnits != 41 {
		t.Fatalf("tenant overview=%#v error=%v", tenantOverview, err)
	}
	first, err := handlers.ReadTenantInvocations(t.Context(), store, tenant, rangeValue, handlers.Page{Limit: 1})
	if err != nil || len(first.Items) != 1 || first.NextBeforeID == "" {
		t.Fatalf("first page=%#v error=%v", first, err)
	}
	second, err := handlers.ReadTenantInvocations(t.Context(), store, tenant, rangeValue, handlers.Page{
		Limit: 1, BeforeAt: first.NextBeforeAt, BeforeID: first.NextBeforeID,
	})
	if err != nil || len(second.Items) != 1 || second.Items[0].InvocationID == first.Items[0].InvocationID {
		t.Fatalf("second page=%#v error=%v", second, err)
	}
	ledger, err := handlers.ReadTenantLedger(t.Context(), store, tenant, rangeValue, handlers.Page{Limit: 50})
	if err != nil || len(ledger.Items) != 2 {
		t.Fatalf("ledger=%#v error=%v", ledger, err)
	}
}

func runExternalUsageContract(t *testing.T, store *SQLStore, service *sqliteApplication) {
	t.Helper()
	managerA := managementPrincipal(domain.CapabilityPolicyManage)
	policyA, _, err := service.CreatePolicy(t.Context(), managerA, policyCommand("policy-contract", domain.ScopeTenant, "", 100))
	if err != nil {
		t.Fatal(err)
	}
	assertExternalPolicyChange(t, store, managerA, policyA)
	managerB := managerA
	managerB.TenantID = "tenant-b"
	policyB, _, err := service.CreatePolicy(t.Context(), managerB, policyCommand("policy-contract", domain.ScopeTenant, "", 75))
	if err != nil {
		t.Fatal(err)
	}
	assertExternalPolicyChange(t, store, managerB, policyB)
	principalA := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	concurrentRequest := admission("request-contract-concurrent", 10)
	concurrentSnapshot, _, err := service.Admit(t.Context(), principalA, concurrentRequest)
	if err != nil || !concurrentSnapshot.Allowed {
		t.Fatalf("concurrent admission=%#v error=%v", concurrentSnapshot, err)
	}
	evidence := unavailableUsage(concurrentRequest, time.Now().UTC())
	var wait sync.WaitGroup
	errorsChannel := make(chan error, 2)
	replayedChannel := make(chan bool, 2)
	for range 2 {
		wait.Add(1)
		go func() {
			defer wait.Done()
			_, replayed, settleErr := service.Settle(t.Context(), principalA, evidence)
			errorsChannel <- settleErr
			replayedChannel <- replayed
		}()
	}
	wait.Wait()
	close(errorsChannel)
	close(replayedChannel)
	for settleErr := range errorsChannel {
		if settleErr != nil {
			t.Fatalf("concurrent settlement error=%v", settleErr)
		}
	}
	replayedCount := 0
	for replayed := range replayedChannel {
		if replayed {
			replayedCount++
		}
	}
	if replayedCount != 1 {
		t.Fatalf("concurrent replay count=%d", replayedCount)
	}

	requestA := admission("request-contract-shared", 110)
	snapshot, replayed, err := service.Admit(t.Context(), principalA, requestA)
	if err != nil || replayed || !snapshot.Allowed {
		t.Fatalf("admission=%#v replayed=%t error=%v", snapshot, replayed, err)
	}
	settlement, replayed, err := service.Settle(t.Context(), principalA, unavailableUsage(requestA, time.Now().UTC()))
	if err != nil || replayed || settlement.Invocation.Charge.ChargedCreditUnits != 110 {
		t.Fatalf("settlement=%#v replayed=%t error=%v", settlement, replayed, err)
	}
	next, _, err := service.Admit(t.Context(), principalA, admission("request-contract-next", 1))
	if err != nil || next.Allowed || next.Reason != "credit_limit_exceeded" {
		t.Fatalf("next=%#v error=%v", next, err)
	}
	principalB := principalA
	principalB.TenantID = "tenant-b"
	if _, _, err := service.Settle(t.Context(), principalB, unavailableUsage(requestA, time.Now().UTC())); !errors.Is(err, domain.ErrNotFound) {
		t.Fatalf("cross-tenant settlement error=%v", err)
	}
	requestB := requestA
	requestB.MaxOutputTokens = 10
	snapshotB, replayed, err := service.Admit(t.Context(), principalB, requestB)
	if err != nil || replayed || !snapshotB.Allowed {
		t.Fatalf("tenant-b admission=%#v replayed=%t error=%v", snapshotB, replayed, err)
	}
	if _, _, err := service.Settle(t.Context(), principalB, unavailableUsage(requestB, time.Now().UTC())); err != nil {
		t.Fatal(err)
	}

	adjuster := managementPrincipal(domain.CapabilityCreditAdjust)
	command := handlers.AdjustCreditsCommand{
		AdjustmentID: "adjustment-contract", PolicyID: "policy-contract",
		CreditDeltaUnits: 25, Reason: "approved integration capacity",
	}
	first, replayed, err := service.AdjustCredits(t.Context(), adjuster, command)
	if err != nil || replayed {
		t.Fatalf("adjustment=%#v replayed=%t error=%v", first, replayed, err)
	}
	second, replayed, err := service.AdjustCredits(t.Context(), adjuster, command)
	if err != nil || !replayed || first.AdjustmentDigest != second.AdjustmentDigest {
		t.Fatalf("replayed adjustment=%#v replayed=%t error=%v", second, replayed, err)
	}
}

func assertExternalPolicyChange(t *testing.T, store *SQLStore, principal domain.ManagementPrincipal, policy domain.Policy) {
	t.Helper()
	var change domain.PolicyChange
	err := store.withinWrite(t.Context(), func(ctx context.Context, transaction *sqlTransaction) error {
		var loadErr error
		change, loadErr = transaction.PolicyChangeForRevision(ctx, principal.TenantID, policy.PolicyID, policy.Revision)
		return loadErr
	})
	if err != nil || !change.Binds(policy) || change.ActorID != principal.SubjectID ||
		change.AuthorizationRevision != principal.AuthorizationRevision {
		t.Fatalf("policy change=%#v error=%v", change, err)
	}
}

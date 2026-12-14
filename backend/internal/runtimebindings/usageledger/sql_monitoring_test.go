package usageledger

import (
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

func TestSQLMonitoringSourceScopesEveryFactToPrincipalTenant(t *testing.T) {
	store, application := openUsageStore(t)
	now := time.Now().UTC()
	for _, tenantID := range []string{"tenant-a", "tenant-b"} {
		manager := managementPrincipal(domain.CapabilityPolicyManage)
		manager.TenantID = tenantID
		if _, _, err := application.CreatePolicy(
			t.Context(),
			manager,
			policyCommand("policy-monitoring", domain.ScopeTenant, "", 1_000),
		); err != nil {
			t.Fatal(err)
		}
		principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
		principal.TenantID = tenantID
		request := admission("request-"+tenantID, 10)
		if _, _, err := application.Admit(t.Context(), principal, request); err != nil {
			t.Fatal(err)
		}
		if _, _, err := application.Settle(t.Context(), principal, unavailableUsage(request, now)); err != nil {
			t.Fatal(err)
		}
	}
	source, err := NewSQLMonitoringSource(store.database, store.renderer)
	if err != nil {
		t.Fatal(err)
	}
	snapshot, err := source.ReadUsageMonitoring(t.Context(), "tenant-a", now.Add(time.Second))
	if err != nil {
		t.Fatal(err)
	}
	if snapshot.InvocationOutcomes.Total != 1 || snapshot.InvocationOutcomes.Good != 1 ||
		snapshot.InvocationOutcomes.Bad != 0 || snapshot.LedgerWrites != 1 {
		t.Fatalf("tenant-a snapshot contains missing or cross-tenant facts: %#v", snapshot)
	}
	installation, err := source.ReadUsageInstallationMonitoring(t.Context(), now.Add(time.Second))
	if err != nil {
		t.Fatal(err)
	}
	if installation.InvocationOutcomes.Total != 2 || installation.InvocationOutcomes.Good != 2 ||
		installation.InvocationOutcomes.Bad != 0 || installation.LedgerWrites != 2 {
		t.Fatalf("installation snapshot did not aggregate committed facts: %#v", installation)
	}
}

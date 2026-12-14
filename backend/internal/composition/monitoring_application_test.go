package composition

import (
	"context"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	monitoringdomain "github.com/domainry/praxis-llm-usage/internal/domain/usagemonitoring"
	monitoringbindings "github.com/domainry/praxis-llm-usage/internal/runtimebindings/usagemonitoring"
)

type monitoredApplicationStub struct {
	admitErr       error
	settlementErr  error
	observationErr error
}

func (stub monitoredApplicationStub) Admit(
	context.Context,
	domain.ServicePrincipal,
	domain.AdmissionRequest,
) (domain.AdmissionSnapshot, bool, error) {
	return domain.AdmissionSnapshot{}, false, stub.admitErr
}

func (stub monitoredApplicationStub) Settle(
	context.Context,
	domain.ServicePrincipal,
	domain.InvocationEvidence,
) (domain.Settlement, bool, error) {
	return domain.Settlement{}, false, stub.settlementErr
}

func (stub monitoredApplicationStub) ObserveExternalAgent(
	context.Context,
	domain.ServicePrincipal,
	domain.ExternalAgentUsageObservation,
) (domain.ExternalAgentUsageRecord, bool, error) {
	return domain.ExternalAgentUsageRecord{}, false, stub.observationErr
}

func TestMonitoringApplicationRecordsOnlyClosedOutcomes(t *testing.T) {
	recorder := monitoringbindings.NewRecorder()
	application := observeUsageApplication(monitoredApplicationStub{
		settlementErr:  domain.ErrIdempotencyConflict,
		observationErr: domain.ErrConflict,
	}, recorder)
	principal := domain.ServicePrincipal{TenantID: "tenant-sensitive"}
	_, _, _ = application.Admit(t.Context(), principal, domain.AdmissionRequest{ProviderModel: "sensitive-model"})
	_, _, _ = application.Settle(t.Context(), principal, domain.InvocationEvidence{ProviderReference: "sensitive-reference"})
	_, _, _ = application.ObserveExternalAgent(
		t.Context(),
		principal,
		domain.ExternalAgentUsageObservation{ProviderModel: "sensitive-agent-model"},
	)
	snapshot := recorder.Snapshot(principal.TenantID, time.Now().UTC().Add(time.Second))
	if snapshot.Admit != (monitoringdomain.OutcomeFacts{Total: 1, Good: 1}) ||
		snapshot.Settlement != (monitoringdomain.OutcomeFacts{Total: 1, Bad: 1}) ||
		snapshot.Idempotency != (monitoringdomain.OutcomeFacts{Total: 3, Good: 2, Bad: 1}) {
		t.Fatalf("snapshot=%+v", snapshot)
	}
}

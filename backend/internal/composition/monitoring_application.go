package composition

import (
	"context"
	"errors"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	monitoringdomain "github.com/domainry/praxis-llm-usage/internal/domain/usagemonitoring"
	httpusage "github.com/domainry/praxis-llm-usage/internal/httpapi/usage"
	monitoringbindings "github.com/domainry/praxis-llm-usage/internal/runtimebindings/usagemonitoring"
)

type monitoredUsageServiceApplication struct {
	delegate httpusage.ServiceApplication
	recorder *monitoringbindings.Recorder
	clock    systemClock
}

func observeUsageApplication(delegate httpusage.ServiceApplication, recorder *monitoringbindings.Recorder) httpusage.ServiceApplication {
	return &monitoredUsageServiceApplication{delegate: delegate, recorder: recorder, clock: systemClock{}}
}

func (application *monitoredUsageServiceApplication) Admit(
	ctx context.Context,
	principal domain.ServicePrincipal,
	request domain.AdmissionRequest,
) (domain.AdmissionSnapshot, bool, error) {
	snapshot, replayed, err := application.delegate.Admit(ctx, principal, request)
	now := application.clock.Now()
	application.recorder.Record(monitoringdomain.EventAdmitOperation, principal.TenantID, err == nil, now)
	application.recordIdempotency(principal.TenantID, err, now)
	return snapshot, replayed, err
}

func (application *monitoredUsageServiceApplication) Settle(
	ctx context.Context,
	principal domain.ServicePrincipal,
	evidence domain.InvocationEvidence,
) (domain.Settlement, bool, error) {
	settlement, replayed, err := application.delegate.Settle(ctx, principal, evidence)
	now := application.clock.Now()
	application.recorder.Record(monitoringdomain.EventSettlementOperation, principal.TenantID, err == nil, now)
	application.recordIdempotency(principal.TenantID, err, now)
	return settlement, replayed, err
}

func (application *monitoredUsageServiceApplication) ObserveExternalAgent(
	ctx context.Context,
	principal domain.ServicePrincipal,
	observation domain.ExternalAgentUsageObservation,
) (domain.ExternalAgentUsageRecord, bool, error) {
	record, replayed, err := application.delegate.ObserveExternalAgent(ctx, principal, observation)
	application.recordIdempotency(principal.TenantID, err, application.clock.Now())
	return record, replayed, err
}

func (application *monitoredUsageServiceApplication) recordIdempotency(tenantID string, err error, observedAt time.Time) {
	application.recorder.Record(
		monitoringdomain.EventIdempotencyCheck,
		tenantID,
		!errors.Is(err, domain.ErrIdempotencyConflict),
		observedAt,
	)
}

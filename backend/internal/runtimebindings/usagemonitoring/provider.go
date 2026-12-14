package usagemonitoring

import (
	"context"
	"errors"
	"strings"
	"time"

	"github.com/domainry/domainry-monitoring-sdk/contract"
	"github.com/domainry/domainry-monitoring-sdk/modulehost"
	monitoringdomain "github.com/domainry/praxis-llm-usage/internal/domain/usagemonitoring"
)

const (
	ownerKey      = "usage"
	windowSeconds = int64(monitoringdomain.ObservationWindow / time.Second)
)

var descriptor = contract.SealOwnerDescriptor(contract.OwnerDescriptor{
	Owner: ownerKey, Module: "praxis_llm_usage", Service: "praxis_llm_usage", Topology: "saas", FreshnessSeconds: 30,
	CapacityKeys:   []string{"usage.database_connections"},
	QueueKeys:      []string{},
	DependencyKeys: []string{"usage.database"},
	SLOKeys: []string{
		"usage.admit", "usage.idempotency", "usage.invocation_outcome", "usage.ledger_write", "usage.settlement",
	},
})

type SnapshotSource interface {
	ReadUsageMonitoring(context.Context, string, time.Time) (monitoringdomain.DurableSnapshot, error)
}

type InstallationSnapshotSource interface {
	ReadUsageInstallationMonitoring(context.Context, time.Time) (monitoringdomain.DurableSnapshot, error)
}

type MonitoringSource interface {
	SnapshotSource
	InstallationSnapshotSource
}

type readDurableFacts func(context.Context, time.Time) (monitoringdomain.DurableSnapshot, error)
type readRuntimeFacts func(time.Time) monitoringdomain.RuntimeSnapshot

type Provider struct {
	readDurable readDurableFacts
	readRuntime readRuntimeFacts
	now         func() time.Time
}

func NewTenantProvider(source SnapshotSource, recorder *Recorder, tenantID string) (*Provider, error) {
	tenantID = strings.TrimSpace(tenantID)
	if source == nil || recorder == nil || tenantID == "" {
		return nil, errors.New("Usage monitoring provider configuration is invalid")
	}
	return newProvider(
		func(ctx context.Context, observedAt time.Time) (monitoringdomain.DurableSnapshot, error) {
			return source.ReadUsageMonitoring(ctx, tenantID, observedAt)
		},
		func(observedAt time.Time) monitoringdomain.RuntimeSnapshot {
			return recorder.Snapshot(tenantID, observedAt)
		},
	)
}

func NewInstallationProvider(source InstallationSnapshotSource, recorder *Recorder) (*Provider, error) {
	if source == nil || recorder == nil {
		return nil, errors.New("Usage monitoring provider configuration is invalid")
	}
	return newProvider(source.ReadUsageInstallationMonitoring, recorder.InstallationSnapshot)
}

type ProviderFactory struct {
	source   MonitoringSource
	recorder *Recorder
}

func NewProviderFactory(source MonitoringSource, recorder *Recorder) (*ProviderFactory, error) {
	if source == nil || recorder == nil {
		return nil, errors.New("Usage monitoring provider factory configuration is invalid")
	}
	return &ProviderFactory{source: source, recorder: recorder}, nil
}

func (factory *ProviderFactory) TenantProvider(tenantID string) (modulehost.Provider, error) {
	if factory == nil {
		return nil, errors.New("Usage monitoring provider factory is unavailable")
	}
	return NewTenantProvider(factory.source, factory.recorder, tenantID)
}

func (factory *ProviderFactory) InstallationProvider() (modulehost.Provider, error) {
	if factory == nil {
		return nil, errors.New("Usage monitoring provider factory is unavailable")
	}
	return NewInstallationProvider(factory.source, factory.recorder)
}

func newProvider(readDurable readDurableFacts, readRuntime readRuntimeFacts) (*Provider, error) {
	if readDurable == nil || readRuntime == nil {
		return nil, errors.New("Usage monitoring provider configuration is invalid")
	}
	return &Provider{readDurable: readDurable, readRuntime: readRuntime, now: func() time.Time { return time.Now().UTC() }}, nil
}

func (*Provider) Descriptor() contract.OwnerDescriptor {
	return descriptor
}

func (provider *Provider) Observe(ctx context.Context) (contract.OwnerObservation, error) {
	if provider == nil || provider.readDurable == nil || provider.readRuntime == nil || provider.now == nil {
		return contract.OwnerObservation{}, errors.New("Usage monitoring provider is unavailable")
	}
	now := provider.now().UTC()
	runtimeFacts := provider.readRuntime(now)
	if !runtimeFacts.Valid() {
		return contract.OwnerObservation{}, errors.New("Usage runtime monitoring snapshot is unavailable")
	}
	durableFacts, sourceErr := provider.readDurable(ctx, now)
	if ctx.Err() != nil {
		return contract.OwnerObservation{}, errors.New("Usage monitoring request was canceled")
	}
	if sourceErr == nil && !durableFacts.Valid() {
		sourceErr = errors.New("Usage durable monitoring snapshot is unavailable")
	}
	observation := contract.OwnerObservation{
		Descriptor: descriptor,
		ObservedAt: now,
		Capacities: []contract.CapacityObservation{databaseCapacity()},
		Queues:     []contract.QueueObservation{},
		Dependencies: []contract.DependencyObservation{
			databaseDependency(sourceErr == nil, now),
		},
		SLOInputs: []contract.SLOInput{
			slo("usage.admit", runtimeFacts.Admit, "usage_operation_outcomes", now),
			slo("usage.idempotency", runtimeFacts.Idempotency, "usage_idempotency_outcomes", now),
			durableSLO("usage.invocation_outcome", durableFacts.InvocationOutcomes, "usage_database", now, sourceErr),
			ledgerSLO(durableFacts.LedgerWrites, now, sourceErr),
			slo("usage.settlement", runtimeFacts.Settlement, "usage_operation_outcomes", now),
		},
		Controls: []contract.ControlDescriptor{},
	}
	observation.Status = ownerStatus(observation)
	observation = observation.Normalize()
	if err := observation.Validate(); err != nil {
		return contract.OwnerObservation{}, err
	}
	return observation, nil
}

func databaseCapacity() contract.CapacityObservation {
	return contract.CapacityObservation{
		Key: "usage.database_connections", Owner: ownerKey, ResourceKind: "database_connections",
		Meta: contract.NotConfiguredMeta("usage_database_scope", "connections"), State: contract.CapacityStateUnknown,
		ThresholdProfile: "platform_scope_required",
	}
}

func databaseDependency(available bool, observedAt time.Time) contract.DependencyObservation {
	value := contract.DependencyObservation{
		Key: "usage.database", Owner: ownerKey, Kind: "usage_database", Required: true,
		Meta: contract.AvailableMeta(observedAt, "usage_database_probe", "availability", 0),
	}
	if available {
		value.State = contract.DependencyAvailable
		value.ErrorRatio = contract.Number(0)
		return value
	}
	value.State = contract.DependencyUnavailable
	value.ErrorRatio = contract.Number(1)
	return value
}

func durableSLO(key string, facts monitoringdomain.OutcomeFacts, source string, observedAt time.Time, sourceErr error) contract.SLOInput {
	if sourceErr != nil {
		return contract.SLOInput{Key: key, Owner: ownerKey, Meta: contract.UnknownMeta(source, "events", "database_unavailable")}
	}
	return slo(key, facts, source, observedAt)
}

func ledgerSLO(writes int64, observedAt time.Time, sourceErr error) contract.SLOInput {
	if sourceErr != nil {
		return contract.SLOInput{
			Key: "usage.ledger_write", Owner: ownerKey,
			Meta: contract.UnknownMeta("usage_database", "entries", "database_unavailable"),
		}
	}
	return contract.SLOInput{
		Key: "usage.ledger_write", Owner: ownerKey,
		Meta:      contract.AvailableMeta(observedAt, "usage_database", "entries", windowSeconds),
		Objective: contract.Number(.99), Total: contract.Number(float64(writes)),
		Good: contract.Number(float64(writes)), Bad: contract.Number(0),
	}
}

func slo(key string, facts monitoringdomain.OutcomeFacts, source string, observedAt time.Time) contract.SLOInput {
	return contract.SLOInput{
		Key: key, Owner: ownerKey, Meta: contract.AvailableMeta(observedAt, source, "events", windowSeconds),
		Objective: contract.Number(.99), Total: contract.Number(float64(facts.Total)),
		Good: contract.Number(float64(facts.Good)), Bad: contract.Number(float64(facts.Bad)),
	}
}

func ownerStatus(observation contract.OwnerObservation) contract.OwnerStatus {
	for _, dependency := range observation.Dependencies {
		if dependency.Required && dependency.State == contract.DependencyUnavailable {
			return contract.OwnerStatusUnavailable
		}
	}
	for _, input := range observation.SLOInputs {
		if input.Bad != nil && *input.Bad > 0 {
			return contract.OwnerStatusDegraded
		}
	}
	return contract.OwnerStatusHealthy
}

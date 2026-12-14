package usagemonitoring

import (
	"context"
	"encoding/json"
	"errors"
	"strings"
	"testing"
	"time"

	monitoringdomain "github.com/domainry/praxis-llm-usage/internal/domain/usagemonitoring"
)

type snapshotSourceStub struct {
	snapshot monitoringdomain.DurableSnapshot
	err      error
	tenantID string
	install  bool
}

func (source *snapshotSourceStub) ReadUsageInstallationMonitoring(
	_ context.Context,
	_ time.Time,
) (monitoringdomain.DurableSnapshot, error) {
	source.install = true
	return source.snapshot, source.err
}

func (source *snapshotSourceStub) ReadUsageMonitoring(
	_ context.Context,
	tenantID string,
	_ time.Time,
) (monitoringdomain.DurableSnapshot, error) {
	source.tenantID = tenantID
	return source.snapshot, source.err
}

func TestProviderScopesFactsAndPublishesNoSensitiveIdentifiers(t *testing.T) {
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-sensitive", true, now)
	recorder.Record(monitoringdomain.EventSettlementOperation, "tenant-sensitive", false, now)
	recorder.Record(monitoringdomain.EventIdempotencyCheck, "tenant-sensitive", false, now)
	recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-other", false, now)
	source := &snapshotSourceStub{snapshot: monitoringdomain.DurableSnapshot{
		ObservedAt: now, InvocationOutcomes: monitoringdomain.OutcomeFacts{Total: 2, Good: 1, Bad: 1}, LedgerWrites: 1,
	}}
	provider, err := NewTenantProvider(source, recorder, "tenant-sensitive")
	if err != nil {
		t.Fatal(err)
	}
	provider.now = func() time.Time { return now }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	if source.tenantID != "tenant-sensitive" || observation.Status != "degraded" ||
		len(observation.Capacities) != 1 || observation.Capacities[0].Meta.Availability != "not_configured" ||
		observation.Dependencies[0].State != "available" {
		t.Fatalf("observation=%+v tenant=%q", observation, source.tenantID)
	}
	content, err := json.Marshal(observation)
	if err != nil {
		t.Fatal(err)
	}
	lower := strings.ToLower(string(content))
	for _, forbidden := range []string{
		"tenant-sensitive", "tenant-other", "user_id", "request_id", "provider_model", "pricing", "token", "evidence",
		"authorization_revision",
	} {
		if strings.Contains(lower, forbidden) {
			t.Fatalf("snapshot leaked %q: %s", forbidden, content)
		}
	}
}

func TestProviderKeepsDurableFactsUnknownWhenDatabaseIsUnavailable(t *testing.T) {
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	source := &snapshotSourceStub{err: errors.New("raw database DSN and credential")}
	provider, err := NewTenantProvider(source, NewRecorder(), "tenant-a")
	if err != nil {
		t.Fatal(err)
	}
	provider.now = func() time.Time { return now }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	if observation.Status != "unavailable" || observation.Dependencies[0].State != "unavailable" {
		t.Fatalf("observation=%+v", observation)
	}
	content, err := json.Marshal(observation)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(content), "raw database") || strings.Contains(string(content), "credential") {
		t.Fatalf("database error leaked: %s", content)
	}
}

func TestInstallationProviderAggregatesWithoutSensitiveIdentifiers(t *testing.T) {
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-a", true, now)
	recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-b", false, now)
	source := &snapshotSourceStub{snapshot: monitoringdomain.DurableSnapshot{
		ObservedAt: now, InvocationOutcomes: monitoringdomain.OutcomeFacts{Total: 2, Good: 1, Bad: 1}, LedgerWrites: 2,
	}}
	provider, err := NewInstallationProvider(source, recorder)
	if err != nil {
		t.Fatal(err)
	}
	provider.now = func() time.Time { return now }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	content, err := json.Marshal(observation)
	if err != nil {
		t.Fatal(err)
	}
	if !source.install || !strings.Contains(string(content), `"total":2`) {
		t.Fatalf("installation facts were not aggregated: install=%t content=%s", source.install, content)
	}
	for _, forbidden := range []string{"tenant-a", "tenant-b", "user_id", "request_id", "provider", "model", "pricing", "token", "authorization_revision"} {
		if strings.Contains(strings.ToLower(string(content)), forbidden) {
			t.Fatalf("installation observation leaked %q: %s", forbidden, content)
		}
	}
}

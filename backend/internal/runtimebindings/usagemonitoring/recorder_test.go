package usagemonitoring

import (
	"fmt"
	"testing"
	"time"

	monitoringdomain "github.com/domainry/praxis-llm-usage/internal/domain/usagemonitoring"
)

func TestRecorderIsTenantScopedAndBounded(t *testing.T) {
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	recorder.Record(monitoringdomain.EventIdempotencyCheck, "tenant-b", false, now)
	for index := 0; index < monitoringdomain.MaximumEventsPerTenant+1; index++ {
		recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-a", true, now)
	}
	if snapshot := recorder.Snapshot("tenant-a", now); snapshot.Admit.Total != monitoringdomain.MaximumEventsPerTenant {
		t.Fatalf("tenant-a snapshot=%+v", snapshot)
	}
	if snapshot := recorder.Snapshot("tenant-b", now); snapshot.Idempotency.Bad != 1 {
		t.Fatalf("tenant-b snapshot=%+v", snapshot)
	}
}

func TestInstallationSnapshotAggregatesTenantBuckets(t *testing.T) {
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-a", true, now)
	recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-b", false, now)
	recorder.Record(monitoringdomain.EventSettlementOperation, "tenant-b", true, now)
	snapshot := recorder.InstallationSnapshot(now)
	if snapshot.Admit.Total != 2 || snapshot.Admit.Good != 1 || snapshot.Admit.Bad != 1 || snapshot.Settlement.Good != 1 {
		t.Fatalf("snapshot=%+v", snapshot)
	}
	if tenant := recorder.Snapshot("tenant-a", now); tenant.Admit.Total != 1 || tenant.Admit.Bad != 0 {
		t.Fatalf("tenant snapshot=%+v", tenant)
	}
}

func TestTenantBucketLimitEvictsOnlyOldestTenant(t *testing.T) {
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	for index := 0; index < monitoringdomain.MaximumTenantBuckets; index++ {
		recorder.Record(monitoringdomain.EventAdmitOperation, fmt.Sprintf("tenant-%03d", index), true, now.Add(time.Duration(index)*time.Millisecond))
	}
	recorder.Record(monitoringdomain.EventAdmitOperation, "new-tenant", false, now.Add(time.Minute))
	if snapshot := recorder.Snapshot("tenant-000", now.Add(time.Minute)); snapshot.Admit.Total != 0 {
		t.Fatalf("oldest tenant was not evicted: %+v", snapshot)
	}
	if snapshot := recorder.Snapshot("new-tenant", now.Add(time.Minute)); snapshot.Admit.Bad != 1 {
		t.Fatalf("new tenant was not retained: %+v", snapshot)
	}
}

func TestRecorderExcludesExpiredAndFutureEvents(t *testing.T) {
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	recorder.Record(monitoringdomain.EventSettlementOperation, "tenant-a", false, now.Add(-monitoringdomain.ObservationWindow-time.Millisecond))
	recorder.Record(monitoringdomain.EventSettlementOperation, "tenant-a", false, now.Add(time.Millisecond))
	if snapshot := recorder.Snapshot("tenant-a", now); snapshot.Settlement.Total != 0 {
		t.Fatalf("snapshot=%+v", snapshot)
	}
}

package usagemonitoring

import (
	"crypto/sha256"
	"strings"
	"sync"
	"time"

	monitoringdomain "github.com/domainry/praxis-llm-usage/internal/domain/usagemonitoring"
)

type event struct {
	kind       monitoringdomain.EventKind
	occurredAt time.Time
	successful bool
}

type Recorder struct {
	mu      sync.Mutex
	buckets map[[32]byte]*tenantBucket
}

type tenantBucket struct {
	lastSeen time.Time
	events   []event
}

func NewRecorder() *Recorder {
	return &Recorder{buckets: make(map[[32]byte]*tenantBucket, monitoringdomain.MaximumTenantBuckets)}
}

func (recorder *Recorder) Record(kind monitoringdomain.EventKind, tenantID string, successful bool, occurredAt time.Time) {
	tenantID = strings.TrimSpace(tenantID)
	if recorder == nil || !kind.Valid() || tenantID == "" || occurredAt.IsZero() {
		return
	}
	tenantHash := tenantDigest(tenantID)
	value := event{kind: kind, occurredAt: occurredAt.UTC(), successful: successful}
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	bucket := recorder.buckets[tenantHash]
	if bucket == nil {
		recorder.pruneExpiredBuckets(occurredAt.UTC().Add(-monitoringdomain.ObservationWindow))
		if len(recorder.buckets) >= monitoringdomain.MaximumTenantBuckets {
			recorder.evictOldestTenant()
		}
		bucket = &tenantBucket{events: make([]event, 0, monitoringdomain.MaximumEventsPerTenant)}
		recorder.buckets[tenantHash] = bucket
	}
	if bucket.lastSeen.IsZero() || value.occurredAt.After(bucket.lastSeen) {
		bucket.lastSeen = value.occurredAt
	}
	if len(bucket.events) == monitoringdomain.MaximumEventsPerTenant {
		copy(bucket.events, bucket.events[1:])
		bucket.events[len(bucket.events)-1] = value
		return
	}
	bucket.events = append(bucket.events, value)
}

func (recorder *Recorder) Snapshot(tenantID string, observedAt time.Time) monitoringdomain.RuntimeSnapshot {
	tenantID = strings.TrimSpace(tenantID)
	observedAt = observedAt.UTC()
	var snapshot monitoringdomain.RuntimeSnapshot
	if recorder == nil || tenantID == "" || observedAt.IsZero() {
		return snapshot
	}
	tenantHash := tenantDigest(tenantID)
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	bucket := recorder.buckets[tenantHash]
	if bucket == nil {
		return snapshot
	}
	recorder.pruneAndCollect(bucket, observedAt, &snapshot)
	if len(bucket.events) == 0 {
		delete(recorder.buckets, tenantHash)
	}
	return snapshot
}

func (recorder *Recorder) InstallationSnapshot(observedAt time.Time) monitoringdomain.RuntimeSnapshot {
	observedAt = observedAt.UTC()
	var snapshot monitoringdomain.RuntimeSnapshot
	if recorder == nil || observedAt.IsZero() {
		return snapshot
	}
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	for tenantHash, bucket := range recorder.buckets {
		recorder.pruneAndCollect(bucket, observedAt, &snapshot)
		if len(bucket.events) == 0 {
			delete(recorder.buckets, tenantHash)
		}
	}
	return snapshot
}

func (recorder *Recorder) pruneAndCollect(bucket *tenantBucket, observedAt time.Time, snapshot *monitoringdomain.RuntimeSnapshot) {
	cutoff := observedAt.Add(-monitoringdomain.ObservationWindow)
	retained := bucket.events[:0]
	for _, value := range bucket.events {
		if value.occurredAt.Before(cutoff) {
			continue
		}
		retained = append(retained, value)
		if value.occurredAt.After(observedAt) {
			continue
		}
		facts := outcome(snapshot, value.kind)
		facts.Total++
		if value.successful {
			facts.Good++
		} else {
			facts.Bad++
		}
	}
	bucket.events = retained
}

func outcome(snapshot *monitoringdomain.RuntimeSnapshot, kind monitoringdomain.EventKind) *monitoringdomain.OutcomeFacts {
	switch kind {
	case monitoringdomain.EventAdmitOperation:
		return &snapshot.Admit
	case monitoringdomain.EventSettlementOperation:
		return &snapshot.Settlement
	default:
		return &snapshot.Idempotency
	}
}

func (recorder *Recorder) pruneExpiredBuckets(cutoff time.Time) {
	for tenantHash, bucket := range recorder.buckets {
		retained := bucket.events[:0]
		for _, value := range bucket.events {
			if !value.occurredAt.Before(cutoff) {
				retained = append(retained, value)
			}
		}
		if len(retained) == 0 {
			delete(recorder.buckets, tenantHash)
		} else {
			bucket.events = retained
		}
	}
}

func (recorder *Recorder) evictOldestTenant() {
	var oldestHash [32]byte
	var oldestTime time.Time
	found := false
	for tenantHash, bucket := range recorder.buckets {
		if !found || bucket.lastSeen.Before(oldestTime) {
			oldestHash, oldestTime, found = tenantHash, bucket.lastSeen, true
		}
	}
	if found {
		delete(recorder.buckets, oldestHash)
	}
}

func tenantDigest(tenantID string) [32]byte {
	return sha256.Sum256([]byte("praxis-usage-monitoring-tenant-v1\x00" + tenantID))
}

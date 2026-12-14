package usagemonitoring

import (
	"time"
)

const (
	ObservationWindow      = 5 * time.Minute
	MaximumEventsPerTenant = 2048
	MaximumTenantBuckets   = 256
)

type OutcomeFacts struct {
	Total int64
	Good  int64
	Bad   int64
}

func (facts OutcomeFacts) hasNonNegativeCounts() bool {
	return facts.Total >= 0 && facts.Good >= 0 && facts.Bad >= 0
}

func (facts OutcomeFacts) countsBalance() bool {
	return facts.Total == facts.Good+facts.Bad
}

func (facts OutcomeFacts) Valid() bool {
	return facts.hasNonNegativeCounts() && facts.countsBalance()
}

type DurableSnapshot struct {
	ObservedAt         time.Time
	InvocationOutcomes OutcomeFacts
	LedgerWrites       int64
}

func (snapshot DurableSnapshot) Valid() bool {
	return !snapshot.ObservedAt.IsZero() && snapshot.InvocationOutcomes.Valid() && snapshot.LedgerWrites >= 0
}

type EventKind uint8

const (
	EventAdmitOperation EventKind = iota + 1
	EventSettlementOperation
	EventIdempotencyCheck
)

func (kind EventKind) Valid() bool {
	return kind >= EventAdmitOperation && kind <= EventIdempotencyCheck
}

type RuntimeSnapshot struct {
	Admit       OutcomeFacts
	Settlement  OutcomeFacts
	Idempotency OutcomeFacts
}

func (snapshot RuntimeSnapshot) Valid() bool {
	return snapshot.Admit.Valid() && snapshot.Settlement.Valid() && snapshot.Idempotency.Valid()
}

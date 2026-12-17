package usageledger

import (
	"math"
	"time"
)

type DataScopeKind string

const (
	DataScopeOwn    DataScopeKind = "own"
	DataScopeTenant DataScopeKind = "tenant"
)

type DataScope struct {
	Kind     DataScopeKind
	TenantID string
	UserID   string
}

func (scope DataScope) Validate() error {
	if !ValidIdentity(scope.TenantID) {
		return ErrForbidden
	}
	switch scope.Kind {
	case DataScopeOwn:
		if !ValidIdentity(scope.UserID) {
			return ErrForbidden
		}
	case DataScopeTenant:
		if scope.UserID != "" {
			return ErrForbidden
		}
	default:
		return ErrForbidden
	}
	return nil
}

type TimeRange struct {
	From time.Time
	To   time.Time
}

func (value TimeRange) Normalize() TimeRange {
	value.From = value.From.UTC()
	value.To = value.To.UTC()
	return value
}

func (value TimeRange) Validate() error {
	value = value.Normalize()
	if value.From.IsZero() || !value.To.After(value.From) || value.To.Sub(value.From) > 366*24*time.Hour {
		return ErrInvalid
	}
	return nil
}

func (value TimeRange) IsValid() bool {
	return value.Validate() == nil
}

type Page struct {
	Limit    int
	BeforeAt time.Time
	BeforeID string
}

func (value Page) Normalize() Page {
	value.BeforeAt = value.BeforeAt.UTC()
	return value
}

func (value Page) hasValidLimit() bool {
	return value.Limit >= 1 && value.Limit <= 200
}

func (value Page) hasValidCursor() bool {
	return value.BeforeAt.IsZero() == (value.BeforeID == "") && (value.BeforeID == "" || ValidIdentity(value.BeforeID))
}

func (value Page) Validate() error {
	value = value.Normalize()
	if !value.hasValidLimit() || !value.hasValidCursor() {
		return ErrInvalid
	}
	return nil
}

func (value Page) IsValid() bool {
	return value.Validate() == nil
}

type BalanceAggregate struct {
	AccountCount         int64
	BaseCreditUnits      int64
	AdjustedCreditUnits  int64
	AvailableCreditUnits int64
	ConsumedCreditUnits  int64
	RemainingCreditUnits int64
}

type UsageAggregate struct {
	InvocationCount    int64
	InputTokens        int64
	OutputTokens       int64
	CacheReadTokens    int64
	CacheWriteTokens   int64
	ChargedCreditUnits int64
	ProviderCostMicros int64
}

type ReportPoint struct {
	Key              string
	Tokens, USD, CNY int64
}
type Analysis struct{ Days, Models, Members, Departments, Providers []ReportPoint }
type UsageOverview struct {
	Analysis  *Analysis
	Range     TimeRange
	Balance   BalanceAggregate
	Aggregate UsageAggregate
}

type InvocationItem struct {
	InvocationID       string
	RequestID          string
	UserID             string
	OrganizationID     string
	Currency           string
	RouteKey           string
	Protocol           string
	Provider           string
	ProviderModel      string
	Outcome            string
	ReachedProvider    bool
	UsageSource        string
	UsageTrusted       bool
	Tokens             TokenUsage
	ChargedCreditUnits int64
	ProviderCostMicros int64
	OccurredAt         time.Time
	RecordedAt         time.Time
}

type InvocationList struct {
	Items        []InvocationItem
	NextBeforeAt time.Time
	NextBeforeID string
}

type LedgerItem struct {
	EntryID             string
	AccountID           string
	ReferenceID         string
	EntryType           string
	CreditDeltaUnits    int64
	ConsumedAfterUnits  int64
	RemainingAfterUnits int64
	CreatedAt           time.Time
}

type LedgerList struct {
	Items        []LedgerItem
	NextBeforeAt time.Time
	NextBeforeID string
}

type PolicyPage struct {
	Limit   int
	AfterID string
}

func (value PolicyPage) hasValidLimit() bool {
	return value.Limit >= 1 && value.Limit <= 200
}

func (value PolicyPage) hasValidCursor() bool {
	return value.AfterID == "" || ValidIdentity(value.AfterID)
}

func (value PolicyPage) Validate() error {
	if !value.hasValidLimit() || !value.hasValidCursor() {
		return ErrInvalid
	}
	return nil
}

func (value PolicyPage) IsValid() bool {
	return value.Validate() == nil
}

type PolicyList struct {
	Items       []Policy
	NextAfterID string
}

type CreatePolicyCommand struct {
	AlertThresholds string
	PolicyID        string
	ScopeType       ScopeType
	SubjectID       string
	Period          string
	BaseCreditUnits int64
}

type UpdatePolicyCommand struct {
	AlertThresholds  string
	PolicyID         string
	ExpectedRevision int64
	BaseCreditUnits  int64
	Status           string
}

func (command UpdatePolicyCommand) hasValidRevision() bool {
	return command.ExpectedRevision >= 1 && command.ExpectedRevision < math.MaxInt64
}

func (command UpdatePolicyCommand) hasSupportedStatus() bool {
	return command.Status == "active" || command.Status == "disabled"
}

func (command UpdatePolicyCommand) IsValid() bool {
	return ValidIdentity(command.PolicyID) && command.BaseCreditUnits >= 1 && ValidThresholds(command.AlertThresholds) &&
		command.hasValidRevision() && command.hasSupportedStatus()
}

type AdjustCreditsCommand struct {
	AdjustmentID     string
	PolicyID         string
	CreditDeltaUnits int64
	Reason           string
}

func (command AdjustCreditsCommand) hasValidIdentifiers() bool {
	return ValidIdentity(command.AdjustmentID) && ValidIdentity(command.PolicyID)
}

func (command AdjustCreditsCommand) IsValid() bool {
	return command.hasValidIdentifiers() && command.CreditDeltaUnits != 0 && ValidReason(command.Reason)
}

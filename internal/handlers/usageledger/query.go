package usageledger

import (
	"context"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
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
	if !domain.ValidIdentity(scope.TenantID) {
		return domain.ErrForbidden
	}
	switch scope.Kind {
	case DataScopeOwn:
		if !domain.ValidIdentity(scope.UserID) {
			return domain.ErrForbidden
		}
	case DataScopeTenant:
		if scope.UserID != "" {
			return domain.ErrForbidden
		}
	default:
		return domain.ErrForbidden
	}
	return nil
}

type TimeRange struct {
	From time.Time
	To   time.Time
}

func (value TimeRange) normalize() TimeRange {
	value.From = value.From.UTC()
	value.To = value.To.UTC()
	return value
}

func (value TimeRange) Validate() error {
	value = value.normalize()
	if value.From.IsZero() || !value.To.After(value.From) || value.To.Sub(value.From) > 366*24*time.Hour {
		return domain.ErrInvalid
	}
	return nil
}

type Page struct {
	Limit    int
	BeforeAt time.Time
	BeforeID string
}

func (value Page) normalize() Page {
	value.BeforeAt = value.BeforeAt.UTC()
	return value
}

func (value Page) Validate() error {
	value = value.normalize()
	if value.Limit < 1 || value.Limit > 200 || value.BeforeAt.IsZero() != (value.BeforeID == "") ||
		value.BeforeID != "" && !domain.ValidIdentity(value.BeforeID) {
		return domain.ErrInvalid
	}
	return nil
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

type UsageOverview struct {
	Range     TimeRange
	Balance   BalanceAggregate
	Aggregate UsageAggregate
}

type InvocationItem struct {
	InvocationID       string
	RequestID          string
	UserID             string
	RouteKey           string
	Protocol           string
	Provider           string
	ProviderModel      string
	Outcome            string
	ReachedProvider    bool
	UsageSource        string
	UsageTrusted       bool
	Tokens             domain.TokenUsage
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

func (value PolicyPage) Validate() error {
	if value.Limit < 1 || value.Limit > 200 || value.AfterID != "" && !domain.ValidIdentity(value.AfterID) {
		return domain.ErrInvalid
	}
	return nil
}

type PolicyList struct {
	Items       []domain.Policy
	NextAfterID string
}

type OverviewCapabilities interface {
	UsageOverview(context.Context, DataScope, TimeRange) (UsageOverview, error)
}

type InvocationQueryCapabilities interface {
	UsageInvocations(context.Context, DataScope, TimeRange, Page) (InvocationList, error)
}

type LedgerQueryCapabilities interface {
	UsageLedger(context.Context, DataScope, TimeRange, Page) (LedgerList, error)
}

type PolicyQueryCapabilities interface {
	UsagePolicies(context.Context, string, PolicyPage) (PolicyList, error)
}

func ReadTenantPolicies(ctx context.Context, capabilities PolicyQueryCapabilities, principal domain.ManagementPrincipal, page PolicyPage) (PolicyList, error) {
	if ctx == nil || capabilities == nil || principal.Validate(domain.CapabilityPolicyManage) != nil || page.Validate() != nil {
		return PolicyList{}, domain.ErrForbidden
	}
	return capabilities.UsagePolicies(ctx, principal.TenantID, page)
}

func ReadOwnOverview(ctx context.Context, capabilities OverviewCapabilities, principal domain.ManagementPrincipal, value TimeRange) (UsageOverview, error) {
	scope, err := ownDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || value.Validate() != nil {
		return UsageOverview{}, domain.ErrForbidden
	}
	return capabilities.UsageOverview(ctx, scope, value.normalize())
}

func ReadTenantOverview(ctx context.Context, capabilities OverviewCapabilities, principal domain.ManagementPrincipal, value TimeRange) (UsageOverview, error) {
	scope, err := tenantDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || value.Validate() != nil {
		return UsageOverview{}, domain.ErrForbidden
	}
	return capabilities.UsageOverview(ctx, scope, value.normalize())
}

func ReadOwnInvocations(ctx context.Context, capabilities InvocationQueryCapabilities, principal domain.ManagementPrincipal, value TimeRange, page Page) (InvocationList, error) {
	scope, err := ownDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || value.Validate() != nil || page.Validate() != nil {
		return InvocationList{}, domain.ErrForbidden
	}
	return capabilities.UsageInvocations(ctx, scope, value.normalize(), page.normalize())
}

func ReadTenantInvocations(ctx context.Context, capabilities InvocationQueryCapabilities, principal domain.ManagementPrincipal, value TimeRange, page Page) (InvocationList, error) {
	scope, err := tenantDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || value.Validate() != nil || page.Validate() != nil {
		return InvocationList{}, domain.ErrForbidden
	}
	return capabilities.UsageInvocations(ctx, scope, value.normalize(), page.normalize())
}

func ReadOwnLedger(ctx context.Context, capabilities LedgerQueryCapabilities, principal domain.ManagementPrincipal, value TimeRange, page Page) (LedgerList, error) {
	scope, err := ownDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || value.Validate() != nil || page.Validate() != nil {
		return LedgerList{}, domain.ErrForbidden
	}
	return capabilities.UsageLedger(ctx, scope, value.normalize(), page.normalize())
}

func ReadTenantLedger(ctx context.Context, capabilities LedgerQueryCapabilities, principal domain.ManagementPrincipal, value TimeRange, page Page) (LedgerList, error) {
	scope, err := tenantDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || value.Validate() != nil || page.Validate() != nil {
		return LedgerList{}, domain.ErrForbidden
	}
	return capabilities.UsageLedger(ctx, scope, value.normalize(), page.normalize())
}

func ownDataScope(principal domain.ManagementPrincipal) (DataScope, error) {
	if principal.Validate(domain.CapabilityOwnRead) != nil {
		return DataScope{}, domain.ErrForbidden
	}
	scope := DataScope{Kind: DataScopeOwn, TenantID: principal.TenantID, UserID: principal.SubjectID}
	return scope, scope.Validate()
}

func tenantDataScope(principal domain.ManagementPrincipal) (DataScope, error) {
	if principal.Validate(domain.CapabilityTenantRead) != nil {
		return DataScope{}, domain.ErrForbidden
	}
	scope := DataScope{Kind: DataScopeTenant, TenantID: principal.TenantID}
	return scope, scope.Validate()
}

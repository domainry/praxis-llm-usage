package usageledger

import (
	"context"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

type DataScopeKind = domain.DataScopeKind
type DataScope = domain.DataScope

const (
	DataScopeOwn    = domain.DataScopeOwn
	DataScopeTenant = domain.DataScopeTenant
)

func validateDataScope(scope DataScope) error {
	return scope.Validate()
}

type TimeRange = domain.TimeRange

func normalizeTimeRange(value TimeRange) TimeRange {
	return value.Normalize()
}

func validateTimeRange(value TimeRange) error {
	return value.Validate()
}

type Page = domain.Page

func normalizePage(value Page) Page {
	return value.Normalize()
}

func validatePage(value Page) error {
	return value.Validate()
}

type BalanceAggregate = domain.BalanceAggregate
type UsageAggregate = domain.UsageAggregate
type UsageOverview = domain.UsageOverview
type InvocationItem = domain.InvocationItem
type InvocationList = domain.InvocationList
type LedgerItem = domain.LedgerItem
type LedgerList = domain.LedgerList
type PolicyPage = domain.PolicyPage

func validatePolicyPage(value PolicyPage) error {
	return value.Validate()
}

type PolicyList = domain.PolicyList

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
	if ctx == nil || capabilities == nil || !principal.IsAuthorized(domain.CapabilityPolicyManage) || !page.IsValid() {
		return PolicyList{}, domain.ErrForbidden
	}
	return capabilities.UsagePolicies(ctx, principal.TenantID, page)
}

func ReadOwnOverview(ctx context.Context, capabilities OverviewCapabilities, principal domain.ManagementPrincipal, value TimeRange) (UsageOverview, error) {
	scope, err := ownDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || !value.IsValid() {
		return UsageOverview{}, domain.ErrForbidden
	}
	return capabilities.UsageOverview(ctx, scope, normalizeTimeRange(value))
}

func ReadTenantOverview(ctx context.Context, capabilities OverviewCapabilities, principal domain.ManagementPrincipal, value TimeRange) (UsageOverview, error) {
	scope, err := tenantDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || !value.IsValid() {
		return UsageOverview{}, domain.ErrForbidden
	}
	return capabilities.UsageOverview(ctx, scope, normalizeTimeRange(value))
}

func ReadOwnInvocations(ctx context.Context, capabilities InvocationQueryCapabilities, principal domain.ManagementPrincipal, value TimeRange, page Page) (InvocationList, error) {
	scope, err := ownDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || !value.IsValid() || !page.IsValid() {
		return InvocationList{}, domain.ErrForbidden
	}
	return capabilities.UsageInvocations(ctx, scope, normalizeTimeRange(value), normalizePage(page))
}

func ReadTenantInvocations(ctx context.Context, capabilities InvocationQueryCapabilities, principal domain.ManagementPrincipal, value TimeRange, page Page) (InvocationList, error) {
	scope, err := tenantDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || !value.IsValid() || !page.IsValid() {
		return InvocationList{}, domain.ErrForbidden
	}
	return capabilities.UsageInvocations(ctx, scope, normalizeTimeRange(value), normalizePage(page))
}

func ReadOwnLedger(ctx context.Context, capabilities LedgerQueryCapabilities, principal domain.ManagementPrincipal, value TimeRange, page Page) (LedgerList, error) {
	scope, err := ownDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || !value.IsValid() || !page.IsValid() {
		return LedgerList{}, domain.ErrForbidden
	}
	return capabilities.UsageLedger(ctx, scope, normalizeTimeRange(value), normalizePage(page))
}

func ReadTenantLedger(ctx context.Context, capabilities LedgerQueryCapabilities, principal domain.ManagementPrincipal, value TimeRange, page Page) (LedgerList, error) {
	scope, err := tenantDataScope(principal)
	if err != nil || ctx == nil || capabilities == nil || !value.IsValid() || !page.IsValid() {
		return LedgerList{}, domain.ErrForbidden
	}
	return capabilities.UsageLedger(ctx, scope, normalizeTimeRange(value), normalizePage(page))
}

func ownDataScope(principal domain.ManagementPrincipal) (DataScope, error) {
	if principal.Validate(domain.CapabilityOwnRead) != nil {
		return DataScope{}, domain.ErrForbidden
	}
	scope := DataScope{Kind: DataScopeOwn, TenantID: principal.TenantID, UserID: principal.SubjectID}
	return scope, validateDataScope(scope)
}

func tenantDataScope(principal domain.ManagementPrincipal) (DataScope, error) {
	if principal.Validate(domain.CapabilityTenantRead) != nil {
		return DataScope{}, domain.ErrForbidden
	}
	scope := DataScope{Kind: DataScopeTenant, TenantID: principal.TenantID}
	return scope, validateDataScope(scope)
}

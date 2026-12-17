package usageledger

import (
	"context"
	"fmt"
	"math"
	"strconv"
	"strings"
	"time"

	"github.com/domainry/domainry-orm/query"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
)

func (store *SQLStore) UsagePolicies(ctx context.Context, tenantID string, page handlers.PolicyPage) (handlers.PolicyList, error) {
	if ctx == nil || !domain.ValidIdentity(tenantID) || page.Validate() != nil {
		return handlers.PolicyList{}, domain.ErrForbidden
	}
	predicates := []query.Predicate{query.Equal("tenant_id", tenantID)}
	if page.AfterID != "" {
		predicates = append(predicates, query.GreaterThan("policy_id", page.AfterID))
	}
	statement, arguments, err := query.NewSelectBuilder(store.renderer, policyTable).
		Columns("policy_id", "tenant_id", "scope_type", "subject_id", "period", "alert_thresholds", "base_credit_units", "status", "revision").
		Where(query.And(predicates...)).
		OrderBy(query.Ascending("policy_id")).
		Limit(page.Limit + 1).
		Build()
	if err != nil {
		return handlers.PolicyList{}, err
	}
	rows, err := store.database.QueryContext(ctx, statement, arguments...)
	if err != nil {
		return handlers.PolicyList{}, err
	}
	defer rows.Close()
	result := handlers.PolicyList{Items: make([]domain.Policy, 0, page.Limit)}
	for rows.Next() {
		var policy domain.Policy
		var scopeType string
		if err := rows.Scan(&policy.PolicyID, &policy.TenantID, &scopeType, &policy.SubjectID, &policy.Period, &policy.AlertThresholds, &policy.BaseCreditUnits, &policy.Status, &policy.Revision); err != nil {
			return handlers.PolicyList{}, err
		}
		policy.ScopeType = domain.ScopeType(scopeType)
		if policy.Validate() != nil || policy.TenantID != tenantID {
			return handlers.PolicyList{}, domain.ErrConflict
		}
		result.Items = append(result.Items, policy)
	}
	if err := rows.Err(); err != nil {
		return handlers.PolicyList{}, err
	}
	if len(result.Items) > page.Limit {
		result.Items = result.Items[:page.Limit]
		result.NextAfterID = result.Items[len(result.Items)-1].PolicyID
	}
	return result, nil
}

func (store *SQLStore) UsageOverview(ctx context.Context, scope handlers.DataScope, value handlers.TimeRange) (handlers.UsageOverview, error) {
	if ctx == nil || scope.Validate() != nil || value.Validate() != nil {
		return handlers.UsageOverview{}, domain.ErrForbidden
	}
	balance, err := store.balanceAggregate(ctx, scope, value)
	if err != nil {
		return handlers.UsageOverview{}, err
	}
	if scope.Kind == handlers.DataScopeTenant {
		result, err := store.tenantReport(ctx, scope, value)
		result.Balance = balance
		return result, err
	}
	aggregate, err := store.usageAggregate(ctx, scope, value)
	if err != nil {
		return handlers.UsageOverview{}, err
	}
	return handlers.UsageOverview{Range: value, Balance: balance, Aggregate: aggregate}, nil
}

func (store *SQLStore) balanceAggregate(ctx context.Context, scope handlers.DataScope, value handlers.TimeRange) (handlers.BalanceAggregate, error) {
	predicates := []query.Predicate{
		query.EqualValue(query.QualifiedColumn("a", "tenant_id"), scope.TenantID),
		query.LessThanValue(query.QualifiedColumn("a", "period_start_ms"), value.To.UnixMilli()),
		query.GreaterThanExpression(query.QualifiedColumn("a", "period_end_ms"), value.From.UnixMilli()),
	}
	if scope.Kind == handlers.DataScopeOwn {
		predicates = append(predicates,
			query.EqualValue(query.QualifiedColumn("a", "scope_type"), string(domain.ScopeUser)),
			query.EqualValue(query.QualifiedColumn("a", "subject_id"), scope.UserID),
		)
	}
	statement, arguments, err := query.NewSelectBuilder(store.renderer, accountTable).Alias("a").Projections(
		query.ProjectAs(query.CountAll(), "account_count"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("a", "base_credit_units")), query.Value(0)), "base_credit_units"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("a", "adjusted_credit_units")), query.Value(0)), "adjusted_credit_units"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("a", "consumed_credit_units")), query.Value(0)), "consumed_credit_units"),
	).Where(query.And(predicates...)).Build()
	if err != nil {
		return handlers.BalanceAggregate{}, err
	}
	var accountCount, base, adjusted, consumed exactInt64
	if err := store.database.QueryRowContext(ctx, statement, arguments...).Scan(
		&accountCount, &base, &adjusted, &consumed,
	); err != nil {
		return handlers.BalanceAggregate{}, err
	}
	result := handlers.BalanceAggregate{
		AccountCount: int64(accountCount), BaseCreditUnits: int64(base),
		AdjustedCreditUnits: int64(adjusted), ConsumedCreditUnits: int64(consumed),
	}
	if result.AccountCount < 0 || result.BaseCreditUnits < 0 || result.ConsumedCreditUnits < 0 {
		return handlers.BalanceAggregate{}, domain.ErrConflict
	}
	available, ok := addInt64(result.BaseCreditUnits, result.AdjustedCreditUnits)
	if !ok || available < 0 {
		return handlers.BalanceAggregate{}, domain.ErrConflict
	}
	remaining, ok := subtractInt64(available, result.ConsumedCreditUnits)
	if !ok {
		return handlers.BalanceAggregate{}, domain.ErrConflict
	}
	result.AvailableCreditUnits = available
	result.RemainingCreditUnits = remaining
	return result, nil
}

func (store *SQLStore) usageAggregate(ctx context.Context, scope handlers.DataScope, value handlers.TimeRange) (handlers.UsageAggregate, error) {
	predicates := invocationPredicates(scope, value)
	statement, arguments, err := query.NewSelectBuilder(store.renderer, invocationTable).Alias("i").Projections(
		query.ProjectAs(query.CountAll(), "invocation_count"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("i", "input_tokens")), query.Value(0)), "input_tokens"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("i", "output_tokens")), query.Value(0)), "output_tokens"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("i", "cache_read_tokens")), query.Value(0)), "cache_read_tokens"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("i", "cache_write_tokens")), query.Value(0)), "cache_write_tokens"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("i", "charged_credit_units")), query.Value(0)), "charged_credit_units"),
		query.ProjectAs(query.Coalesce(query.Sum(query.QualifiedColumn("i", "provider_cost_micros")), query.Value(0)), "provider_cost_micros"),
	).Where(query.And(predicates...)).Build()
	if err != nil {
		return handlers.UsageAggregate{}, err
	}
	var count, input, output, cacheRead, cacheWrite, credits, providerCost exactInt64
	err = store.database.QueryRowContext(ctx, statement, arguments...).Scan(
		&count, &input, &output, &cacheRead, &cacheWrite, &credits, &providerCost,
	)
	if err != nil {
		return handlers.UsageAggregate{}, err
	}
	aggregate := handlers.UsageAggregate{
		InvocationCount: int64(count), InputTokens: int64(input), OutputTokens: int64(output),
		CacheReadTokens: int64(cacheRead), CacheWriteTokens: int64(cacheWrite),
		ChargedCreditUnits: int64(credits), ProviderCostMicros: int64(providerCost),
	}
	return aggregate, nil
}

func (store *SQLStore) UsageInvocations(ctx context.Context, scope handlers.DataScope, value handlers.TimeRange, page handlers.Page) (handlers.InvocationList, error) {
	if ctx == nil || scope.Validate() != nil || value.Validate() != nil || page.Validate() != nil {
		return handlers.InvocationList{}, domain.ErrForbidden
	}
	predicates := invocationPredicates(scope, value)
	if !page.BeforeAt.IsZero() {
		predicates = append(predicates, query.Or(
			query.LessThanValue(query.QualifiedColumn("i", "recorded_at_ms"), page.BeforeAt.UnixMilli()),
			query.And(
				query.EqualValue(query.QualifiedColumn("i", "recorded_at_ms"), page.BeforeAt.UnixMilli()),
				query.LessThanValue(query.QualifiedColumn("i", "invocation_id"), page.BeforeID),
			),
		))
	}
	statement, arguments, err := query.NewSelectBuilder(store.renderer, invocationTable).Alias("i").Projections(
		query.Project(query.QualifiedColumn("i", "invocation_id")),
		query.Project(query.QualifiedColumn("i", "request_id")),
		query.Project(query.QualifiedColumn("i", "user_id")),
		query.Project(query.QualifiedColumn("i", "route_key")),
		query.Project(query.QualifiedColumn("i", "protocol")),
		query.Project(query.QualifiedColumn("i", "provider")),
		query.Project(query.QualifiedColumn("i", "provider_model")),
		query.Project(query.QualifiedColumn("i", "outcome")),
		query.Project(query.QualifiedColumn("i", "reached_provider")),
		query.Project(query.QualifiedColumn("i", "usage_source")),
		query.Project(query.QualifiedColumn("i", "usage_trusted")),
		query.Project(query.QualifiedColumn("i", "input_tokens")),
		query.Project(query.QualifiedColumn("i", "output_tokens")),
		query.Project(query.QualifiedColumn("i", "cache_read_tokens")),
		query.Project(query.QualifiedColumn("i", "cache_write_tokens")),
		query.Project(query.QualifiedColumn("i", "charged_credit_units")),
		query.Project(query.QualifiedColumn("i", "provider_cost_micros")),
		query.Project(query.QualifiedColumn("i", "organization_id")), query.Project(query.QualifiedColumn("i", "currency")),
		query.Project(query.QualifiedColumn("i", "occurred_at_ms")),
		query.Project(query.QualifiedColumn("i", "recorded_at_ms")),
	).Where(query.And(predicates...)).OrderBy(
		query.DescendingExpression(query.QualifiedColumn("i", "recorded_at_ms")),
		query.DescendingExpression(query.QualifiedColumn("i", "invocation_id")),
	).Limit(page.Limit + 1).Build()
	if err != nil {
		return handlers.InvocationList{}, err
	}
	rows, err := store.database.QueryContext(ctx, statement, arguments...)
	if err != nil {
		return handlers.InvocationList{}, err
	}
	defer rows.Close()
	items := []handlers.InvocationItem{}
	for rows.Next() {
		var item handlers.InvocationItem
		var occurredAt, recordedAt int64
		if err := rows.Scan(
			&item.InvocationID, &item.RequestID, &item.UserID, &item.RouteKey, &item.Protocol,
			&item.Provider, &item.ProviderModel, &item.Outcome, &item.ReachedProvider,
			&item.UsageSource, &item.UsageTrusted, &item.Tokens.Input, &item.Tokens.Output,
			&item.Tokens.CacheRead, &item.Tokens.CacheWrite, &item.ChargedCreditUnits,
			&item.ProviderCostMicros, &item.OrganizationID, &item.Currency, &occurredAt, &recordedAt,
		); err != nil {
			return handlers.InvocationList{}, err
		}
		item.OccurredAt = time.UnixMilli(occurredAt).UTC()
		item.RecordedAt = time.UnixMilli(recordedAt).UTC()
		if !domain.ValidIdentity(item.InvocationID) || !domain.ValidIdentity(item.RequestID) ||
			!domain.ValidIdentity(item.UserID) || item.Tokens.Validate() != nil ||
			scope.Kind == handlers.DataScopeOwn && item.UserID != scope.UserID {
			return handlers.InvocationList{}, domain.ErrConflict
		}
		items = append(items, item)
	}
	if err := rows.Err(); err != nil {
		return handlers.InvocationList{}, err
	}
	result := handlers.InvocationList{Items: items}
	if len(result.Items) > page.Limit {
		result.Items = result.Items[:page.Limit]
		last := result.Items[len(result.Items)-1]
		result.NextBeforeAt, result.NextBeforeID = last.RecordedAt, last.InvocationID
	}
	return result, nil
}

func (store *SQLStore) UsageLedger(ctx context.Context, scope handlers.DataScope, value handlers.TimeRange, page handlers.Page) (handlers.LedgerList, error) {
	if ctx == nil || scope.Validate() != nil || value.Validate() != nil || page.Validate() != nil {
		return handlers.LedgerList{}, domain.ErrForbidden
	}
	predicates := []query.Predicate{
		query.EqualValue(query.QualifiedColumn("l", "tenant_id"), scope.TenantID),
		query.GreaterThanOrEqualValue(query.QualifiedColumn("l", "created_at_ms"), value.From.UnixMilli()),
		query.LessThanValue(query.QualifiedColumn("l", "created_at_ms"), value.To.UnixMilli()),
	}
	if scope.Kind == handlers.DataScopeOwn {
		predicates = append(predicates,
			query.EqualValue(query.QualifiedColumn("a", "scope_type"), string(domain.ScopeUser)),
			query.EqualValue(query.QualifiedColumn("a", "subject_id"), scope.UserID),
		)
	}
	if !page.BeforeAt.IsZero() {
		predicates = append(predicates, query.Or(
			query.LessThanValue(query.QualifiedColumn("l", "created_at_ms"), page.BeforeAt.UnixMilli()),
			query.And(
				query.EqualValue(query.QualifiedColumn("l", "created_at_ms"), page.BeforeAt.UnixMilli()),
				query.LessThanValue(query.QualifiedColumn("l", "entry_id"), page.BeforeID),
			),
		))
	}
	statement, arguments, err := query.NewSelectBuilder(store.renderer, ledgerTable).Alias("l").Projections(
		query.Project(query.QualifiedColumn("l", "entry_id")),
		query.Project(query.QualifiedColumn("l", "account_id")),
		query.Project(query.QualifiedColumn("l", "reference_id")),
		query.Project(query.QualifiedColumn("l", "entry_type")),
		query.Project(query.QualifiedColumn("l", "credit_delta_units")),
		query.Project(query.QualifiedColumn("l", "consumed_after_units")),
		query.Project(query.QualifiedColumn("l", "remaining_after_units")),
		query.Project(query.QualifiedColumn("l", "created_at_ms")),
	).Join(query.InnerJoin(accountTable, "a", query.And(
		query.EqualExpressions(query.QualifiedColumn("l", "tenant_id"), query.QualifiedColumn("a", "tenant_id")),
		query.EqualExpressions(query.QualifiedColumn("l", "account_id"), query.QualifiedColumn("a", "account_id")),
	))).Where(query.And(predicates...)).OrderBy(
		query.DescendingExpression(query.QualifiedColumn("l", "created_at_ms")),
		query.DescendingExpression(query.QualifiedColumn("l", "entry_id")),
	).Limit(page.Limit + 1).Build()
	if err != nil {
		return handlers.LedgerList{}, err
	}
	rows, err := store.database.QueryContext(ctx, statement, arguments...)
	if err != nil {
		return handlers.LedgerList{}, err
	}
	defer rows.Close()
	items := []handlers.LedgerItem{}
	for rows.Next() {
		var item handlers.LedgerItem
		var createdAt int64
		if err := rows.Scan(
			&item.EntryID, &item.AccountID, &item.ReferenceID, &item.EntryType,
			&item.CreditDeltaUnits, &item.ConsumedAfterUnits, &item.RemainingAfterUnits, &createdAt,
		); err != nil {
			return handlers.LedgerList{}, err
		}
		item.CreatedAt = time.UnixMilli(createdAt).UTC()
		if !domain.ValidIdentity(item.EntryID) || !domain.ValidIdentity(item.AccountID) ||
			!domain.ValidIdentity(item.ReferenceID) || item.CreatedAt.IsZero() {
			return handlers.LedgerList{}, domain.ErrConflict
		}
		items = append(items, item)
	}
	if err := rows.Err(); err != nil {
		return handlers.LedgerList{}, err
	}
	result := handlers.LedgerList{Items: items}
	if len(result.Items) > page.Limit {
		result.Items = result.Items[:page.Limit]
		last := result.Items[len(result.Items)-1]
		result.NextBeforeAt, result.NextBeforeID = last.CreatedAt, last.EntryID
	}
	return result, nil
}

func invocationPredicates(scope handlers.DataScope, value handlers.TimeRange) []query.Predicate {
	predicates := []query.Predicate{
		query.EqualValue(query.QualifiedColumn("i", "tenant_id"), scope.TenantID),
		query.GreaterThanOrEqualValue(query.QualifiedColumn("i", "recorded_at_ms"), value.From.UnixMilli()),
		query.LessThanValue(query.QualifiedColumn("i", "recorded_at_ms"), value.To.UnixMilli()),
	}
	if scope.Kind == handlers.DataScopeOwn {
		predicates = append(predicates, query.EqualValue(query.QualifiedColumn("i", "user_id"), scope.UserID))
	}
	return predicates
}

func addInt64(left, right int64) (int64, bool) {
	if right > 0 && left > math.MaxInt64-right || right < 0 && left < math.MinInt64-right {
		return 0, false
	}
	return left + right, true
}

func subtractInt64(left, right int64) (int64, bool) {
	if right > 0 && left < math.MinInt64+right || right < 0 && left > math.MaxInt64+right {
		return 0, false
	}
	return left - right, true
}

type exactInt64 int64

func (target *exactInt64) Scan(source any) error {
	if target == nil {
		return fmt.Errorf("usage aggregate target is required")
	}
	var encoded string
	switch value := source.(type) {
	case int64:
		*target = exactInt64(value)
		return nil
	case string:
		encoded = value
	case []byte:
		encoded = string(value)
	default:
		return fmt.Errorf("usage aggregate integer has unsupported database type %T", source)
	}
	encoded = strings.TrimSpace(encoded)
	if whole, fraction, found := strings.Cut(encoded, "."); found {
		if fraction == "" || strings.Trim(fraction, "0") != "" {
			return fmt.Errorf("usage aggregate is not an exact integer")
		}
		encoded = whole
	}
	value, err := strconv.ParseInt(encoded, 10, 64)
	if err != nil {
		return fmt.Errorf("usage aggregate integer is invalid: %w", err)
	}
	*target = exactInt64(value)
	return nil
}

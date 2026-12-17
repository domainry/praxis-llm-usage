package usageledger

import (
	"context"
	"github.com/domainry/domainry-orm/query"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	"sort"
	"time"
)

type buckets map[string]domain.ReportPoint

func (b buckets) ranked() []domain.ReportPoint {
	points := make([]domain.ReportPoint, 0, len(b))
	for _, p := range b {
		points = append(points, p)
	}
	sort.Slice(points, func(i, j int) bool {
		if points[i].Tokens == points[j].Tokens {
			return points[i].Key < points[j].Key
		}
		return points[i].Tokens > points[j].Tokens
	})
	return points[:min(10, len(points))]
}
func (b buckets) add(key string, tokens, cost int64, currency string) error {
	p := b[key]
	p.Key = key
	if !accumulate(&p.Tokens, tokens) {
		return domain.ErrConflict
	}
	switch currency {
	case "USD":
		if !accumulate(&p.USD, cost) {
			return domain.ErrConflict
		}
	case "CNY":
		if !accumulate(&p.CNY, cost) {
			return domain.ErrConflict
		}
	default:
		return domain.ErrConflict
	}
	b[key] = p
	return nil
}
func accumulate(dst *int64, amount int64) bool {
	if amount < 0 {
		return false
	}
	sum, ok := addInt64(*dst, amount)
	if ok {
		*dst = sum
	}
	return ok
}

// A single grouped statement gives all charts and totals the same snapshot.
// The page cursor only applies to the separate invocation list.
func (s *SQLStore) tenantReport(ctx context.Context, scope domain.DataScope, r domain.TimeRange) (domain.UsageOverview, error) {
	out := domain.UsageOverview{Range: r}
	col := func(name string) query.Expression { return query.QualifiedColumn("i", name) }
	dimensions := []query.Expression{col("billing_day"), col("organization_id"), col("user_id"), col("provider_model"), col("currency"), col("provider")}
	stmt, args, err := query.NewSelectBuilder(s.renderer, invocationTable).Alias("i").Projections(
		query.Project(dimensions[0]), query.Project(dimensions[1]), query.Project(dimensions[2]), query.Project(dimensions[3]), query.Project(dimensions[4]), query.Project(dimensions[5]),
		query.ProjectAs(query.CountAll(), "requests"), query.ProjectAs(query.Sum(col("input_tokens")), "inputs"), query.ProjectAs(query.Sum(col("output_tokens")), "outputs"),
		query.ProjectAs(query.Sum(col("cache_read_tokens")), "reads_total"), query.ProjectAs(query.Sum(col("cache_write_tokens")), "writes_total"), query.ProjectAs(query.Sum(col("charged_credit_units")), "credits"), query.ProjectAs(query.Sum(col("provider_cost_micros")), "cost")).
		Where(query.And(invocationPredicates(scope, r)...)).GroupBy(dimensions...).Build()
	if err != nil {
		return out, err
	}
	rows, err := s.database.QueryContext(ctx, stmt, args...)
	if err != nil {
		return out, err
	}
	defer rows.Close()
	days, models, members, departments, providers := buckets{}, buckets{}, buckets{}, buckets{}, buckets{}
	a := &out.Aggregate
	for rows.Next() {
		var day, org, user, model, currency, provider string
		var n, input, output, read, write, credits, cost exactInt64
		if err := rows.Scan(&day, &org, &user, &model, &currency, &provider, &n, &input, &output, &read, &write, &credits, &cost); err != nil {
			return out, err
		}
		tokens, tokenErr := (domain.TokenUsage{Input: int64(input), Output: int64(output), CacheRead: int64(read), CacheWrite: int64(write)}).Total()
		if tokenErr != nil || !accumulate(&a.InvocationCount, int64(n)) || !accumulate(&a.InputTokens, int64(input)) || !accumulate(&a.OutputTokens, int64(output)) || !accumulate(&a.CacheReadTokens, int64(read)) || !accumulate(&a.CacheWriteTokens, int64(write)) || !accumulate(&a.ChargedCreditUnits, int64(credits)) {
			return out, domain.ErrConflict
		}
		for _, group := range []struct {
			b   buckets
			key string
		}{{days, day}, {models, model}, {members, user}, {departments, org}, {providers, provider}} {
			if err := group.b.add(group.key, tokens, int64(cost), currency); err != nil {
				return out, err
			}
		}
	}
	if err := rows.Err(); err != nil {
		return out, err
	}
	report := &domain.Analysis{Members: members.ranked(), Departments: departments.ranked(), Models: models.ranked()}
	for _, point := range providers {
		report.Providers = append(report.Providers, point)
	}
	sort.Slice(report.Providers, func(i, j int) bool { return report.Providers[i].Key < report.Providers[j].Key })
	for date := r.From.UTC().Truncate(24 * time.Hour); date.Before(r.To); date = date.AddDate(0, 0, 1) {
		key := date.Format(time.DateOnly)
		p := days[key]
		p.Key = key
		report.Days = append(report.Days, p)
	}
	out.Analysis = report
	return out, nil
}

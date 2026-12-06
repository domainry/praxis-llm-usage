package service

import (
	"context"
	"fmt"
	"math"
	"sort"
	"strings"
	"time"

	usage "github.com/domainry/domainry-usage/sdk"
)

const maximumLedgerExportRows = 100000

func (s *Service) Analytics(ctx context.Context, tenantID string) (usage.UsageAnalytics, error) {
	tenantID = strings.TrimSpace(tenantID)
	if tenantID == "" {
		return usage.UsageAnalytics{}, ErrInvalid
	}
	now := s.now().UTC()
	periodStart := time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, time.UTC)
	periodEnd := periodStart.AddDate(0, 1, 0)
	totals, err := s.store.AggregateUsage(ctx, tenantID, usage.Scope{}, periodStart, periodEnd, now)
	if err != nil {
		return usage.UsageAnalytics{}, err
	}
	elapsed := now.Sub(periodStart)
	previousStart := periodStart.Add(-elapsed)
	previous, err := s.store.AggregateUsage(ctx, tenantID, usage.Scope{}, previousStart, periodStart, now)
	if err != nil {
		return usage.UsageAnalytics{}, err
	}
	dailyStart := time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, time.UTC).AddDate(0, 0, -29)
	daily, err := s.store.DailyUsage(ctx, tenantID, dailyStart, now.Add(24*time.Hour))
	if err != nil {
		return usage.UsageAnalytics{}, err
	}
	daily = completeDailySeries(daily, dailyStart, now)
	allocations, err := s.store.UsageAllocations(ctx, tenantID, periodStart, periodEnd)
	if err != nil {
		return usage.UsageAnalytics{}, err
	}
	for index := range allocations {
		if totals.CostMicros > 0 {
			allocations[index].ShareBP = allocations[index].CostMicros * 10000 / totals.CostMicros
		}
	}
	budgets, err := s.store.ListBudgets(ctx, tenantID, true)
	if err != nil {
		return usage.UsageAnalytics{}, err
	}
	positions := make([]usage.BudgetPosition, 0, len(budgets))
	for _, budget := range budgets {
		position, err := s.budgetPosition(ctx, tenantID, budget, now)
		if err != nil {
			return usage.UsageAnalytics{}, err
		}
		positions = append(positions, position)
	}
	forecast := forecastCost(totals.CostMicros, totals.ReservedMicros, elapsed, periodEnd.Sub(periodStart))
	comparisonAvailable := previous.EventCount > 0
	changeBP := int64(0)
	if comparisonAvailable && previous.CostMicros > 0 {
		changeBP = (totals.CostMicros - previous.CostMicros) * 10000 / previous.CostMicros
	}
	anomalies := usageAnomalies(daily, positions)
	return usage.UsageAnalytics{
		AsOf: now, PeriodStart: periodStart, PeriodEnd: periodEnd, Totals: totals,
		ForecastCostMicros: forecast, PreviousComparableCostMicros: previous.CostMicros,
		ComparisonAvailable: comparisonAvailable, CostChangeBP: changeBP,
		Daily: daily, Budgets: positions, Allocations: allocations, Anomalies: anomalies,
	}, nil
}

func (s *Service) budgetPosition(ctx context.Context, tenantID string, budget usage.Budget, now time.Time) (usage.BudgetPosition, error) {
	start := startOfBudgetPeriod(now, budget.Period)
	end := start.Add(24 * time.Hour)
	if budget.Period == "monthly" {
		end = start.AddDate(0, 1, 0)
	}
	totals, err := s.store.AggregateUsage(ctx, tenantID, budget.Scope, start, end, now)
	if err != nil {
		return usage.BudgetPosition{}, err
	}
	current := totals.CostMicros + totals.ReservedMicros
	forecast := forecastCost(totals.CostMicros, totals.ReservedMicros, now.Sub(start), end.Sub(start))
	position := usage.BudgetPosition{
		BudgetID: budget.BudgetID, Name: budget.Name, Scope: budget.Scope, Period: budget.Period,
		PeriodStart: start, PeriodEnd: end, UsedMicros: totals.CostMicros, ReservedMicros: totals.ReservedMicros,
		ForecastMicros: forecast, LimitMicros: budget.LimitMicros, AlertThresholdBP: budget.AlertThresholdBP,
		HardLimit: budget.HardLimit, Status: "normal",
	}
	if budget.LimitMicros > 0 {
		position.UtilizationBP = current * 10000 / budget.LimitMicros
		position.ForecastUtilizationBP = forecast * 10000 / budget.LimitMicros
	}
	switch {
	case current >= budget.LimitMicros:
		position.Status = "exceeded"
	case budget.AlertThresholdBP > 0 && position.UtilizationBP >= int64(budget.AlertThresholdBP):
		position.Status = "warning"
	case forecast >= budget.LimitMicros:
		position.Status = "forecast_exceeded"
	}
	if totals.CostMicros > 0 && now.After(start) && current < budget.LimitMicros {
		rate := float64(totals.CostMicros) / now.Sub(start).Seconds()
		if rate > 0 {
			exhaustion := now.Add(time.Duration(float64(budget.LimitMicros-current)/rate) * time.Second)
			if exhaustion.Before(end) {
				position.ProjectedExhaustionAt = &exhaustion
			}
		}
	}
	return position, nil
}

func (s *Service) LedgerExport(ctx context.Context, tenantID string, from, to time.Time) ([]usage.UsageEvent, error) {
	tenantID = strings.TrimSpace(tenantID)
	from, to = from.UTC(), to.UTC()
	if tenantID == "" || from.IsZero() || to.IsZero() || !to.After(from) || to.Sub(from) > 366*24*time.Hour || to.After(s.now().Add(5*time.Minute)) {
		return nil, ErrInvalid
	}
	items, err := s.store.LedgerRange(ctx, tenantID, from, to, maximumLedgerExportRows+1)
	if err != nil {
		return nil, err
	}
	if len(items) > maximumLedgerExportRows {
		return nil, ErrInvalid
	}
	return items, nil
}

func completeDailySeries(items []usage.UsageDailyPoint, start, now time.Time) []usage.UsageDailyPoint {
	byDate := make(map[string]usage.UsageDailyPoint, len(items))
	for _, item := range items {
		byDate[item.Date] = item
	}
	result := make([]usage.UsageDailyPoint, 0, 30)
	for day := start; !day.After(now); day = day.AddDate(0, 0, 1) {
		key := day.Format("2006-01-02")
		item := byDate[key]
		item.Date = key
		result = append(result, item)
	}
	return result
}

func usageAnomalies(daily []usage.UsageDailyPoint, budgets []usage.BudgetPosition) []usage.UsageAnomaly {
	items := []usage.UsageAnomaly{}
	for index, point := range daily {
		start := index - 7
		if start < 0 {
			start = 0
		}
		if index-start < 3 {
			continue
		}
		var baseline int64
		for _, previous := range daily[start:index] {
			baseline += previous.CostMicros
		}
		baseline /= int64(index - start)
		if baseline > 0 && point.CostMicros >= baseline*2 && point.CostMicros-baseline >= 1000 {
			items = append(items, usage.UsageAnomaly{Code: "daily_cost_spike", Severity: "warning", Dimension: "day", Key: point.Date, ObservedMicros: point.CostMicros, BaselineMicros: baseline, Evidence: "daily cost is at least 2x the previous seven-day calendar average"})
		}
	}
	for _, budget := range budgets {
		if budget.Status == "normal" {
			continue
		}
		severity := "warning"
		if budget.Status == "exceeded" && budget.HardLimit {
			severity = "critical"
		}
		items = append(items, usage.UsageAnomaly{Code: "budget_" + budget.Status, Severity: severity, Dimension: "budget", Key: budget.BudgetID, ObservedMicros: budget.UsedMicros + budget.ReservedMicros, BaselineMicros: budget.LimitMicros, Evidence: fmt.Sprintf("budget utilization=%d basis points, forecast=%d micros", budget.UtilizationBP, budget.ForecastMicros)})
	}
	sort.SliceStable(items, func(left, right int) bool {
		return anomalyRank(items[left].Severity) > anomalyRank(items[right].Severity)
	})
	return items
}

func forecastCost(used, reserved int64, elapsed, period time.Duration) int64 {
	minimum := used + reserved
	if used <= 0 || elapsed <= 0 || period <= 0 {
		return minimum
	}
	forecast := int64(math.Round(float64(used) * period.Seconds() / elapsed.Seconds()))
	if forecast < minimum {
		return minimum
	}
	return forecast
}

func startOfBudgetPeriod(now time.Time, period string) time.Time {
	if period == "daily" {
		return time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, time.UTC)
	}
	return time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, time.UTC)
}

func anomalyRank(value string) int {
	switch value {
	case "critical":
		return 3
	case "warning":
		return 2
	default:
		return 1
	}
}

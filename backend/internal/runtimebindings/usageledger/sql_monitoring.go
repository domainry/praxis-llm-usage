package usageledger

import (
	"context"
	"database/sql"
	"errors"
	"strings"
	"time"

	"github.com/domainry/domainry-orm/query"
	monitoringdomain "github.com/domainry/praxis-llm-usage/internal/domain/usagemonitoring"
)

type SQLMonitoringSource struct {
	database *sql.DB
	renderer query.Renderer
}

func NewSQLMonitoringSource(database *sql.DB, renderer query.Renderer) (*SQLMonitoringSource, error) {
	if database == nil || renderer == nil {
		return nil, errors.New("Usage monitoring SQL dependencies are required")
	}
	return &SQLMonitoringSource{database: database, renderer: renderer}, nil
}

func (source *SQLMonitoringSource) ReadUsageMonitoring(
	ctx context.Context,
	tenantID string,
	observedAt time.Time,
) (monitoringdomain.DurableSnapshot, error) {
	tenantID = strings.TrimSpace(tenantID)
	observedAt = observedAt.UTC()
	if tenantID == "" {
		return monitoringdomain.DurableSnapshot{}, errors.New("Usage monitoring request is invalid")
	}
	return source.readUsageMonitoring(ctx, tenantID, observedAt)
}

func (source *SQLMonitoringSource) ReadUsageInstallationMonitoring(
	ctx context.Context,
	observedAt time.Time,
) (monitoringdomain.DurableSnapshot, error) {
	return source.readUsageMonitoring(ctx, "", observedAt.UTC())
}

func (source *SQLMonitoringSource) readUsageMonitoring(
	ctx context.Context,
	tenantID string,
	observedAt time.Time,
) (monitoringdomain.DurableSnapshot, error) {
	if source == nil || source.database == nil || source.renderer == nil || ctx == nil || observedAt.IsZero() {
		return monitoringdomain.DurableSnapshot{}, errors.New("Usage monitoring request is invalid")
	}
	snapshot := monitoringdomain.DurableSnapshot{ObservedAt: observedAt}
	var err error
	if snapshot.InvocationOutcomes, err = source.invocationOutcomes(ctx, tenantID, observedAt); err != nil {
		return monitoringdomain.DurableSnapshot{}, err
	}
	if snapshot.LedgerWrites, err = source.ledgerWrites(ctx, tenantID, observedAt); err != nil {
		return monitoringdomain.DurableSnapshot{}, err
	}
	if !snapshot.Valid() {
		return monitoringdomain.DurableSnapshot{}, errors.New("Usage monitoring snapshot is invalid")
	}
	return snapshot, nil
}

func (source *SQLMonitoringSource) invocationOutcomes(
	ctx context.Context,
	tenantID string,
	observedAt time.Time,
) (monitoringdomain.OutcomeFacts, error) {
	cutoff := observedAt.Add(-monitoringdomain.ObservationWindow).UnixMilli()
	ceiling := observedAt.UnixMilli()
	builder := query.NewSelectBuilder(source.renderer, invocationTable).
		Projections(
			query.ProjectAs(query.CountAll(), "invocation_total"),
			query.ProjectAs(
				query.Coalesce(query.Sum(query.CaseWhen(query.Equal("outcome", "success"), 1).Else(0)), query.Value(0)),
				"invocation_good",
			),
		).
		Where(monitoringWindowPredicate(tenantID, "recorded_at_ms", cutoff, ceiling))
	statement, arguments, err := builder.Build()
	if err != nil {
		return monitoringdomain.OutcomeFacts{}, err
	}
	var facts monitoringdomain.OutcomeFacts
	if err := source.database.QueryRowContext(ctx, statement, arguments...).Scan(&facts.Total, &facts.Good); err != nil {
		return monitoringdomain.OutcomeFacts{}, err
	}
	facts.Bad = facts.Total - facts.Good
	return facts, nil
}

func (source *SQLMonitoringSource) ledgerWrites(ctx context.Context, tenantID string, observedAt time.Time) (int64, error) {
	cutoff := observedAt.Add(-monitoringdomain.ObservationWindow).UnixMilli()
	ceiling := observedAt.UnixMilli()
	builder := query.NewSelectBuilder(source.renderer, ledgerTable).
		Projections(query.ProjectAs(query.CountAll(), "ledger_writes")).
		Where(monitoringWindowPredicate(tenantID, "created_at_ms", cutoff, ceiling))
	statement, arguments, err := builder.Build()
	if err != nil {
		return 0, err
	}
	var writes int64
	if err := source.database.QueryRowContext(ctx, statement, arguments...).Scan(&writes); err != nil {
		return 0, err
	}
	return writes, nil
}

func monitoringWindowPredicate(tenantID, timestampColumn string, cutoff, ceiling int64) query.Predicate {
	predicates := make([]query.Predicate, 0, 3)
	if tenantID != "" {
		predicates = append(predicates, query.Equal("tenant_id", tenantID))
	}
	predicates = append(predicates,
		query.GreaterThanOrEqual(timestampColumn, cutoff),
		query.LessThanOrEqual(timestampColumn, ceiling),
	)
	return query.And(predicates...)
}

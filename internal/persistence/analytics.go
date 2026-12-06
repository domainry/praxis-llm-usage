package persistence

import (
	"context"
	"fmt"
	"time"

	usage "github.com/domainry/domainry-usage/sdk"
)

func (s *Store) AggregateUsage(ctx context.Context, tenantID string, scope usage.Scope, from, to, reservationTime time.Time) (usage.UsageTotals, error) {
	query := `SELECT COUNT(*),COALESCE(SUM(input_tokens),0),COALESCE(SUM(output_tokens),0),COALESCE(SUM(cost_micros),0) FROM usage_ledger WHERE tenant_id=? AND julianday(occurred_at)>=julianday(?) AND julianday(occurred_at)<julianday(?)`
	args := []any{tenantID, formatTime(from), formatTime(to)}
	query, args = appendScope(query, args, scope)
	var result usage.UsageTotals
	if err := s.db.QueryRowContext(ctx, query, args...).Scan(&result.EventCount, &result.InputTokens, &result.OutputTokens, &result.CostMicros); err != nil {
		return usage.UsageTotals{}, err
	}
	reservedQuery := `SELECT COALESCE(SUM(estimated_cost_micros),0) FROM quota_reservations WHERE tenant_id=? AND status='active' AND julianday(expires_at)>julianday(?)`
	reservedArgs := []any{tenantID, formatTime(reservationTime)}
	reservedQuery, reservedArgs = appendScope(reservedQuery, reservedArgs, scope)
	if err := s.db.QueryRowContext(ctx, reservedQuery, reservedArgs...).Scan(&result.ReservedMicros); err != nil {
		return usage.UsageTotals{}, err
	}
	return result, nil
}

func (s *Store) DailyUsage(ctx context.Context, tenantID string, from, to time.Time) ([]usage.UsageDailyPoint, error) {
	rows, err := s.db.QueryContext(ctx, `SELECT substr(occurred_at,1,10),COUNT(*),COALESCE(SUM(input_tokens),0),COALESCE(SUM(output_tokens),0),COALESCE(SUM(cost_micros),0) FROM usage_ledger WHERE tenant_id=? AND julianday(occurred_at)>=julianday(?) AND julianday(occurred_at)<julianday(?) GROUP BY substr(occurred_at,1,10) ORDER BY substr(occurred_at,1,10)`, tenantID, formatTime(from), formatTime(to))
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []usage.UsageDailyPoint{}
	for rows.Next() {
		var item usage.UsageDailyPoint
		if err := rows.Scan(&item.Date, &item.EventCount, &item.InputTokens, &item.OutputTokens, &item.CostMicros); err != nil {
			return nil, err
		}
		items = append(items, item)
	}
	return items, rows.Err()
}

func (s *Store) UsageAllocations(ctx context.Context, tenantID string, from, to time.Time) ([]usage.UsageAllocation, error) {
	dimensions := []struct {
		name   string
		column string
	}{
		{name: "organization", column: "organization_id"},
		{name: "user", column: "user_id"},
		{name: "role", column: "role"},
		{name: "workspace", column: "workspace_id"},
		{name: "model", column: "model_id"},
	}
	items := []usage.UsageAllocation{}
	for _, dimension := range dimensions {
		query := fmt.Sprintf(`SELECT CASE WHEN %s='' THEN 'unassigned' ELSE %s END,COUNT(*),COALESCE(SUM(input_tokens),0),COALESCE(SUM(output_tokens),0),COALESCE(SUM(cost_micros),0) FROM usage_ledger WHERE tenant_id=? AND julianday(occurred_at)>=julianday(?) AND julianday(occurred_at)<julianday(?) GROUP BY %s ORDER BY SUM(cost_micros) DESC LIMIT 20`, dimension.column, dimension.column, dimension.column)
		rows, err := s.db.QueryContext(ctx, query, tenantID, formatTime(from), formatTime(to))
		if err != nil {
			return nil, err
		}
		for rows.Next() {
			item := usage.UsageAllocation{Dimension: dimension.name}
			if err := rows.Scan(&item.Key, &item.EventCount, &item.InputTokens, &item.OutputTokens, &item.CostMicros); err != nil {
				rows.Close()
				return nil, err
			}
			items = append(items, item)
		}
		if err := rows.Close(); err != nil {
			return nil, err
		}
	}
	return items, nil
}

func (s *Store) LedgerRange(ctx context.Context, tenantID string, from, to time.Time, limit int) ([]usage.UsageEvent, error) {
	rows, err := s.db.QueryContext(ctx, `SELECT event_id,tenant_id,organization_id,user_id,role,workspace_id,model_id,session_id,run_id,reservation_id,input_tokens,output_tokens,cost_micros,occurred_at,recorded_at FROM usage_ledger WHERE tenant_id=? AND julianday(occurred_at)>=julianday(?) AND julianday(occurred_at)<julianday(?) ORDER BY occurred_at,event_id LIMIT ?`, tenantID, formatTime(from), formatTime(to), limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []usage.UsageEvent{}
	for rows.Next() {
		var item usage.UsageEvent
		var occurredAt, recordedAt string
		if err := rows.Scan(&item.EventID, &item.TenantID, &item.Scope.OrganizationID, &item.Scope.UserID, &item.Scope.Role, &item.Scope.WorkspaceID, &item.Scope.ModelID, &item.SessionID, &item.RunID, &item.ReservationID, &item.InputTokens, &item.OutputTokens, &item.CostMicros, &occurredAt, &recordedAt); err != nil {
			return nil, err
		}
		item.OccurredAt, _ = time.Parse(time.RFC3339Nano, occurredAt)
		item.RecordedAt, _ = time.Parse(time.RFC3339Nano, recordedAt)
		items = append(items, item)
	}
	return items, rows.Err()
}

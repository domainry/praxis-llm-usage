package usageledger

import (
	"context"
	"database/sql"
	"encoding/json"
	"math"
	"strconv"
	"time"

	"github.com/domainry/domainry-orm/query"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

const alertTable = "usage_quota_alerts"

func (tx *sqlTransaction) enqueueAlerts(ctx context.Context, a domain.Account, at time.Time) error {
	stmt, args, err := query.NewSelectBuilder(tx.renderer, policyTable).Columns("alert_thresholds", "status").Where(query.And(query.Equal("tenant_id", a.TenantID), query.Equal("policy_id", a.PolicyID))).Build()
	if err != nil {
		return err
	}
	var thresholds, status string
	if err = tx.database.QueryRowContext(ctx, stmt, args...).Scan(&thresholds, &status); err != nil {
		return err
	}
	if status != "active" || thresholds == "" {
		return nil
	}
	reached, err := a.ReachedThresholds(thresholds)
	if err != nil {
		return err
	}
	limit, _ := a.AvailableCreditUnits()
	for _, pct := range reached {
		id := domain.Fingerprint("quota.threshold", a.TenantID, a.AccountID, strconv.FormatInt(pct, 10))
		payload, err := json.Marshal(map[string]any{"type": "quota.threshold", "event_id": id, "tenant_id": a.TenantID, "policy_id": a.PolicyID, "account_id": a.AccountID, "period_start": a.PeriodStart.UTC(), "period_end": a.PeriodEnd.UTC(), "threshold_percent": pct, "consumed_credit_units": a.ConsumedCreditUnits, "available_credit_units": limit})
		if err != nil {
			return err
		}
		stmt, args, err := query.NewInsertBuilder(tx.renderer, alertTable).Columns("event_id", "tenant_id", "payload_json", "next_ms", "attempts").Values(id, a.TenantID, string(payload), at.UnixMilli(), int64(0)).OnConflictDoNothing("event_id").Build()
		if err != nil {
			return err
		}
		if _, err = tx.database.ExecContext(ctx, stmt, args...); err != nil {
			return err
		}
	}
	return nil
}

type AlertDelivery func(ctx context.Context, tenant, id string, payload []byte) bool

// Claim one due event at a time. A crashed worker releases its lease after 30s.
// Completed rows remain as deduplication keys for later settlements.
func (s *SQLStore) DispatchAlert(ctx context.Context, now time.Time, send AlertDelivery) (bool, error) {
	stmt, args, err := query.NewSelectBuilder(s.renderer, alertTable).Columns("event_id", "tenant_id", "payload_json", "next_ms", "attempts").Where(query.LessThanOrEqual("next_ms", now.UnixMilli())).OrderBy(query.Ascending("next_ms"), query.Ascending("event_id")).Limit(1).Build()
	if err != nil {
		return false, err
	}
	var id, tenant string
	var payload []byte
	var due, attempts int64
	err = s.database.QueryRowContext(ctx, stmt, args...).Scan(&id, &tenant, &payload, &due, &attempts)
	if err == sql.ErrNoRows {
		return false, nil
	}
	if err != nil {
		return false, err
	}
	move := func(old, next, n, updated int64) (bool, error) {
		stmt, args, err := query.NewUpdateBuilder(s.renderer, alertTable).Set("next_ms", next).Set("attempts", updated).Where(query.And(query.Equal("event_id", id), query.Equal("next_ms", old), query.Equal("attempts", n))).Build()
		if err != nil {
			return false, err
		}
		res, err := s.database.ExecContext(ctx, stmt, args...)
		if err != nil {
			return false, err
		}
		changed, err := res.RowsAffected()
		return changed == 1, err
	}
	lease := now.Add(30 * time.Second).UnixMilli()
	if ok, err := move(due, lease, attempts, attempts+1); err != nil || !ok {
		return false, err
	}
	next := int64(math.MaxInt64)
	if !send(ctx, tenant, id, payload) {
		next = now.Add(time.Minute << min(attempts, 6)).UnixMilli()
	}
	return move(lease, next, attempts+1, attempts+1)
}

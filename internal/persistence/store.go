package persistence

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"time"

	usage "github.com/domainry/domainry-usage/sdk"
	_ "modernc.org/sqlite"
)

var (
	ErrConflict = errors.New("conflict")
	ErrNotFound = errors.New("not found")
)

type Store struct {
	db *sql.DB
}

func Open(path string) (*Store, error) {
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return nil, err
	}
	db, err := sql.Open("sqlite", "file:"+path+"?_pragma=foreign_keys(1)&_pragma=journal_mode(WAL)&_pragma=busy_timeout(5000)")
	if err != nil {
		return nil, err
	}
	db.SetMaxOpenConns(1)
	store := &Store{db: db}
	if err := store.initialize(context.Background()); err != nil {
		db.Close()
		return nil, err
	}
	return store, nil
}

func (s *Store) Close() error { return s.db.Close() }

func (s *Store) Ping(ctx context.Context) error { return s.db.PingContext(ctx) }

func (s *Store) initialize(ctx context.Context) error {
	_, err := s.db.ExecContext(ctx, `
CREATE TABLE IF NOT EXISTS budgets (
  budget_id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  name TEXT NOT NULL,
  status TEXT NOT NULL,
  version INTEGER NOT NULL,
  payload_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (tenant_id, name)
);
CREATE TABLE IF NOT EXISTS quota_reservations (
  reservation_id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  organization_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  role TEXT NOT NULL,
  workspace_id TEXT NOT NULL,
  model_id TEXT NOT NULL,
  session_id TEXT NOT NULL,
  run_id TEXT NOT NULL,
	owner_id TEXT NOT NULL,
  estimated_cost_micros INTEGER NOT NULL,
  status TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  settled_event_id TEXT,
  release_reason TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS usage_ledger (
  event_id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  organization_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  role TEXT NOT NULL,
  workspace_id TEXT NOT NULL,
  model_id TEXT NOT NULL,
  session_id TEXT NOT NULL,
  run_id TEXT NOT NULL,
  reservation_id TEXT NOT NULL UNIQUE REFERENCES quota_reservations(reservation_id),
  input_tokens INTEGER NOT NULL,
  output_tokens INTEGER NOT NULL,
  cost_micros INTEGER NOT NULL,
  occurred_at TEXT NOT NULL,
  recorded_at TEXT NOT NULL
);
CREATE TRIGGER IF NOT EXISTS usage_ledger_no_update BEFORE UPDATE ON usage_ledger BEGIN SELECT RAISE(ABORT, 'usage ledger is immutable'); END;
CREATE TRIGGER IF NOT EXISTS usage_ledger_no_delete BEFORE DELETE ON usage_ledger BEGIN SELECT RAISE(ABORT, 'usage ledger is immutable'); END;
CREATE TABLE IF NOT EXISTS quota_decisions (
  decision_id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  reservation_id TEXT,
  allowed INTEGER NOT NULL,
  reason TEXT NOT NULL,
  constraints_json TEXT NOT NULL,
  caller_id TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS idempotency_receipts (
  operation TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  response_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (operation, idempotency_key)
);
CREATE TABLE IF NOT EXISTS usage_audit_events (
  event_id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  event TEXT NOT NULL,
  caller_id TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_budgets_tenant ON budgets(tenant_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_reservations_tenant ON quota_reservations(tenant_id, status, expires_at);
CREATE INDEX IF NOT EXISTS idx_ledger_tenant_time ON usage_ledger(tenant_id, occurred_at DESC);
`)
	return err
}

func (s *Store) ListBudgets(ctx context.Context, tenantID string, activeOnly bool) ([]usage.Budget, error) {
	query := `SELECT payload_json FROM budgets WHERE tenant_id=?`
	if activeOnly {
		query += ` AND status='active'`
	}
	query += ` ORDER BY name`
	rows, err := s.db.QueryContext(ctx, query, tenantID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []usage.Budget{}
	for rows.Next() {
		var payload string
		if err := rows.Scan(&payload); err != nil {
			return nil, err
		}
		var item usage.Budget
		if err := json.Unmarshal([]byte(payload), &item); err != nil {
			return nil, err
		}
		items = append(items, item)
	}
	return items, rows.Err()
}

func (s *Store) Budget(ctx context.Context, tenantID, budgetID string) (usage.Budget, error) {
	var payload string
	err := s.db.QueryRowContext(ctx, `SELECT payload_json FROM budgets WHERE tenant_id=? AND budget_id=?`, tenantID, budgetID).Scan(&payload)
	if errors.Is(err, sql.ErrNoRows) {
		return usage.Budget{}, ErrNotFound
	}
	if err != nil {
		return usage.Budget{}, err
	}
	var item usage.Budget
	if err := json.Unmarshal([]byte(payload), &item); err != nil {
		return usage.Budget{}, err
	}
	return item, nil
}

func (s *Store) SaveBudget(ctx context.Context, item usage.Budget, expected int64, operation, key, fingerprint, callerID, eventID, event string) (usage.Budget, bool, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return usage.Budget{}, false, err
	}
	defer tx.Rollback()
	if replay, found, err := receipt[usage.Budget](ctx, tx, operation, key, fingerprint); err != nil || found {
		return replay, found, err
	}
	payload, err := json.Marshal(item)
	if err != nil {
		return usage.Budget{}, false, err
	}
	if expected == 0 {
		_, err = tx.ExecContext(ctx, `INSERT INTO budgets(budget_id,tenant_id,name,status,version,payload_json,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?)`, item.BudgetID, item.TenantID, item.Name, item.Status, item.Version, string(payload), formatTime(item.CreatedAt), formatTime(item.UpdatedAt))
	} else {
		var result sql.Result
		result, err = tx.ExecContext(ctx, `UPDATE budgets SET name=?,status=?,version=?,payload_json=?,updated_at=? WHERE tenant_id=? AND budget_id=? AND version=?`, item.Name, item.Status, item.Version, string(payload), formatTime(item.UpdatedAt), item.TenantID, item.BudgetID, expected)
		if err == nil {
			changed, _ := result.RowsAffected()
			if changed != 1 {
				return usage.Budget{}, false, ErrConflict
			}
		}
	}
	if err != nil {
		return usage.Budget{}, false, classifyConflict(err)
	}
	if err := insertAudit(ctx, tx, eventID, item.TenantID, "budget", item.BudgetID, event, callerID); err != nil {
		return usage.Budget{}, false, err
	}
	if err := saveReceipt(ctx, tx, operation, key, fingerprint, item); err != nil {
		return usage.Budget{}, false, err
	}
	return item, false, tx.Commit()
}

func (s *Store) Reserve(ctx context.Context, request usage.ReserveRequest, decisionID, reservationID string, expiresAt time.Time, operation, key, fingerprint, callerID string, now time.Time) (usage.QuotaDecision, bool, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return usage.QuotaDecision{}, false, err
	}
	defer tx.Rollback()
	if replay, found, err := receipt[usage.QuotaDecision](ctx, tx, operation, key, fingerprint); err != nil || found {
		return replay, found, err
	}
	budgets, err := activeBudgets(ctx, tx, request.TenantID)
	if err != nil {
		return usage.QuotaDecision{}, false, err
	}
	constraints := make([]usage.BudgetConstraint, 0, len(budgets))
	hardExceeded := false
	alerted := false
	for _, budget := range budgets {
		if !scopeMatches(budget.Scope, request.Scope) {
			continue
		}
		periodStart := startOfPeriod(now, budget.Period)
		used, err := sumLedger(ctx, tx, request.TenantID, budget.Scope, periodStart)
		if err != nil {
			return usage.QuotaDecision{}, false, err
		}
		reserved, err := sumReservations(ctx, tx, request.TenantID, budget.Scope, now)
		if err != nil {
			return usage.QuotaDecision{}, false, err
		}
		projected := used + reserved + request.EstimatedCostMicros
		exceeded := projected > budget.LimitMicros
		threshold := budget.LimitMicros * int64(budget.AlertThresholdBP) / 10000
		constraintAlerted := budget.AlertThresholdBP > 0 && projected >= threshold
		constraints = append(constraints, usage.BudgetConstraint{
			BudgetID: budget.BudgetID, Name: budget.Name, Period: budget.Period, UsedMicros: used,
			ReservedMicros: reserved, ProjectedMicros: projected, LimitMicros: budget.LimitMicros,
			HardLimit: budget.HardLimit, Exceeded: exceeded, Alerted: constraintAlerted,
		})
		hardExceeded = hardExceeded || (exceeded && budget.HardLimit)
		alerted = alerted || constraintAlerted
	}
	decision := usage.QuotaDecision{DecisionID: decisionID, Allowed: !hardExceeded, Reason: "allowed", Constraints: constraints, CreatedAt: now}
	if hardExceeded {
		decision.Reason = "hard_limit_exceeded"
	} else {
		decision.ReservationID = reservationID
		decision.ExpiresAt = &expiresAt
		if len(constraints) == 0 {
			decision.Reason = "no_budget"
		} else if alerted {
			decision.Reason = "budget_alert"
		}
		_, err = tx.ExecContext(ctx, `INSERT INTO quota_reservations(reservation_id,tenant_id,organization_id,user_id,role,workspace_id,model_id,session_id,run_id,owner_id,estimated_cost_micros,status,expires_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
			reservationID, request.TenantID, request.Scope.OrganizationID, request.Scope.UserID, request.Scope.Role, request.Scope.WorkspaceID, request.Scope.ModelID,
			request.SessionID, request.RunID, callerID, request.EstimatedCostMicros, "active", formatTime(expiresAt), formatTime(now), formatTime(now))
		if err != nil {
			return usage.QuotaDecision{}, false, classifyConflict(err)
		}
	}
	constraintsJSON, err := json.Marshal(constraints)
	if err != nil {
		return usage.QuotaDecision{}, false, err
	}
	if _, err := tx.ExecContext(ctx, `INSERT INTO quota_decisions(decision_id,tenant_id,reservation_id,allowed,reason,constraints_json,caller_id,created_at) VALUES(?,?,?,?,?,?,?,?)`, decision.DecisionID, request.TenantID, nullable(decision.ReservationID), decision.Allowed, decision.Reason, string(constraintsJSON), callerID, formatTime(now)); err != nil {
		return usage.QuotaDecision{}, false, err
	}
	if err := saveReceipt(ctx, tx, operation, key, fingerprint, decision); err != nil {
		return usage.QuotaDecision{}, false, err
	}
	return decision, false, tx.Commit()
}

func (s *Store) Commit(ctx context.Context, request usage.CommitRequest, eventID string, operation, key, fingerprint, callerID string, recordedAt time.Time) (usage.UsageEvent, bool, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return usage.UsageEvent{}, false, err
	}
	defer tx.Rollback()
	if replay, found, err := receipt[usage.UsageEvent](ctx, tx, operation, key, fingerprint); err != nil || found {
		return replay, found, err
	}
	reservation, err := reservation(ctx, tx, request.ReservationID)
	if err != nil {
		return usage.UsageEvent{}, false, err
	}
	if reservation.Status != "active" || reservation.OwnerID != callerID {
		return usage.UsageEvent{}, false, ErrConflict
	}
	event := usage.UsageEvent{
		EventID: eventID, TenantID: reservation.TenantID, Scope: reservation.Scope,
		SessionID: reservation.SessionID, RunID: reservation.RunID, ReservationID: reservation.ReservationID,
		InputTokens: request.InputTokens, OutputTokens: request.OutputTokens, CostMicros: request.CostMicros,
		OccurredAt: request.OccurredAt, RecordedAt: recordedAt,
	}
	_, err = tx.ExecContext(ctx, `INSERT INTO usage_ledger(event_id,tenant_id,organization_id,user_id,role,workspace_id,model_id,session_id,run_id,reservation_id,input_tokens,output_tokens,cost_micros,occurred_at,recorded_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
		event.EventID, event.TenantID, event.Scope.OrganizationID, event.Scope.UserID, event.Scope.Role, event.Scope.WorkspaceID, event.Scope.ModelID,
		event.SessionID, event.RunID, event.ReservationID, event.InputTokens, event.OutputTokens, event.CostMicros, formatTime(event.OccurredAt), formatTime(event.RecordedAt))
	if err != nil {
		return usage.UsageEvent{}, false, classifyConflict(err)
	}
	result, err := tx.ExecContext(ctx, `UPDATE quota_reservations SET status='committed',settled_event_id=?,updated_at=? WHERE reservation_id=? AND status='active'`, event.EventID, formatTime(recordedAt), event.ReservationID)
	if err != nil {
		return usage.UsageEvent{}, false, err
	}
	changed, _ := result.RowsAffected()
	if changed != 1 {
		return usage.UsageEvent{}, false, ErrConflict
	}
	if err := insertAudit(ctx, tx, eventID+"_audit", event.TenantID, "reservation", event.ReservationID, "reservation.committed", callerID); err != nil {
		return usage.UsageEvent{}, false, err
	}
	if err := saveReceipt(ctx, tx, operation, key, fingerprint, event); err != nil {
		return usage.UsageEvent{}, false, err
	}
	return event, false, tx.Commit()
}

func (s *Store) Release(ctx context.Context, request usage.ReleaseRequest, operation, key, fingerprint, callerID, eventID string, now time.Time) (usage.Reservation, bool, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return usage.Reservation{}, false, err
	}
	defer tx.Rollback()
	if replay, found, err := receipt[usage.Reservation](ctx, tx, operation, key, fingerprint); err != nil || found {
		return replay, found, err
	}
	item, err := reservation(ctx, tx, request.ReservationID)
	if err != nil {
		return usage.Reservation{}, false, err
	}
	if item.Status != "active" || item.OwnerID != callerID {
		return usage.Reservation{}, false, ErrConflict
	}
	item.Status = "released"
	item.UpdatedAt = now
	result, err := tx.ExecContext(ctx, `UPDATE quota_reservations SET status='released',release_reason=?,updated_at=? WHERE reservation_id=? AND status='active'`, request.Reason, formatTime(now), request.ReservationID)
	if err != nil {
		return usage.Reservation{}, false, err
	}
	changed, _ := result.RowsAffected()
	if changed != 1 {
		return usage.Reservation{}, false, ErrConflict
	}
	if err := insertAudit(ctx, tx, eventID, item.TenantID, "reservation", item.ReservationID, "reservation.released", callerID); err != nil {
		return usage.Reservation{}, false, err
	}
	if err := saveReceipt(ctx, tx, operation, key, fingerprint, item); err != nil {
		return usage.Reservation{}, false, err
	}
	return item, false, tx.Commit()
}

func (s *Store) ListLedger(ctx context.Context, tenantID string, limit int) ([]usage.UsageEvent, error) {
	rows, err := s.db.QueryContext(ctx, `SELECT event_id,tenant_id,organization_id,user_id,role,workspace_id,model_id,session_id,run_id,reservation_id,input_tokens,output_tokens,cost_micros,occurred_at,recorded_at FROM usage_ledger WHERE tenant_id=? ORDER BY occurred_at DESC LIMIT ?`, tenantID, limit)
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

func activeBudgets(ctx context.Context, tx *sql.Tx, tenantID string) ([]usage.Budget, error) {
	rows, err := tx.QueryContext(ctx, `SELECT payload_json FROM budgets WHERE tenant_id=? AND status='active' ORDER BY budget_id`, tenantID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []usage.Budget{}
	for rows.Next() {
		var payload string
		if err := rows.Scan(&payload); err != nil {
			return nil, err
		}
		var item usage.Budget
		if err := json.Unmarshal([]byte(payload), &item); err != nil {
			return nil, err
		}
		items = append(items, item)
	}
	return items, rows.Err()
}

func reservation(ctx context.Context, tx *sql.Tx, reservationID string) (usage.Reservation, error) {
	var item usage.Reservation
	var expiresAt, createdAt, updatedAt string
	err := tx.QueryRowContext(ctx, `SELECT reservation_id,tenant_id,organization_id,user_id,role,workspace_id,model_id,session_id,run_id,owner_id,estimated_cost_micros,status,expires_at,COALESCE(settled_event_id,''),created_at,updated_at FROM quota_reservations WHERE reservation_id=?`, reservationID).Scan(
		&item.ReservationID, &item.TenantID, &item.Scope.OrganizationID, &item.Scope.UserID, &item.Scope.Role, &item.Scope.WorkspaceID, &item.Scope.ModelID,
		&item.SessionID, &item.RunID, &item.OwnerID, &item.EstimatedCostMicros, &item.Status, &expiresAt, &item.SettledEventID, &createdAt, &updatedAt,
	)
	if errors.Is(err, sql.ErrNoRows) {
		return usage.Reservation{}, ErrNotFound
	}
	if err != nil {
		return usage.Reservation{}, err
	}
	item.ExpiresAt, _ = time.Parse(time.RFC3339Nano, expiresAt)
	item.CreatedAt, _ = time.Parse(time.RFC3339Nano, createdAt)
	item.UpdatedAt, _ = time.Parse(time.RFC3339Nano, updatedAt)
	return item, nil
}

func sumLedger(ctx context.Context, tx *sql.Tx, tenantID string, scope usage.Scope, since time.Time) (int64, error) {
	query := `SELECT COALESCE(SUM(cost_micros),0) FROM usage_ledger WHERE tenant_id=? AND julianday(occurred_at)>=julianday(?)`
	args := []any{tenantID, formatTime(since)}
	query, args = appendScope(query, args, scope)
	var total int64
	if err := tx.QueryRowContext(ctx, query, args...).Scan(&total); err != nil {
		return 0, err
	}
	return total, nil
}

func sumReservations(ctx context.Context, tx *sql.Tx, tenantID string, scope usage.Scope, now time.Time) (int64, error) {
	query := `SELECT COALESCE(SUM(estimated_cost_micros),0) FROM quota_reservations WHERE tenant_id=? AND status='active' AND julianday(expires_at)>julianday(?)`
	args := []any{tenantID, formatTime(now)}
	query, args = appendScope(query, args, scope)
	var total int64
	if err := tx.QueryRowContext(ctx, query, args...).Scan(&total); err != nil {
		return 0, err
	}
	return total, nil
}

func appendScope(query string, args []any, scope usage.Scope) (string, []any) {
	for _, field := range []struct {
		column string
		value  string
	}{
		{"organization_id", scope.OrganizationID},
		{"user_id", scope.UserID},
		{"role", scope.Role},
		{"workspace_id", scope.WorkspaceID},
		{"model_id", scope.ModelID},
	} {
		if field.value != "" {
			query += " AND " + field.column + "=?"
			args = append(args, field.value)
		}
	}
	return query, args
}

func scopeMatches(budget, request usage.Scope) bool {
	return (budget.OrganizationID == "" || budget.OrganizationID == request.OrganizationID) &&
		(budget.UserID == "" || budget.UserID == request.UserID) &&
		(budget.Role == "" || budget.Role == request.Role) &&
		(budget.WorkspaceID == "" || budget.WorkspaceID == request.WorkspaceID) &&
		(budget.ModelID == "" || budget.ModelID == request.ModelID)
}

func startOfPeriod(now time.Time, period string) time.Time {
	now = now.UTC()
	if period == "daily" {
		return time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, time.UTC)
	}
	return time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, time.UTC)
}

func receipt[T any](ctx context.Context, tx *sql.Tx, operation, key, fingerprint string) (T, bool, error) {
	var response T
	var storedFingerprint, responseJSON string
	err := tx.QueryRowContext(ctx, `SELECT fingerprint,response_json FROM idempotency_receipts WHERE operation=? AND idempotency_key=?`, operation, key).Scan(&storedFingerprint, &responseJSON)
	if errors.Is(err, sql.ErrNoRows) {
		return response, false, nil
	}
	if err != nil {
		return response, false, err
	}
	if storedFingerprint != fingerprint {
		return response, false, ErrConflict
	}
	if err := json.Unmarshal([]byte(responseJSON), &response); err != nil {
		return response, false, err
	}
	return response, true, nil
}

func saveReceipt(ctx context.Context, tx *sql.Tx, operation, key, fingerprint string, response any) error {
	content, err := json.Marshal(response)
	if err != nil {
		return err
	}
	_, err = tx.ExecContext(ctx, `INSERT INTO idempotency_receipts(operation,idempotency_key,fingerprint,response_json,created_at) VALUES(?,?,?,?,?)`, operation, key, fingerprint, string(content), formatTime(time.Now().UTC()))
	return err
}

func insertAudit(ctx context.Context, tx *sql.Tx, eventID, tenantID, resourceType, resourceID, event, callerID string) error {
	_, err := tx.ExecContext(ctx, `INSERT INTO usage_audit_events(event_id,tenant_id,resource_type,resource_id,event,caller_id,created_at) VALUES(?,?,?,?,?,?,?)`, eventID, tenantID, resourceType, resourceID, event, callerID, formatTime(time.Now().UTC()))
	return err
}

func classifyConflict(err error) error {
	if err != nil && (strings.Contains(err.Error(), "UNIQUE constraint") || strings.Contains(err.Error(), "PRIMARY KEY") || strings.Contains(err.Error(), "immutable")) {
		return ErrConflict
	}
	return err
}

func nullable(value string) any {
	if value == "" {
		return nil
	}
	return value
}

func formatTime(value time.Time) string {
	return value.UTC().Format(time.RFC3339Nano)
}

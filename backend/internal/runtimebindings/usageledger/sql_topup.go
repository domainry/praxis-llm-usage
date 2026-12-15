package usageledger

import (
	"context"
	"crypto/rand"
	"database/sql"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

type TopupRequestRecord struct {
	RequestID           string `json:"request_id"`
	TenantID            string `json:"tenant_id"`
	RequesterID         string `json:"requester_id"`
	ScopeType           string `json:"scope_type"`
	SubjectID           string `json:"subject_id"`
	TargetPeriod        string `json:"target_period"`
	RequestedDeltaUnits int64  `json:"requested_delta_units"`
	Reason              string `json:"reason"`
	Status              string `json:"status"`
	ReviewerID          string `json:"reviewer_id,omitempty"`
	ReviewNote          string `json:"review_note,omitempty"`
	CreatedAtMs         int64  `json:"created_at_ms"`
	ReviewedAtMs        int64  `json:"reviewed_at_ms,omitempty"`
	CreditedAtMs        int64  `json:"credited_at_ms,omitempty"`
}

type TopupPage struct {
	Items    []TopupRequestRecord `json:"items"`
	Total    int                  `json:"total"`
	Page     int                  `json:"page"`
	PageSize int                  `json:"page_size"`
}

type CreateTopupInput struct {
	TenantID            string
	RequesterID         string
	ScopeType           string
	SubjectID           string
	TargetPeriod        string
	RequestedDeltaUnits int64
	Reason              string
}

type ReviewTopupInput struct {
	TenantID          string
	RequestID         string
	ReviewerID        string
	Decision          string
	ReviewNote        string
	CurrentPeriod     string
	ConfirmCrossCycle bool
}

type SQLTopupStore struct {
	db     *sql.DB
	driver string
	now    func() time.Time
}

func NewSQLTopupStore(db *sql.DB, driver string) (*SQLTopupStore, error) {
	if db == nil {
		return nil, errors.New("topup store database is required")
	}
	store := &SQLTopupStore{
		db:     db,
		driver: strings.ToLower(strings.TrimSpace(driver)),
		now:    func() time.Time { return time.Now().UTC() },
	}
	if err := store.ensureSchema(context.Background()); err != nil {
		return nil, err
	}
	return store, nil
}

func (s *SQLTopupStore) ph(index int) string {
	if s.driver == "postgres" {
		return fmt.Sprintf("$%d", index)
	}
	return "?"
}

func (s *SQLTopupStore) ensureSchema(ctx context.Context) error {
	ddl := `CREATE TABLE IF NOT EXISTS usage_topup_requests (
		request_id VARCHAR(64) PRIMARY KEY,
		tenant_id VARCHAR(128) NOT NULL,
		requester_id VARCHAR(128) NOT NULL,
		scope_type VARCHAR(32) NOT NULL,
		subject_id VARCHAR(128) NOT NULL,
		target_period VARCHAR(32) NOT NULL,
		requested_delta_units BIGINT NOT NULL,
		reason TEXT NOT NULL,
		status VARCHAR(32) NOT NULL,
		reviewer_id VARCHAR(128) NOT NULL DEFAULT '',
		review_note TEXT NOT NULL DEFAULT '',
		created_at_ms BIGINT NOT NULL,
		reviewed_at_ms BIGINT NOT NULL DEFAULT 0,
		credited_at_ms BIGINT NOT NULL DEFAULT 0
	)`
	if _, err := s.db.ExecContext(ctx, ddl); err != nil {
		return fmt.Errorf("create usage_topup_requests table: %w", err)
	}
	_, _ = s.db.ExecContext(ctx, `CREATE INDEX IF NOT EXISTS idx_usage_topup_tenant_created ON usage_topup_requests (tenant_id, created_at_ms DESC)`)
	return nil
}

func (s *SQLTopupStore) Create(ctx context.Context, input CreateTopupInput) (TopupRequestRecord, error) {
	tenantID := strings.TrimSpace(input.TenantID)
	requesterID := strings.TrimSpace(input.RequesterID)
	scopeType := strings.TrimSpace(input.ScopeType)
	if scopeType == "" {
		scopeType = string(domain.ScopeUser)
	}
	subjectID := strings.TrimSpace(input.SubjectID)
	if subjectID == "" && scopeType == string(domain.ScopeUser) {
		subjectID = requesterID
	}
	targetPeriod := strings.TrimSpace(input.TargetPeriod)
	if targetPeriod == "" {
		targetPeriod = s.now().Format("2006-01")
	}
	reason := strings.TrimSpace(input.Reason)
	if tenantID == "" || requesterID == "" || input.RequestedDeltaUnits <= 0 || reason == "" {
		return TopupRequestRecord{}, domain.ErrInvalid
	}
	switch domain.ScopeType(scopeType) {
	case domain.ScopeTenant, domain.ScopeOrganization, domain.ScopeRole, domain.ScopeUser:
	default:
		return TopupRequestRecord{}, domain.ErrInvalid
	}
	id := "topup_" + randomHex(8)
	nowMs := s.now().UnixMilli()
	rec := TopupRequestRecord{
		RequestID:           id,
		TenantID:            tenantID,
		RequesterID:         requesterID,
		ScopeType:           scopeType,
		SubjectID:           subjectID,
		TargetPeriod:        targetPeriod,
		RequestedDeltaUnits: input.RequestedDeltaUnits,
		Reason:              reason,
		Status:              "pending",
		CreatedAtMs:         nowMs,
	}
	q := fmt.Sprintf(
		`INSERT INTO usage_topup_requests
		 (request_id, tenant_id, requester_id, scope_type, subject_id, target_period, requested_delta_units, reason, status, reviewer_id, review_note, created_at_ms, reviewed_at_ms, credited_at_ms)
		 VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)`,
		s.ph(1), s.ph(2), s.ph(3), s.ph(4), s.ph(5), s.ph(6), s.ph(7),
		s.ph(8), s.ph(9), s.ph(10), s.ph(11), s.ph(12), s.ph(13), s.ph(14),
	)
	if _, err := s.db.ExecContext(ctx, q,
		rec.RequestID, rec.TenantID, rec.RequesterID, rec.ScopeType, rec.SubjectID, rec.TargetPeriod,
		rec.RequestedDeltaUnits, rec.Reason, rec.Status, "", "", rec.CreatedAtMs, int64(0), int64(0),
	); err != nil {
		return TopupRequestRecord{}, err
	}
	return rec, nil
}

func (s *SQLTopupStore) List(ctx context.Context, tenantID, requesterFilter, statusFilter string, page, pageSize int) (TopupPage, error) {
	if page < 1 {
		page = 1
	}
	if pageSize < 1 {
		pageSize = 20
	}
	if pageSize > 100 {
		pageSize = 100
	}
	where := []string{fmt.Sprintf("tenant_id = %s", s.ph(1))}
	args := []any{strings.TrimSpace(tenantID)}
	idx := 2
	if strings.TrimSpace(requesterFilter) != "" {
		where = append(where, fmt.Sprintf("requester_id = %s", s.ph(idx)))
		args = append(args, strings.TrimSpace(requesterFilter))
		idx++
	}
	if strings.TrimSpace(statusFilter) != "" {
		where = append(where, fmt.Sprintf("status = %s", s.ph(idx)))
		args = append(args, strings.TrimSpace(statusFilter))
		idx++
	}
	whereSQL := strings.Join(where, " AND ")

	var total int
	countSQL := "SELECT COUNT(*) FROM usage_topup_requests WHERE " + whereSQL
	if err := s.db.QueryRowContext(ctx, countSQL, args...).Scan(&total); err != nil {
		return TopupPage{}, err
	}

	offset := (page - 1) * pageSize
	listSQL := fmt.Sprintf(
		`SELECT request_id, tenant_id, requester_id, scope_type, subject_id, target_period,
		        requested_delta_units, reason, status, reviewer_id, review_note,
		        created_at_ms, reviewed_at_ms, credited_at_ms
		 FROM usage_topup_requests
		 WHERE %s
		 ORDER BY created_at_ms DESC, request_id DESC
		 LIMIT %s OFFSET %s`,
		whereSQL, s.ph(idx), s.ph(idx+1),
	)
	listArgs := append(append([]any{}, args...), pageSize, offset)
	rows, err := s.db.QueryContext(ctx, listSQL, listArgs...)
	if err != nil {
		return TopupPage{}, err
	}
	defer rows.Close()

	items := make([]TopupRequestRecord, 0)
	for rows.Next() {
		var rec TopupRequestRecord
		if err := rows.Scan(
			&rec.RequestID, &rec.TenantID, &rec.RequesterID, &rec.ScopeType, &rec.SubjectID,
			&rec.TargetPeriod, &rec.RequestedDeltaUnits, &rec.Reason, &rec.Status,
			&rec.ReviewerID, &rec.ReviewNote, &rec.CreatedAtMs, &rec.ReviewedAtMs, &rec.CreditedAtMs,
		); err != nil {
			return TopupPage{}, err
		}
		items = append(items, rec)
	}
	if err := rows.Err(); err != nil {
		return TopupPage{}, err
	}
	return TopupPage{Items: items, Total: total, Page: page, PageSize: pageSize}, nil
}

func (s *SQLTopupStore) Review(ctx context.Context, input ReviewTopupInput) (TopupRequestRecord, error) {
	tenantID := strings.TrimSpace(input.TenantID)
	requestID := strings.TrimSpace(input.RequestID)
	reviewerID := strings.TrimSpace(input.ReviewerID)
	decision := strings.ToLower(strings.TrimSpace(input.Decision))
	if tenantID == "" || requestID == "" || reviewerID == "" {
		return TopupRequestRecord{}, domain.ErrInvalid
	}
	if decision != "approved" && decision != "rejected" {
		return TopupRequestRecord{}, domain.ErrInvalid
	}

	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return TopupRequestRecord{}, err
	}
	defer func() { _ = tx.Rollback() }()

	var rec TopupRequestRecord
	selectSQL := fmt.Sprintf(
		`SELECT request_id, tenant_id, requester_id, scope_type, subject_id, target_period,
		        requested_delta_units, reason, status, reviewer_id, review_note,
		        created_at_ms, reviewed_at_ms, credited_at_ms
		 FROM usage_topup_requests
		 WHERE tenant_id = %s AND request_id = %s`,
		s.ph(1), s.ph(2),
	)
	if err := tx.QueryRowContext(ctx, selectSQL, tenantID, requestID).Scan(
		&rec.RequestID, &rec.TenantID, &rec.RequesterID, &rec.ScopeType, &rec.SubjectID,
		&rec.TargetPeriod, &rec.RequestedDeltaUnits, &rec.Reason, &rec.Status,
		&rec.ReviewerID, &rec.ReviewNote, &rec.CreatedAtMs, &rec.ReviewedAtMs, &rec.CreditedAtMs,
	); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return TopupRequestRecord{}, domain.ErrNotFound
		}
		return TopupRequestRecord{}, err
	}

	if rec.Status != "pending" {
		return TopupRequestRecord{}, domain.ErrConflict
	}
	if rec.RequesterID == reviewerID {
		return TopupRequestRecord{}, domain.ErrForbidden
	}
	currentPeriod := strings.TrimSpace(input.CurrentPeriod)
	if currentPeriod == "" {
		currentPeriod = s.now().Format("2006-01")
	}
	if decision == "approved" && rec.TargetPeriod != currentPeriod && !input.ConfirmCrossCycle {
		return TopupRequestRecord{}, fmt.Errorf("cross-period topup requires explicit confirmation: %w", domain.ErrConflict)
	}

	nowMs := s.now().UnixMilli()
	creditedAtMs := int64(0)
	if decision == "approved" {
		creditedAtMs = nowMs
	}
	updateSQL := fmt.Sprintf(
		`UPDATE usage_topup_requests
		 SET status = %s, reviewer_id = %s, review_note = %s, reviewed_at_ms = %s, credited_at_ms = %s
		 WHERE tenant_id = %s AND request_id = %s AND status = 'pending'`,
		s.ph(1), s.ph(2), s.ph(3), s.ph(4), s.ph(5), s.ph(6), s.ph(7),
	)
	res, err := tx.ExecContext(ctx, updateSQL,
		decision, reviewerID, strings.TrimSpace(input.ReviewNote), nowMs, creditedAtMs, tenantID, requestID,
	)
	if err != nil {
		return TopupRequestRecord{}, err
	}
	affected, _ := res.RowsAffected()
	if affected == 0 {
		return TopupRequestRecord{}, domain.ErrConflict
	}
	if err := tx.Commit(); err != nil {
		return TopupRequestRecord{}, err
	}
	rec.Status = decision
	rec.ReviewerID = reviewerID
	rec.ReviewNote = strings.TrimSpace(input.ReviewNote)
	rec.ReviewedAtMs = nowMs
	rec.CreditedAtMs = creditedAtMs
	return rec, nil
}

func randomHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

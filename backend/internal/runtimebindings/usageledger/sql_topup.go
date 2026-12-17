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
	Manager, ApplicantName string `json:"-"`
	RequestID              string `json:"request_id"`
	TenantID               string `json:"tenant_id"`
	RequesterID            string `json:"requester_id"`
	PolicyID               string `json:"policy_id"`
	ScopeType              string `json:"scope_type"`
	SubjectID              string `json:"subject_id"`
	TargetPeriod           string `json:"target_period"`
	RequestedDeltaUnits    int64  `json:"requested_delta_units"`
	Reason                 string `json:"reason"`
	Status                 string `json:"status"`
	ReviewerID             string `json:"reviewer_id,omitempty"`
	ReviewNote             string `json:"review_note,omitempty"`
	AdjustmentID           string `json:"adjustment_id,omitempty"`
	CreatedAtMs            int64  `json:"created_at_ms"`
	ReviewedAtMs           int64  `json:"reviewed_at_ms,omitempty"`
	CreditedAtMs           int64  `json:"credited_at_ms,omitempty"`
}

type TopupPage struct {
	Items    []TopupRequestRecord `json:"items"`
	Total    int                  `json:"total"`
	Page     int                  `json:"page"`
	PageSize int                  `json:"page_size"`
}

type CreateTopupInput struct {
	Manager, ApplicantName string
	TenantID               string
	RequesterID            string
	PolicyID               string
	ScopeType              string
	SubjectID              string
	TargetPeriod           string
	RequestedDeltaUnits    int64
	Reason                 string
}

type ReviewTopupInput struct {
	TenantID          string
	RequestID         string
	ReviewerID        string
	Decision          string
	ReviewNote        string
	CurrentPeriod     string
	ConfirmCrossCycle bool
	// CreditFn posts the real credit adjustment to the usage ledger on approval (Q03).
	// Required when Decision == "approved". If it returns an error, approval MUST fail.
	CreditFn func(ctx context.Context, rec TopupRequestRecord) (adjustmentID string, err error)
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
	if _, e := s.db.ExecContext(ctx, `CREATE TABLE IF NOT EXISTS usage_topup_applicants(request_id VARCHAR(64) PRIMARY KEY,manager TEXT NOT NULL,display_name TEXT NOT NULL)`); e != nil {
		return e
	}
	ddl := `CREATE TABLE IF NOT EXISTS usage_topup_requests (
		request_id VARCHAR(64) PRIMARY KEY,
		tenant_id VARCHAR(128) NOT NULL,
		requester_id VARCHAR(128) NOT NULL,
		policy_id VARCHAR(256) NOT NULL DEFAULT '',
		scope_type VARCHAR(32) NOT NULL,
		subject_id VARCHAR(128) NOT NULL,
		target_period VARCHAR(32) NOT NULL,
		requested_delta_units BIGINT NOT NULL,
		reason TEXT NOT NULL,
		status VARCHAR(32) NOT NULL,
		reviewer_id VARCHAR(128) NOT NULL DEFAULT '',
		review_note TEXT NOT NULL DEFAULT '',
		adjustment_id VARCHAR(256) NOT NULL DEFAULT '',
		created_at_ms BIGINT NOT NULL,
		reviewed_at_ms BIGINT NOT NULL DEFAULT 0,
		credited_at_ms BIGINT NOT NULL DEFAULT 0
	)`
	if _, err := s.db.ExecContext(ctx, ddl); err != nil {
		return fmt.Errorf("create usage_topup_requests table: %w", err)
	}
	if _, err := s.db.ExecContext(ctx, `CREATE INDEX IF NOT EXISTS idx_usage_topup_tenant_created ON usage_topup_requests (tenant_id, created_at_ms DESC)`); err != nil {
		return fmt.Errorf("create usage_topup_requests index: %w", err)
	}
	return nil
}

// A month-specific request must never credit a different subject or a daily account.
func (s *SQLTopupStore) monthlyPolicy(ctx context.Context, tenantID, scopeType, subjectID string) (string, error) {
	q := fmt.Sprintf(`SELECT policy_id FROM usage_policies WHERE tenant_id=%s AND scope_type=%s
 AND subject_id=%s AND period='monthly' AND status='active'`, s.ph(1), s.ph(2), s.ph(3))
	var id string
	err := s.db.QueryRowContext(ctx, q, tenantID, scopeType, subjectID).Scan(&id)
	if errors.Is(err, sql.ErrNoRows) {
		return "", domain.ErrNotConfigured
	}
	return id, err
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
	if _, err := time.Parse("2006-01", targetPeriod); err != nil {
		return TopupRequestRecord{}, domain.ErrInvalid
	}
	policyID, err := s.monthlyPolicy(ctx, tenantID, scopeType, subjectID)
	if err != nil {
		return TopupRequestRecord{}, err
	}
	if supplied := strings.TrimSpace(input.PolicyID); supplied != "" && supplied != policyID {
		return TopupRequestRecord{}, domain.ErrInvalid
	}
	id := "topup_" + randomHex(8)
	nowMs := s.now().UnixMilli()
	rec := TopupRequestRecord{
		RequestID:           id,
		TenantID:            tenantID,
		RequesterID:         requesterID,
		PolicyID:            policyID,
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
		 (request_id, tenant_id, requester_id, policy_id, scope_type, subject_id, target_period, requested_delta_units, reason, status, reviewer_id, review_note, adjustment_id, created_at_ms, reviewed_at_ms, credited_at_ms)
		 VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)`,
		s.ph(1), s.ph(2), s.ph(3), s.ph(4), s.ph(5), s.ph(6), s.ph(7), s.ph(8),
		s.ph(9), s.ph(10), s.ph(11), s.ph(12), s.ph(13), s.ph(14), s.ph(15), s.ph(16),
	)
	tx, e := s.db.BeginTx(ctx, nil)
	if e != nil {
		return TopupRequestRecord{}, e
	}
	defer tx.Rollback()
	if _, e = tx.ExecContext(ctx, fmt.Sprintf("INSERT INTO usage_topup_applicants VALUES(%s,%s,%s)", s.ph(1), s.ph(2), s.ph(3)), rec.RequestID, input.Manager, input.ApplicantName); e != nil {
		return TopupRequestRecord{}, e
	}
	if _, err := tx.ExecContext(ctx, q,
		rec.RequestID, rec.TenantID, rec.RequesterID, rec.PolicyID, rec.ScopeType, rec.SubjectID, rec.TargetPeriod,
		rec.RequestedDeltaUnits, rec.Reason, rec.Status, "", "", "", rec.CreatedAtMs, int64(0), int64(0),
	); err != nil {
		return TopupRequestRecord{}, err
	}
	return rec, tx.Commit()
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
		`SELECT request_id, tenant_id, requester_id, policy_id, scope_type, subject_id, target_period,
		        requested_delta_units, reason, status, reviewer_id, review_note, adjustment_id,
		        created_at_ms, reviewed_at_ms, credited_at_ms,COALESCE(manager,''),COALESCE(display_name,'')
 FROM usage_topup_requests LEFT JOIN usage_topup_applicants USING(request_id)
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
			&rec.RequestID, &rec.TenantID, &rec.RequesterID, &rec.PolicyID, &rec.ScopeType, &rec.SubjectID,
			&rec.TargetPeriod, &rec.RequestedDeltaUnits, &rec.Reason, &rec.Status,
			&rec.ReviewerID, &rec.ReviewNote, &rec.AdjustmentID, &rec.CreatedAtMs, &rec.ReviewedAtMs, &rec.CreditedAtMs, &rec.Manager, &rec.ApplicantName,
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

	// Step 1: Load and validate state before calling external/ledger credit posting
	var rec TopupRequestRecord
	selectSQL := fmt.Sprintf(
		`SELECT request_id, tenant_id, requester_id, policy_id, scope_type, subject_id, target_period,
		        requested_delta_units, reason, status, reviewer_id, review_note, adjustment_id,
		        created_at_ms, reviewed_at_ms, credited_at_ms
		 FROM usage_topup_requests
		 WHERE tenant_id = %s AND request_id = %s`,
		s.ph(1), s.ph(2),
	)
	if err := s.db.QueryRowContext(ctx, selectSQL, tenantID, requestID).Scan(
		&rec.RequestID, &rec.TenantID, &rec.RequesterID, &rec.PolicyID, &rec.ScopeType, &rec.SubjectID,
		&rec.TargetPeriod, &rec.RequestedDeltaUnits, &rec.Reason, &rec.Status,
		&rec.ReviewerID, &rec.ReviewNote, &rec.AdjustmentID, &rec.CreatedAtMs, &rec.ReviewedAtMs, &rec.CreditedAtMs,
	); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return TopupRequestRecord{}, domain.ErrNotFound
		}
		return TopupRequestRecord{}, err
	}

	if rec.Status == decision && rec.ReviewerID == reviewerID {
		return rec, nil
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
	if decision == "approved" {
		id, err := s.monthlyPolicy(ctx, tenantID, rec.ScopeType, rec.SubjectID)
		if err != nil {
			return TopupRequestRecord{}, err
		}
		if id != rec.PolicyID {
			return TopupRequestRecord{}, domain.ErrConflict
		}
	}

	// Step 2 (Q03): On approval, MUST post the real credit adjustment to the usage ledger BEFORE marking approved!
	adjustmentID := ""
	if decision == "approved" {
		if input.CreditFn == nil {
			return TopupRequestRecord{}, fmt.Errorf("real ledger credit posting function is required for topup approval: %w", domain.ErrNotConfigured)
		}
		adjID, err := input.CreditFn(ctx, rec)
		if err != nil {
			return TopupRequestRecord{}, err
		}
		adjustmentID = strings.TrimSpace(adjID)
		if adjustmentID == "" {
			return TopupRequestRecord{}, fmt.Errorf("ledger credit posting returned empty adjustment_id: %w", domain.ErrInvalid)
		}
	}

	// Step 3: Atomically transition pending -> approved/rejected with optimistic lock
	nowMs := s.now().UnixMilli()
	creditedAtMs := int64(0)
	if decision == "approved" {
		creditedAtMs = nowMs
	}
	updateSQL := fmt.Sprintf(
		`UPDATE usage_topup_requests
		 SET status = %s, reviewer_id = %s, review_note = %s, policy_id = %s, adjustment_id = %s, reviewed_at_ms = %s, credited_at_ms = %s
		 WHERE tenant_id = %s AND request_id = %s AND status = 'pending'`,
		s.ph(1), s.ph(2), s.ph(3), s.ph(4), s.ph(5), s.ph(6), s.ph(7), s.ph(8), s.ph(9),
	)
	res, err := s.db.ExecContext(ctx, updateSQL,
		decision, reviewerID, strings.TrimSpace(input.ReviewNote), rec.PolicyID, adjustmentID, nowMs, creditedAtMs, tenantID, requestID,
	)
	if err != nil {
		return TopupRequestRecord{}, err
	}
	affected, _ := res.RowsAffected()
	if affected == 0 {
		return TopupRequestRecord{}, domain.ErrConflict
	}
	rec.Status = decision
	rec.ReviewerID = reviewerID
	rec.ReviewNote = strings.TrimSpace(input.ReviewNote)
	rec.AdjustmentID = adjustmentID
	rec.ReviewedAtMs = nowMs
	rec.CreditedAtMs = creditedAtMs
	return rec, nil
}

func (s *SQLTopupStore) QueryZeroUsageAccounts(ctx context.Context, tenantID string, period string, members []domain.QuotaMemberContext) ([]domain.AccountQuotaSummary, error) {
	if strings.TrimSpace(period) == "" {
		period = "monthly"
	}
	start, _, err := (domain.Policy{Period: period}).PeriodRange(s.now())
	if err != nil {
		return nil, err
	}
	// A policy edit changes future periods. The open account holds the actual limit.
	q := fmt.Sprintf(`SELECT p.policy_id,p.tenant_id,p.scope_type,p.subject_id,p.period,p.base_credit_units,p.status,p.revision,
 COALESCE(a.base_credit_units,p.base_credit_units), COALESCE(a.adjusted_credit_units,0),COALESCE(a.consumed_credit_units,0)
 FROM usage_policies p LEFT JOIN usage_accounts a ON a.tenant_id=p.tenant_id AND a.policy_id=p.policy_id AND a.period_start_ms=%s
 WHERE p.tenant_id=%s AND p.period=%s AND p.status='active' ORDER BY p.policy_id`, s.ph(1), s.ph(2), s.ph(3))
	rows, err := s.db.QueryContext(ctx, q, start.UnixMilli(), tenantID, period)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var policies []domain.Policy
	balances := map[string]domain.AccountQuotaSummary{}
	for rows.Next() {
		var p domain.Policy
		var row domain.AccountQuotaSummary
		if err := rows.Scan(&p.PolicyID, &p.TenantID, &p.ScopeType, &p.SubjectID, &p.Period, &p.BaseCreditUnits, &p.Status, &p.Revision, &row.EffectiveCredits, &row.AdjustedCredits, &row.UsedCredits); err != nil {
			return nil, err
		}
		row.UserID = p.SubjectID
		if p.ScopeType == domain.ScopeTenant {
			row.UserID = tenantID
		}
		row.MatchedScope = p.ScopeType
		row.MatchedPolicyID = p.PolicyID
		row.EffectiveCredits += row.AdjustedCredits
		row.RemainingCredits = max(0, row.EffectiveCredits-row.UsedCredits)
		policies = append(policies, p)
		balances[p.PolicyID] = row
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	out := []domain.AccountQuotaSummary{}
	if members == nil {
		for _, p := range policies {
			out = append(out, balances[p.PolicyID])
		}
	} else {
		for _, m := range members {
			for _, p := range domain.AdmissionPolicies(policies, m) {
				row := balances[p.PolicyID]
				if p.ScopeType == domain.ScopeUser {
					row.DisplayName = m.DisplayName
				}
				out = append(out, row)
			}
		}
	}
	return out, nil
}

func randomHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

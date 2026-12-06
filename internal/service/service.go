package service

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"strings"
	"time"

	"github.com/domainry/domainry-usage/internal/persistence"
	"github.com/domainry/domainry-usage/internal/runtimegrant"
	usage "github.com/domainry/domainry-usage/sdk"
)

var ErrInvalid = errors.New("invalid request")

const (
	minimumReservationTTL = 30 * time.Second
	maximumReservationTTL = 30 * time.Minute
)

type Service struct {
	store  *persistence.Store
	grants *runtimegrant.Issuer
	now    func() time.Time
}

func New(store *persistence.Store, grants *runtimegrant.Issuer) (*Service, error) {
	if store == nil || grants == nil {
		return nil, errors.New("store and runtime grant issuer are required")
	}
	return &Service{store: store, grants: grants, now: func() time.Time { return time.Now().UTC() }}, nil
}

func (s *Service) IssueRuntimeGrant(_ context.Context, request usage.RuntimeGrantRequest, idempotencyKey, callerID string) (usage.RuntimeGrant, bool, error) {
	if strings.TrimSpace(idempotencyKey) == "" || strings.TrimSpace(callerID) == "" {
		return usage.RuntimeGrant{}, false, ErrInvalid
	}
	grant, err := s.grants.Issue(request)
	if errors.Is(err, runtimegrant.ErrInvalid) {
		return usage.RuntimeGrant{}, false, ErrInvalid
	}
	return grant, false, err
}

func (s *Service) ListBudgets(ctx context.Context, tenantID string) (usage.BudgetPage, error) {
	tenantID = strings.TrimSpace(tenantID)
	if tenantID == "" {
		return usage.BudgetPage{}, ErrInvalid
	}
	items, err := s.store.ListBudgets(ctx, tenantID, false)
	if err != nil {
		return usage.BudgetPage{}, err
	}
	return usage.BudgetPage{Items: items, Total: len(items)}, nil
}

func (s *Service) CreateBudget(ctx context.Context, request usage.BudgetWriteRequest, idempotencyKey, callerID string) (usage.Budget, bool, error) {
	request = normalizeBudgetRequest(request)
	if validateBudgetRequest(request, false) != nil || strings.TrimSpace(idempotencyKey) == "" || strings.TrimSpace(callerID) == "" {
		return usage.Budget{}, false, ErrInvalid
	}
	budgetID, err := randomID("budget")
	if err != nil {
		return usage.Budget{}, false, err
	}
	now := s.now()
	budget := budgetFromRequest(request)
	budget.BudgetID = budgetID
	budget.Status = "active"
	budget.Version = 1
	budget.CreatedAt = now
	budget.UpdatedAt = now
	fingerprint, err := fingerprint(request)
	if err != nil {
		return usage.Budget{}, false, err
	}
	eventID, err := randomID("evt")
	if err != nil {
		return usage.Budget{}, false, err
	}
	return s.store.SaveBudget(ctx, budget, 0, "budget.create:"+callerID, strings.TrimSpace(idempotencyKey), fingerprint, callerID, eventID, "budget.created")
}

func (s *Service) UpdateBudget(ctx context.Context, budgetID string, request usage.BudgetWriteRequest, idempotencyKey, callerID string) (usage.Budget, bool, error) {
	request = normalizeBudgetRequest(request)
	budgetID = strings.TrimSpace(budgetID)
	if budgetID == "" || validateBudgetRequest(request, true) != nil || strings.TrimSpace(idempotencyKey) == "" || strings.TrimSpace(callerID) == "" {
		return usage.Budget{}, false, ErrInvalid
	}
	current, err := s.store.Budget(ctx, request.TenantID, budgetID)
	if err != nil {
		return usage.Budget{}, false, err
	}
	budget := budgetFromRequest(request)
	budget.BudgetID = current.BudgetID
	budget.Status = current.Status
	budget.Version = request.ExpectedVersion + 1
	budget.CreatedAt = current.CreatedAt
	budget.UpdatedAt = s.now()
	fingerprint, err := fingerprint(struct {
		BudgetID string                   `json:"budget_id"`
		Request  usage.BudgetWriteRequest `json:"request"`
	}{BudgetID: budgetID, Request: request})
	if err != nil {
		return usage.Budget{}, false, err
	}
	eventID, err := randomID("evt")
	if err != nil {
		return usage.Budget{}, false, err
	}
	return s.store.SaveBudget(ctx, budget, request.ExpectedVersion, "budget.update:"+callerID, strings.TrimSpace(idempotencyKey), fingerprint, callerID, eventID, "budget.updated")
}

func (s *Service) SetBudgetStatus(ctx context.Context, budgetID string, request usage.BudgetStatusRequest, idempotencyKey, callerID string) (usage.Budget, bool, error) {
	budgetID = strings.TrimSpace(budgetID)
	request.TenantID = strings.TrimSpace(request.TenantID)
	request.Status = strings.TrimSpace(request.Status)
	if budgetID == "" || request.TenantID == "" || request.ExpectedVersion < 1 || (request.Status != "active" && request.Status != "disabled") || strings.TrimSpace(idempotencyKey) == "" || strings.TrimSpace(callerID) == "" {
		return usage.Budget{}, false, ErrInvalid
	}
	budget, err := s.store.Budget(ctx, request.TenantID, budgetID)
	if err != nil {
		return usage.Budget{}, false, err
	}
	budget.Status = request.Status
	budget.Version = request.ExpectedVersion + 1
	budget.UpdatedAt = s.now()
	fingerprint, err := fingerprint(struct {
		BudgetID string                    `json:"budget_id"`
		Request  usage.BudgetStatusRequest `json:"request"`
	}{BudgetID: budgetID, Request: request})
	if err != nil {
		return usage.Budget{}, false, err
	}
	eventID, err := randomID("evt")
	if err != nil {
		return usage.Budget{}, false, err
	}
	return s.store.SaveBudget(ctx, budget, request.ExpectedVersion, "budget.status:"+callerID, strings.TrimSpace(idempotencyKey), fingerprint, callerID, eventID, "budget.status_changed")
}

func (s *Service) Reserve(ctx context.Context, request usage.ReserveRequest, idempotencyKey, callerID string) (usage.QuotaDecision, bool, error) {
	request = normalizeReserveRequest(request)
	idempotencyKey = strings.TrimSpace(idempotencyKey)
	callerID = strings.TrimSpace(callerID)
	ttl := time.Duration(request.TTLSeconds) * time.Second
	if request.TenantID == "" || request.Scope.Role == "" || request.Scope.ModelID == "" || request.EstimatedCostMicros < 1 || ttl < minimumReservationTTL || ttl > maximumReservationTTL || idempotencyKey == "" || callerID == "" {
		return usage.QuotaDecision{}, false, ErrInvalid
	}
	fingerprint, err := fingerprint(request)
	if err != nil {
		return usage.QuotaDecision{}, false, err
	}
	decisionID, err := randomID("decision")
	if err != nil {
		return usage.QuotaDecision{}, false, err
	}
	reservationID, err := randomID("reservation")
	if err != nil {
		return usage.QuotaDecision{}, false, err
	}
	now := s.now()
	return s.store.Reserve(ctx, request, decisionID, reservationID, now.Add(ttl), "reserve:"+callerID, idempotencyKey, fingerprint, callerID, now)
}

func (s *Service) Commit(ctx context.Context, request usage.CommitRequest, idempotencyKey, callerID string) (usage.UsageEvent, bool, error) {
	request.ReservationID = strings.TrimSpace(request.ReservationID)
	idempotencyKey = strings.TrimSpace(idempotencyKey)
	callerID = strings.TrimSpace(callerID)
	now := s.now()
	if request.ReservationID == "" || request.InputTokens < 0 || request.OutputTokens < 0 || request.CostMicros < 0 || request.OccurredAt.IsZero() || request.OccurredAt.After(now.Add(5*time.Minute)) || idempotencyKey == "" || callerID == "" {
		return usage.UsageEvent{}, false, ErrInvalid
	}
	fingerprint, err := fingerprint(request)
	if err != nil {
		return usage.UsageEvent{}, false, err
	}
	eventID, err := randomID("usage")
	if err != nil {
		return usage.UsageEvent{}, false, err
	}
	return s.store.Commit(ctx, request, eventID, "commit:"+callerID, idempotencyKey, fingerprint, callerID, now)
}

func (s *Service) Release(ctx context.Context, request usage.ReleaseRequest, idempotencyKey, callerID string) (usage.Reservation, bool, error) {
	request.ReservationID = strings.TrimSpace(request.ReservationID)
	request.Reason = strings.TrimSpace(request.Reason)
	idempotencyKey = strings.TrimSpace(idempotencyKey)
	callerID = strings.TrimSpace(callerID)
	if request.ReservationID == "" || request.Reason == "" || idempotencyKey == "" || callerID == "" {
		return usage.Reservation{}, false, ErrInvalid
	}
	fingerprint, err := fingerprint(request)
	if err != nil {
		return usage.Reservation{}, false, err
	}
	eventID, err := randomID("evt")
	if err != nil {
		return usage.Reservation{}, false, err
	}
	return s.store.Release(ctx, request, "release:"+callerID, idempotencyKey, fingerprint, callerID, eventID, s.now())
}

func (s *Service) ListLedger(ctx context.Context, tenantID string, limit int) (usage.LedgerPage, error) {
	tenantID = strings.TrimSpace(tenantID)
	if tenantID == "" || limit < 1 || limit > 500 {
		return usage.LedgerPage{}, ErrInvalid
	}
	items, err := s.store.ListLedger(ctx, tenantID, limit)
	if err != nil {
		return usage.LedgerPage{}, err
	}
	return usage.LedgerPage{Items: items, Total: len(items)}, nil
}

func normalizeBudgetRequest(request usage.BudgetWriteRequest) usage.BudgetWriteRequest {
	request.TenantID = strings.TrimSpace(request.TenantID)
	request.Name = strings.TrimSpace(request.Name)
	request.Period = strings.TrimSpace(request.Period)
	request.Scope = normalizeScope(request.Scope)
	return request
}

func validateBudgetRequest(request usage.BudgetWriteRequest, update bool) error {
	if request.TenantID == "" || request.Name == "" || (request.Period != "daily" && request.Period != "monthly") || request.LimitMicros < 1 || request.AlertThresholdBP < 0 || request.AlertThresholdBP > 10000 || (update && request.ExpectedVersion < 1) {
		return ErrInvalid
	}
	return nil
}

func budgetFromRequest(request usage.BudgetWriteRequest) usage.Budget {
	return usage.Budget{
		TenantID: request.TenantID, Name: request.Name, Scope: request.Scope, Period: request.Period,
		LimitMicros: request.LimitMicros, AlertThresholdBP: request.AlertThresholdBP, HardLimit: request.HardLimit,
	}
}

func normalizeReserveRequest(request usage.ReserveRequest) usage.ReserveRequest {
	request.TenantID = strings.TrimSpace(request.TenantID)
	request.Scope = normalizeScope(request.Scope)
	request.SessionID = strings.TrimSpace(request.SessionID)
	request.RunID = strings.TrimSpace(request.RunID)
	return request
}

func normalizeScope(scope usage.Scope) usage.Scope {
	scope.OrganizationID = strings.TrimSpace(scope.OrganizationID)
	scope.UserID = strings.TrimSpace(scope.UserID)
	scope.Role = strings.TrimSpace(scope.Role)
	scope.WorkspaceID = strings.TrimSpace(scope.WorkspaceID)
	scope.ModelID = strings.TrimSpace(scope.ModelID)
	return scope
}

func fingerprint(value any) (string, error) {
	content, err := json.Marshal(value)
	if err != nil {
		return "", err
	}
	digest := sha256.Sum256(content)
	return hex.EncodeToString(digest[:]), nil
}

func randomID(prefix string) (string, error) {
	value := make([]byte, 16)
	if _, err := rand.Read(value); err != nil {
		return "", err
	}
	return prefix + "_" + base64.RawURLEncoding.EncodeToString(value), nil
}

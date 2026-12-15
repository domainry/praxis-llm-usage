package usage

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"strings"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identitymiddleware "github.com/domainry/domainry-identity-sdk/httpmiddleware"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	ledgerbindings "github.com/domainry/praxis-llm-usage/internal/runtimebindings/usageledger"
)

const (
	ManagementTopupBasePath     = "/api/usage-management/v1/topup-requests"
	ManagementZeroUsageBasePath = "/api/usage-management/v1/zero-usage-accounts"
)

type TopupStore interface {
	Create(ctx context.Context, input ledgerbindings.CreateTopupInput) (ledgerbindings.TopupRequestRecord, error)
	List(ctx context.Context, tenantID, requesterFilter, statusFilter string, page, pageSize int) (ledgerbindings.TopupPage, error)
	Review(ctx context.Context, input ledgerbindings.ReviewTopupInput) (ledgerbindings.TopupRequestRecord, error)
	QueryZeroUsageAccounts(ctx context.Context, tenantID string, period string, members []domain.QuotaMemberContext) ([]domain.AccountQuotaSummary, error)
}

type CreditAdjuster interface {
	AdjustCredits(context.Context, domain.ManagementPrincipal, domain.AdjustCreditsCommand) (domain.CreditAdjustment, bool, error)
}

func NewTopupHandler(authenticator identitysdk.PrincipalAuthenticator, store TopupStore, adjuster CreditAdjuster) (http.Handler, error) {
	if authenticator == nil || store == nil || adjuster == nil {
		return nil, errors.New("usage topup handler dependencies are required")
	}
	identity, err := identitymiddleware.New(authenticator)
	if err != nil {
		return nil, err
	}
	h := &topupHandler{store: store, adjuster: adjuster}
	return identity.Authenticate(http.HandlerFunc(h.serveHTTP)), nil
}

type topupHandler struct {
	store    TopupStore
	adjuster CreditAdjuster
}

func (h *topupHandler) serveHTTP(w http.ResponseWriter, r *http.Request) {
	principal, ok := identitysdk.PrincipalFromContext(r.Context())
	if !ok || strings.TrimSpace(principal.TenantID) == "" || strings.TrimSpace(principal.UserID) == "" {
		writeTopupJSON(w, http.StatusUnauthorized, map[string]string{"error": "unauthorized"})
		return
	}
	if r.URL.Path == ManagementZeroUsageBasePath && r.Method == http.MethodGet {
		h.handleZeroUsage(w, r, principal)
		return
	}

	path := strings.TrimPrefix(r.URL.Path, ManagementTopupBasePath)
	path = strings.Trim(path, "/")

	if path == "" {
		switch r.Method {
		case http.MethodGet:
			h.handleList(w, r, principal)
		case http.MethodPost:
			h.handleCreate(w, r, principal)
		default:
			writeTopupJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "method_not_allowed"})
		}
		return
	}

	if strings.HasSuffix(path, "/review") && r.Method == http.MethodPost {
		requestID := strings.TrimSuffix(path, "/review")
		requestID = strings.Trim(requestID, "/")
		h.handleReview(w, r, principal, requestID)
		return
	}

	writeTopupJSON(w, http.StatusNotFound, map[string]string{"error": "not_found"})
}

func (h *topupHandler) handleList(w http.ResponseWriter, r *http.Request, principal identitysdk.Principal) {
	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	pageSize, _ := strconv.Atoi(r.URL.Query().Get("page_size"))
	statusFilter := strings.TrimSpace(r.URL.Query().Get("status"))
	scope := strings.TrimSpace(r.URL.Query().Get("scope"))

	canManageAll := principalHasAny(principal, domain.CapabilityTenantRead, domain.CapabilityCreditAdjust, domain.CapabilityPolicyManage)
	requesterFilter := ""
	if scope == "own" || !canManageAll {
		requesterFilter = principal.UserID
	}

	res, err := h.store.List(r.Context(), principal.TenantID, requesterFilter, statusFilter, page, pageSize)
	if err != nil {
		writeTopupJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		return
	}
	writeTopupJSON(w, http.StatusOK, res)
}

func (h *topupHandler) handleCreate(w http.ResponseWriter, r *http.Request, principal identitysdk.Principal) {
	var body struct {
		PolicyID            string `json:"policy_id"`
		ScopeType           string `json:"scope_type"`
		SubjectID           string `json:"subject_id"`
		TargetPeriod        string `json:"target_period"`
		RequestedDeltaUnits int64  `json:"requested_delta_units"`
		Reason              string `json:"reason"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeTopupJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid_json"})
		return
	}
	canManageAll := principalHasAny(principal, domain.CapabilityCreditAdjust, domain.CapabilityPolicyManage)
	scopeType := strings.TrimSpace(body.ScopeType)
	subjectID := strings.TrimSpace(body.SubjectID)
	if !canManageAll {
		scopeType = string(domain.ScopeUser)
		subjectID = principal.UserID
	}
	rec, err := h.store.Create(r.Context(), ledgerbindings.CreateTopupInput{
		TenantID:            principal.TenantID,
		RequesterID:         principal.UserID,
		PolicyID:            body.PolicyID,
		ScopeType:           scopeType,
		SubjectID:           subjectID,
		TargetPeriod:        body.TargetPeriod,
		RequestedDeltaUnits: body.RequestedDeltaUnits,
		Reason:              body.Reason,
	})
	if err != nil {
		status := http.StatusInternalServerError
		if errors.Is(err, domain.ErrInvalid) {
			status = http.StatusBadRequest
		}
		writeTopupJSON(w, status, map[string]string{"error": err.Error()})
		return
	}
	writeTopupJSON(w, http.StatusCreated, rec)
}

func (h *topupHandler) handleReview(w http.ResponseWriter, r *http.Request, principal identitysdk.Principal, requestID string) {
	if !principalHasAny(principal, domain.CapabilityCreditAdjust, domain.CapabilityPolicyManage) {
		writeTopupJSON(w, http.StatusForbidden, map[string]string{"error": "permission_denied"})
		return
	}
	var body struct {
		Decision          string `json:"decision"`
		ReviewNote        string `json:"review_note"`
		PolicyID          string `json:"policy_id"`
		CurrentPeriod     string `json:"current_period"`
		ConfirmCrossCycle bool   `json:"confirm_cross_cycle"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeTopupJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid_json"})
		return
	}
	mgmtPrincipal := domain.ManagementPrincipal{
		TenantID:              principal.TenantID,
		SubjectID:             principal.UserID,
		AuthorizationRevision: principal.AuthorizationRevision,
		Capabilities: map[string]struct{}{
			domain.CapabilityCreditAdjust: {},
		},
	}
	rec, err := h.store.Review(r.Context(), ledgerbindings.ReviewTopupInput{
		TenantID:          principal.TenantID,
		RequestID:         requestID,
		ReviewerID:        principal.UserID,
		Decision:          body.Decision,
		ReviewNote:        body.ReviewNote,
		CurrentPeriod:     body.CurrentPeriod,
		ConfirmCrossCycle: body.ConfirmCrossCycle,
		CreditFn: func(ctx context.Context, req ledgerbindings.TopupRequestRecord) (string, error) {
			policyID := strings.TrimSpace(body.PolicyID)
			if policyID == "" {
				policyID = strings.TrimSpace(req.PolicyID)
			}
			if policyID == "" {
				return "", domain.ErrNotConfigured
			}
			adjID := "topup:" + req.RequestID
			reason := "topup approved: " + req.Reason
			if len(reason) > 200 {
				reason = reason[:200]
			}
			adj, _, adjErr := h.adjuster.AdjustCredits(ctx, mgmtPrincipal, domain.AdjustCreditsCommand{
				AdjustmentID:     adjID,
				PolicyID:         policyID,
				CreditDeltaUnits: req.RequestedDeltaUnits,
				Reason:           reason,
			})
			if adjErr != nil {
				return "", adjErr
			}
			return adj.AdjustmentID, nil
		},
	})
	if err != nil {
		switch {
		case errors.Is(err, domain.ErrInvalid):
			writeTopupJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
		case errors.Is(err, domain.ErrForbidden):
			writeTopupJSON(w, http.StatusForbidden, map[string]string{"error": "self_approval_forbidden"})
		case errors.Is(err, domain.ErrNotFound):
			writeTopupJSON(w, http.StatusNotFound, map[string]string{"error": "not_found"})
		case errors.Is(err, domain.ErrConflict):
			writeTopupJSON(w, http.StatusConflict, map[string]string{"error": err.Error()})
		default:
			writeTopupJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		}
		return
	}
	writeTopupJSON(w, http.StatusOK, rec)
}

func (h *topupHandler) handleZeroUsage(w http.ResponseWriter, r *http.Request, principal identitysdk.Principal) {
	if !principalHasAny(principal, domain.CapabilityOwnRead, domain.CapabilityTenantRead, domain.CapabilityPolicyManage) {
		writeTopupJSON(w, http.StatusForbidden, map[string]string{"error": "permission_denied"})
		return
	}
	var orgIDs []string
	if strings.TrimSpace(principal.OrgID) != "" {
		orgIDs = append(orgIDs, strings.TrimSpace(principal.OrgID))
	}
	for _, id := range principal.OrgScopeIDs {
		if trimmed := strings.TrimSpace(id); trimmed != "" {
			orgIDs = append(orgIDs, trimmed)
		}
	}
	var roles []string
	if strings.TrimSpace(principal.RoleKey) != "" {
		roles = append(roles, strings.TrimSpace(principal.RoleKey))
	}
	for _, role := range principal.Roles {
		if key := strings.TrimSpace(role.Key); key != "" {
			roles = append(roles, key)
		}
	}
	members := []domain.QuotaMemberContext{{
		TenantID:    principal.TenantID,
		UserID:      principal.UserID,
		DisplayName: principal.User.Name,
		OrgIDs:      orgIDs,
		Roles:       roles,
	}}
	period := strings.TrimSpace(r.URL.Query().Get("period"))
	rows, err := h.store.QueryZeroUsageAccounts(r.Context(), principal.TenantID, period, members)
	if err != nil {
		writeTopupJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		return
	}
	writeTopupJSON(w, http.StatusOK, map[string]any{"items": rows, "total": len(rows)})
}

func principalHasAny(principal identitysdk.Principal, caps ...string) bool {
	for _, cap := range caps {
		if principal.HasPermission(cap) {
			return true
		}
	}
	return false
}

func writeTopupJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

package httpapi

import (
	"context"
	"encoding/csv"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/domainry/domainry-usage/internal/persistence"
	"github.com/domainry/domainry-usage/internal/service"
	"github.com/domainry/domainry-usage/internal/serviceauth"
	usage "github.com/domainry/domainry-usage/sdk"
)

type Handler struct {
	service *service.Service
	auth    *serviceauth.Registry
	ready   func(context.Context) error
	mux     *http.ServeMux
}

func New(app *service.Service, auth *serviceauth.Registry, ready func(context.Context) error) http.Handler {
	handler := &Handler{service: app, auth: auth, ready: ready, mux: http.NewServeMux()}
	handler.mux.HandleFunc("GET /live", handler.live)
	handler.mux.HandleFunc("GET /ready", handler.readiness)
	handler.mux.HandleFunc("GET /v1/budgets", handler.authorize(serviceauth.OperationRead, handler.listBudgets))
	handler.mux.HandleFunc("POST /v1/budgets", handler.authorize(serviceauth.OperationWrite, handler.createBudget))
	handler.mux.HandleFunc("PUT /v1/budgets/{budgetID}", handler.authorize(serviceauth.OperationWrite, handler.updateBudget))
	handler.mux.HandleFunc("POST /v1/budgets/{budgetID}/status", handler.authorize(serviceauth.OperationWrite, handler.setBudgetStatus))
	handler.mux.HandleFunc("POST /v1/runtime-grants", handler.authorize(serviceauth.OperationGrant, handler.issueRuntimeGrant))
	handler.mux.HandleFunc("POST /v1/quota-reservations", handler.authorize(serviceauth.OperationReserve, handler.reserve))
	handler.mux.HandleFunc("POST /v1/quota-reservations/commit", handler.authorize(serviceauth.OperationSettle, handler.commit))
	handler.mux.HandleFunc("POST /v1/quota-reservations/release", handler.authorize(serviceauth.OperationSettle, handler.release))
	handler.mux.HandleFunc("GET /v1/usage-ledger", handler.authorize(serviceauth.OperationRead, handler.listLedger))
	handler.mux.HandleFunc("GET /v1/usage-analytics", handler.authorize(serviceauth.OperationRead, handler.usageAnalytics))
	handler.mux.HandleFunc("GET /v1/usage-ledger/export", handler.authorize(serviceauth.OperationRead, handler.exportLedger))
	return handler
}

func (h *Handler) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	response.Header().Set("Cache-Control", "no-store")
	response.Header().Set("X-Content-Type-Options", "nosniff")
	h.mux.ServeHTTP(response, request)
}

func (h *Handler) live(response http.ResponseWriter, _ *http.Request) {
	writeJSON(response, http.StatusOK, map[string]string{"status": "live", "contract": usage.ContractVersion})
}

func (h *Handler) readiness(response http.ResponseWriter, request *http.Request) {
	if h.ready == nil || h.ready(request.Context()) != nil {
		writeError(response, http.StatusServiceUnavailable, "not_ready")
		return
	}
	writeJSON(response, http.StatusOK, map[string]string{"status": "ready", "contract": usage.ContractVersion})
}

func (h *Handler) listBudgets(response http.ResponseWriter, request *http.Request, _ serviceauth.Principal) {
	page, err := h.service.ListBudgets(request.Context(), request.URL.Query().Get("tenant_id"))
	writeResult(response, http.StatusOK, page, false, err)
}

func (h *Handler) createBudget(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input usage.BudgetWriteRequest
	if !decode(response, request, &input) {
		return
	}
	budget, replayed, err := h.service.CreateBudget(request.Context(), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	writeResult(response, http.StatusCreated, budget, replayed, err)
}

func (h *Handler) updateBudget(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input usage.BudgetWriteRequest
	if !decode(response, request, &input) {
		return
	}
	budget, replayed, err := h.service.UpdateBudget(request.Context(), request.PathValue("budgetID"), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	writeResult(response, http.StatusOK, budget, replayed, err)
}

func (h *Handler) setBudgetStatus(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input usage.BudgetStatusRequest
	if !decode(response, request, &input) {
		return
	}
	budget, replayed, err := h.service.SetBudgetStatus(request.Context(), request.PathValue("budgetID"), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	writeResult(response, http.StatusOK, budget, replayed, err)
}

func (h *Handler) reserve(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input usage.ReserveRequest
	if !decode(response, request, &input) {
		return
	}
	if principal.RuntimeGrant != nil {
		input.TenantID = principal.RuntimeGrant.TenantID
		input.Scope = principal.RuntimeGrant.Scope
	}
	decision, replayed, err := h.service.Reserve(request.Context(), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	writeResult(response, http.StatusCreated, decision, replayed, err)
}

func (h *Handler) issueRuntimeGrant(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input usage.RuntimeGrantRequest
	if !decode(response, request, &input) {
		return
	}
	grant, replayed, err := h.service.IssueRuntimeGrant(request.Context(), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	writeResult(response, http.StatusCreated, grant, replayed, err)
}

func (h *Handler) commit(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input usage.CommitRequest
	if !decode(response, request, &input) {
		return
	}
	event, replayed, err := h.service.Commit(request.Context(), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	writeResult(response, http.StatusCreated, event, replayed, err)
}

func (h *Handler) release(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input usage.ReleaseRequest
	if !decode(response, request, &input) {
		return
	}
	reservation, replayed, err := h.service.Release(request.Context(), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	writeResult(response, http.StatusOK, reservation, replayed, err)
}

func (h *Handler) listLedger(response http.ResponseWriter, request *http.Request, _ serviceauth.Principal) {
	limit := 100
	if value := strings.TrimSpace(request.URL.Query().Get("limit")); value != "" {
		parsed, err := strconv.Atoi(value)
		if err != nil {
			writeError(response, http.StatusBadRequest, "invalid_limit")
			return
		}
		limit = parsed
	}
	page, err := h.service.ListLedger(request.Context(), request.URL.Query().Get("tenant_id"), limit)
	writeResult(response, http.StatusOK, page, false, err)
}

func (h *Handler) usageAnalytics(response http.ResponseWriter, request *http.Request, _ serviceauth.Principal) {
	result, err := h.service.Analytics(request.Context(), request.URL.Query().Get("tenant_id"))
	writeResult(response, http.StatusOK, result, false, err)
}

func (h *Handler) exportLedger(response http.ResponseWriter, request *http.Request, _ serviceauth.Principal) {
	now := time.Now().UTC()
	from := time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, time.UTC)
	to := now.Add(time.Nanosecond)
	var err error
	if value := strings.TrimSpace(request.URL.Query().Get("from")); value != "" {
		from, err = time.Parse(time.RFC3339, value)
		if err != nil {
			writeError(response, http.StatusBadRequest, "invalid_from")
			return
		}
	}
	if value := strings.TrimSpace(request.URL.Query().Get("to")); value != "" {
		to, err = time.Parse(time.RFC3339, value)
		if err != nil {
			writeError(response, http.StatusBadRequest, "invalid_to")
			return
		}
	}
	items, err := h.service.LedgerExport(request.Context(), request.URL.Query().Get("tenant_id"), from, to)
	if err != nil {
		writeServiceError(response, err)
		return
	}
	response.Header().Set("Content-Type", "text/csv; charset=utf-8")
	response.Header().Set("Content-Disposition", `attachment; filename="domainry-usage-ledger.csv"`)
	response.WriteHeader(http.StatusOK)
	writer := csv.NewWriter(response)
	_ = writer.Write([]string{"event_id", "occurred_at", "organization_id", "user_id", "role", "workspace_id", "model_id", "session_id", "run_id", "input_tokens", "output_tokens", "cost_micros", "reservation_id", "recorded_at"})
	for _, item := range items {
		_ = writer.Write([]string{item.EventID, item.OccurredAt.Format(time.RFC3339Nano), item.Scope.OrganizationID, item.Scope.UserID, item.Scope.Role, item.Scope.WorkspaceID, item.Scope.ModelID, item.SessionID, item.RunID, strconv.FormatInt(item.InputTokens, 10), strconv.FormatInt(item.OutputTokens, 10), strconv.FormatInt(item.CostMicros, 10), item.ReservationID, item.RecordedAt.Format(time.RFC3339Nano)})
	}
	writer.Flush()
}

type authorizedHandler func(http.ResponseWriter, *http.Request, serviceauth.Principal)

func (h *Handler) authorize(operation serviceauth.Operation, next authorizedHandler) http.HandlerFunc {
	return func(response http.ResponseWriter, request *http.Request) {
		token := strings.TrimSpace(strings.TrimPrefix(request.Header.Get("Authorization"), "Bearer "))
		principal, ok := h.auth.Authenticate(token, operation)
		if !ok {
			principal, ok = h.auth.AuthenticateRuntime(token, operation)
		}
		if !ok {
			response.Header().Set("WWW-Authenticate", "Bearer")
			writeError(response, http.StatusUnauthorized, "unauthorized")
			return
		}
		next(response, request, principal)
	}
}

func decode(response http.ResponseWriter, request *http.Request, target any) bool {
	decoder := json.NewDecoder(io.LimitReader(request.Body, 1<<20))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(target); err != nil {
		writeError(response, http.StatusBadRequest, "invalid_json")
		return false
	}
	if err := decoder.Decode(&struct{}{}); !errors.Is(err, io.EOF) {
		writeError(response, http.StatusBadRequest, "invalid_json")
		return false
	}
	return true
}

func writeResult(response http.ResponseWriter, status int, value any, replayed bool, err error) {
	if err != nil {
		writeServiceError(response, err)
		return
	}
	if replayed {
		response.Header().Set("Idempotency-Replayed", "true")
	}
	writeJSON(response, status, value)
}

func writeServiceError(response http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, service.ErrInvalid):
		writeError(response, http.StatusBadRequest, "invalid_request")
	case errors.Is(err, persistence.ErrNotFound):
		writeError(response, http.StatusNotFound, "not_found")
	case errors.Is(err, persistence.ErrConflict):
		writeError(response, http.StatusConflict, "conflict")
	default:
		writeError(response, http.StatusInternalServerError, "internal_error")
	}
}

func writeError(response http.ResponseWriter, status int, code string) {
	writeJSON(response, status, map[string]string{"error": code})
}

func writeJSON(response http.ResponseWriter, status int, value any) {
	response.Header().Set("Content-Type", "application/json")
	response.WriteHeader(status)
	_ = json.NewEncoder(response).Encode(value)
}

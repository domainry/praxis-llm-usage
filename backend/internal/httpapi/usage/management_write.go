package usage

import (
	"math"
	"net/http"
	"strconv"
	"strings"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	"github.com/domainry/praxis-protocol/go/v9/managementhttp"
)

// MaxPolicyBaseCreditUnits caps a single policy's base allowance so typos such as
// 999999999999999 cannot silently create an effectively unlimited quota.
const MaxPolicyBaseCreditUnits int64 = 1_000_000_000_000

type createPolicyRequest struct {
	PolicyID        string           `json:"policy_id"`
	ScopeType       domain.ScopeType `json:"scope_type"`
	SubjectID       string           `json:"subject_id"`
	Period          string           `json:"period"`
	AlertThresholds string           `json:"alert_thresholds,omitempty"`
	BaseCreditUnits int64            `json:"base_credit_units"`
}

type updatePolicyRequest struct {
	PolicyID        string `json:"policy_id"`
	AlertThresholds string `json:"alert_thresholds,omitempty"`
	BaseCreditUnits int64  `json:"base_credit_units"`
	Status          string `json:"status"`
}

type adjustCreditsRequest struct {
	AdjustmentID     string `json:"adjustment_id"`
	PolicyID         string `json:"policy_id"`
	CreditDeltaUnits int64  `json:"credit_delta_units"`
	Reason           string `json:"reason"`
}

type policyWriteResponse struct {
	PolicyID        string           `json:"policy_id"`
	ScopeType       domain.ScopeType `json:"scope_type"`
	SubjectID       string           `json:"subject_id,omitempty"`
	Period          string           `json:"period"`
	AlertThresholds string           `json:"alert_thresholds,omitempty"`
	BaseCreditUnits int64            `json:"base_credit_units"`
	Status          string           `json:"status"`
	Revision        int64            `json:"revision"`
	Replayed        bool             `json:"replayed"`
}

type creditAdjustmentResponse struct {
	AdjustmentID         string           `json:"adjustment_id"`
	AccountID            string           `json:"account_id"`
	PolicyID             string           `json:"policy_id"`
	PolicyRevision       int64            `json:"policy_revision"`
	ScopeType            domain.ScopeType `json:"scope_type"`
	SubjectID            string           `json:"subject_id,omitempty"`
	PeriodStartMS        int64            `json:"period_start_ms"`
	PeriodEndMS          int64            `json:"period_end_ms"`
	CreditDeltaUnits     int64            `json:"credit_delta_units"`
	AdjustedCreditUnits  int64            `json:"adjusted_credit_units"`
	ConsumedCreditUnits  int64            `json:"consumed_credit_units"`
	RemainingCreditUnits int64            `json:"remaining_credit_units"`
	Reason               string           `json:"reason"`
	CreatedAtMS          int64            `json:"created_at_ms"`
	Replayed             bool             `json:"replayed"`
}

func (handler *managementHandler) serveWrite(
	response http.ResponseWriter,
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
) {
	switch policy.Resource {
	case "policy_create":
		handler.serveCreatePolicy(response, request, policy, principal)
	case "policy_update":
		handler.serveUpdatePolicy(response, request, policy, principal)
	case "credit_adjust":
		handler.serveAdjustCredits(response, request, policy, principal)
	default:
		writeManagementError(response, http.StatusNotFound, "not_found")
	}
}

func (handler *managementHandler) serveCreatePolicy(
	response http.ResponseWriter,
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
) {
	var input createPolicyRequest
	if !handler.decodeManagementInput(request, policy, principal, &input) {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	if input.BaseCreditUnits > MaxPolicyBaseCreditUnits {
		writeManagementError(response, http.StatusBadRequest, "base_credit_units_too_large")
		return
	}
	candidate := domain.Policy{
		PolicyID: input.PolicyID, TenantID: principal.TenantID, ScopeType: input.ScopeType,
		SubjectID: input.SubjectID, Period: input.Period, BaseCreditUnits: input.BaseCreditUnits, AlertThresholds: input.AlertThresholds,
		Status: "active", Revision: 1,
	}
	if request.Header.Get("Idempotency-Key") != input.PolicyID || candidate.Validate() != nil {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	if !handler.checkWebhook(response, principal, input.AlertThresholds) {
		return
	}
	result, replayed, err := handler.application.CreatePolicy(request.Context(), principal, domain.CreatePolicyCommand{
		PolicyID: input.PolicyID, ScopeType: input.ScopeType, SubjectID: input.SubjectID,
		Period: input.Period, BaseCreditUnits: input.BaseCreditUnits, AlertThresholds: input.AlertThresholds,
	})
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	status := http.StatusCreated
	if replayed {
		status = http.StatusOK
	}
	writeVersionedManagementJSON(response, status, newPolicyWriteResponse(result, replayed), result.Revision, replayed)
}

func (handler *managementHandler) serveUpdatePolicy(
	response http.ResponseWriter,
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
) {
	var input updatePolicyRequest
	expectedRevision, revisionErr := expectedPolicyRevision(request)
	if revisionErr != nil || !handler.decodeManagementInput(request, policy, principal, &input) || !domain.ValidIdentity(input.PolicyID) ||
		!domain.ValidThresholds(input.AlertThresholds) || input.BaseCreditUnits < 1 || input.Status != "active" && input.Status != "disabled" ||
		request.Header.Get("Idempotency-Key") != input.PolicyID+":revision:"+strconv.FormatInt(expectedRevision, 10) {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	if input.BaseCreditUnits > MaxPolicyBaseCreditUnits {
		writeManagementError(response, http.StatusBadRequest, "base_credit_units_too_large")
		return
	}
	if input.Status == "active" && !handler.checkWebhook(response, principal, input.AlertThresholds) {
		return
	}
	result, replayed, err := handler.application.UpdatePolicy(request.Context(), principal, domain.UpdatePolicyCommand{
		PolicyID: input.PolicyID, ExpectedRevision: expectedRevision,
		BaseCreditUnits: input.BaseCreditUnits, AlertThresholds: input.AlertThresholds, Status: input.Status,
	})
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	writeVersionedManagementJSON(response, http.StatusOK, newPolicyWriteResponse(result, replayed), result.Revision, replayed)
}

func expectedPolicyRevision(request *http.Request) (int64, error) {
	values := request.Header.Values("If-Match")
	if len(values) != 1 {
		return 0, domain.ErrInvalid
	}
	raw := strings.TrimSpace(values[0])
	if len(raw) < 3 || raw[0] != '"' || raw[len(raw)-1] != '"' {
		return 0, domain.ErrInvalid
	}
	token := raw[1 : len(raw)-1]
	value, err := strconv.ParseInt(token, 10, 64)
	if err != nil || value < 1 || value == math.MaxInt64 || strconv.FormatInt(value, 10) != token {
		return 0, domain.ErrInvalid
	}
	return value, nil
}

func revisionETag(revision int64) string {
	return `"` + strconv.FormatInt(revision, 10) + `"`
}

func (handler *managementHandler) serveAdjustCredits(
	response http.ResponseWriter,
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
) {
	var input adjustCreditsRequest
	if !handler.decodeManagementInput(request, policy, principal, &input) || !domain.ValidIdentity(input.AdjustmentID) ||
		!domain.ValidIdentity(input.PolicyID) || input.CreditDeltaUnits == 0 || !domain.ValidReason(input.Reason) ||
		request.Header.Get("Idempotency-Key") != input.AdjustmentID {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	result, replayed, err := handler.application.AdjustCredits(request.Context(), principal, domain.AdjustCreditsCommand{
		AdjustmentID: input.AdjustmentID, PolicyID: input.PolicyID,
		CreditDeltaUnits: input.CreditDeltaUnits, Reason: input.Reason,
	})
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	status := http.StatusCreated
	if replayed {
		status = http.StatusOK
	}
	writeManagementJSON(response, status, creditAdjustmentResponse{
		AdjustmentID: result.AdjustmentID, AccountID: result.AccountID, PolicyID: result.PolicyID,
		PolicyRevision: result.PolicyRevision, ScopeType: result.ScopeType, SubjectID: result.SubjectID,
		PeriodStartMS: result.PeriodStart.UnixMilli(), PeriodEndMS: result.PeriodEnd.UnixMilli(),
		CreditDeltaUnits: result.CreditDeltaUnits, AdjustedCreditUnits: result.AdjustedCreditUnits,
		ConsumedCreditUnits: result.ConsumedCreditUnits, RemainingCreditUnits: result.RemainingCreditUnits,
		Reason: result.Reason, CreatedAtMS: result.CreatedAt.UnixMilli(), Replayed: replayed,
	})
}

func newPolicyWriteResponse(value domain.Policy, replayed bool) policyWriteResponse {
	return policyWriteResponse{
		PolicyID: value.PolicyID, ScopeType: value.ScopeType, SubjectID: value.SubjectID,
		Period: value.Period, BaseCreditUnits: value.BaseCreditUnits, AlertThresholds: value.AlertThresholds,
		Status: value.Status, Revision: value.Revision, Replayed: replayed,
	}
}

func (handler *managementHandler) decodeManagementInput(
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
	target any,
) bool {
	if err := managementhttp.DecodeStrictJSON(request, policy.ManagementEndpointSecurityPolicy, target); err != nil {
		handler.auditRejection(request, policy, principal, "content_contract_invalid")
		return false
	}
	return true
}

func (handler *managementHandler) checkWebhook(w http.ResponseWriter, p domain.ManagementPrincipal, value string) bool {
	if value == "" || handler.webhookConfigured != nil && handler.webhookConfigured(p.TenantID) {
		return true
	}
	writeManagementError(w, http.StatusUnprocessableEntity, "webhook_unconfigured")
	return false
}

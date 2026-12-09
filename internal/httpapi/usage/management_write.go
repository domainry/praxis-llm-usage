package usage

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"strconv"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
)

type createPolicyRequest struct {
	PolicyID        string           `json:"policy_id"`
	ScopeType       domain.ScopeType `json:"scope_type"`
	SubjectID       string           `json:"subject_id"`
	Period          string           `json:"period"`
	BaseCreditUnits int64            `json:"base_credit_units"`
}

type updatePolicyRequest struct {
	PolicyID         string `json:"policy_id"`
	ExpectedRevision int64  `json:"expected_revision"`
	BaseCreditUnits  int64  `json:"base_credit_units"`
	Status           string `json:"status"`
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
	if !decodeManagementJSON(response, request, policy.BodyLimit, &input) {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	candidate := domain.Policy{
		PolicyID: input.PolicyID, TenantID: principal.TenantID, ScopeType: input.ScopeType,
		SubjectID: input.SubjectID, Period: input.Period, BaseCreditUnits: input.BaseCreditUnits,
		Status: "active", Revision: 1,
	}
	if request.Header.Get("Idempotency-Key") != input.PolicyID || candidate.Validate() != nil {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	result, replayed, err := handler.application.CreatePolicy(request.Context(), principal, handlers.CreatePolicyCommand{
		PolicyID: input.PolicyID, ScopeType: input.ScopeType, SubjectID: input.SubjectID,
		Period: input.Period, BaseCreditUnits: input.BaseCreditUnits,
	})
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	status := http.StatusCreated
	if replayed {
		status = http.StatusOK
	}
	writeManagementJSON(response, status, newPolicyWriteResponse(result, replayed))
}

func (handler *managementHandler) serveUpdatePolicy(
	response http.ResponseWriter,
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
) {
	var input updatePolicyRequest
	if !decodeManagementJSON(response, request, policy.BodyLimit, &input) || !domain.ValidIdentity(input.PolicyID) ||
		input.ExpectedRevision < 1 || input.BaseCreditUnits < 1 || input.Status != "active" && input.Status != "disabled" ||
		request.Header.Get("Idempotency-Key") != input.PolicyID+":revision:"+strconv.FormatInt(input.ExpectedRevision, 10) {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	result, replayed, err := handler.application.UpdatePolicy(request.Context(), principal, handlers.UpdatePolicyCommand{
		PolicyID: input.PolicyID, ExpectedRevision: input.ExpectedRevision,
		BaseCreditUnits: input.BaseCreditUnits, Status: input.Status,
	})
	if err != nil {
		writeManagementDomainError(response, err)
		return
	}
	writeManagementJSON(response, http.StatusOK, newPolicyWriteResponse(result, replayed))
}

func (handler *managementHandler) serveAdjustCredits(
	response http.ResponseWriter,
	request *http.Request,
	policy ManagementEndpointPolicy,
	principal domain.ManagementPrincipal,
) {
	var input adjustCreditsRequest
	if !decodeManagementJSON(response, request, policy.BodyLimit, &input) || !domain.ValidIdentity(input.AdjustmentID) ||
		!domain.ValidIdentity(input.PolicyID) || input.CreditDeltaUnits == 0 || !domain.ValidReason(input.Reason) ||
		request.Header.Get("Idempotency-Key") != input.AdjustmentID {
		writeManagementError(response, http.StatusBadRequest, "invalid_request")
		return
	}
	result, replayed, err := handler.application.AdjustCredits(request.Context(), principal, handlers.AdjustCreditsCommand{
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
		Period: value.Period, BaseCreditUnits: value.BaseCreditUnits,
		Status: value.Status, Revision: value.Revision, Replayed: replayed,
	}
}

func decodeManagementJSON(response http.ResponseWriter, request *http.Request, limit int64, target any) bool {
	request.Body = http.MaxBytesReader(response, request.Body, limit)
	content, err := io.ReadAll(request.Body)
	if err != nil || len(content) == 0 || rejectDuplicateJSONNames(content) != nil {
		return false
	}
	decoder := json.NewDecoder(bytes.NewReader(content))
	decoder.DisallowUnknownFields()
	return decoder.Decode(target) == nil && decoder.Decode(&struct{}{}) == io.EOF
}

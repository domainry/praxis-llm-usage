package usage

import (
	"net/http"

	"github.com/domainry/domainry-foundation/httpresponse"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

type overviewResponse struct {
	Scope   domain.DataScopeKind   `json:"scope"`
	FromMS  int64                  `json:"from_ms"`
	ToMS    int64                  `json:"to_ms"`
	Balance balanceResponse        `json:"balance"`
	Usage   usageAggregateResponse `json:"usage"`
}

type balanceResponse struct {
	AccountCount         int64 `json:"account_count"`
	BaseCreditUnits      int64 `json:"base_credit_units"`
	AdjustedCreditUnits  int64 `json:"adjusted_credit_units"`
	AvailableCreditUnits int64 `json:"available_credit_units"`
	ConsumedCreditUnits  int64 `json:"consumed_credit_units"`
	RemainingCreditUnits int64 `json:"remaining_credit_units"`
}

type usageAggregateResponse struct {
	InvocationCount    int64  `json:"invocation_count"`
	InputTokens        int64  `json:"input_tokens"`
	OutputTokens       int64  `json:"output_tokens"`
	CacheReadTokens    int64  `json:"cache_read_tokens"`
	CacheWriteTokens   int64  `json:"cache_write_tokens"`
	ChargedCreditUnits int64  `json:"charged_credit_units"`
	ProviderCostMicros *int64 `json:"provider_cost_micros,omitempty"`
}

func newOverviewResponse(scope domain.DataScopeKind, value domain.UsageOverview) overviewResponse {
	usage := usageAggregateResponse{
		InvocationCount:    value.Aggregate.InvocationCount,
		InputTokens:        value.Aggregate.InputTokens,
		OutputTokens:       value.Aggregate.OutputTokens,
		CacheReadTokens:    value.Aggregate.CacheReadTokens,
		CacheWriteTokens:   value.Aggregate.CacheWriteTokens,
		ChargedCreditUnits: value.Aggregate.ChargedCreditUnits,
	}
	if scope == domain.DataScopeTenant {
		usage.ProviderCostMicros = &value.Aggregate.ProviderCostMicros
	}
	return overviewResponse{
		Scope:  scope,
		FromMS: value.Range.From.UnixMilli(),
		ToMS:   value.Range.To.UnixMilli(),
		Balance: balanceResponse{
			AccountCount:         value.Balance.AccountCount,
			BaseCreditUnits:      value.Balance.BaseCreditUnits,
			AdjustedCreditUnits:  value.Balance.AdjustedCreditUnits,
			AvailableCreditUnits: value.Balance.AvailableCreditUnits,
			ConsumedCreditUnits:  value.Balance.ConsumedCreditUnits,
			RemainingCreditUnits: value.Balance.RemainingCreditUnits,
		},
		Usage: usage,
	}
}

type invocationListResponse struct {
	Scope      domain.DataScopeKind `json:"scope"`
	Items      []invocationResponse `json:"items"`
	NextCursor string               `json:"next_cursor,omitempty"`
}

type invocationResponse struct {
	InvocationID       string         `json:"invocation_id"`
	RequestID          string         `json:"request_id"`
	UserID             string         `json:"user_id,omitempty"`
	RouteKey           string         `json:"route_key"`
	Protocol           string         `json:"protocol"`
	Provider           string         `json:"provider"`
	ProviderModel      string         `json:"provider_model"`
	Outcome            string         `json:"outcome"`
	ReachedProvider    bool           `json:"reached_provider"`
	UsageSource        string         `json:"usage_source"`
	UsageTrusted       bool           `json:"usage_trusted"`
	Tokens             tokensResponse `json:"tokens"`
	ChargedCreditUnits int64          `json:"charged_credit_units"`
	ProviderCostMicros *int64         `json:"provider_cost_micros,omitempty"`
	OccurredAtMS       int64          `json:"occurred_at_ms"`
	RecordedAtMS       int64          `json:"recorded_at_ms"`
}

type tokensResponse struct {
	Input      int64 `json:"input"`
	Output     int64 `json:"output"`
	CacheRead  int64 `json:"cache_read"`
	CacheWrite int64 `json:"cache_write"`
}

func newTokensResponse(value domain.TokenUsage) tokensResponse {
	return tokensResponse{
		Input: value.Input, Output: value.Output,
		CacheRead: value.CacheRead, CacheWrite: value.CacheWrite,
	}
}

func newInvocationListResponse(scope domain.DataScopeKind, value domain.TimeRange, result domain.InvocationList) (invocationListResponse, error) {
	response := invocationListResponse{Scope: scope, Items: make([]invocationResponse, 0, len(result.Items))}
	for _, item := range result.Items {
		projection := invocationResponse{
			InvocationID: item.InvocationID, RequestID: item.RequestID, RouteKey: item.RouteKey,
			Protocol: item.Protocol, Provider: item.Provider, ProviderModel: item.ProviderModel,
			Outcome: item.Outcome, ReachedProvider: item.ReachedProvider, UsageSource: item.UsageSource,
			UsageTrusted: item.UsageTrusted, Tokens: newTokensResponse(item.Tokens),
			ChargedCreditUnits: item.ChargedCreditUnits,
			OccurredAtMS:       item.OccurredAt.UnixMilli(), RecordedAtMS: item.RecordedAt.UnixMilli(),
		}
		if scope == domain.DataScopeTenant {
			projection.UserID = item.UserID
			projection.ProviderCostMicros = &item.ProviderCostMicros
		}
		response.Items = append(response.Items, projection)
	}
	if !result.NextBeforeAt.IsZero() {
		cursor, err := encodeManagementCursor(scope, "invocations", value, result.NextBeforeAt, result.NextBeforeID)
		if err != nil {
			return invocationListResponse{}, err
		}
		response.NextCursor = cursor
	}
	return response, nil
}

type ledgerListResponse struct {
	Scope      domain.DataScopeKind `json:"scope"`
	Items      []ledgerResponse     `json:"items"`
	NextCursor string               `json:"next_cursor,omitempty"`
}

type ledgerResponse struct {
	EntryID             string `json:"entry_id"`
	AccountID           string `json:"account_id"`
	ReferenceID         string `json:"reference_id"`
	EntryType           string `json:"entry_type"`
	CreditDeltaUnits    int64  `json:"credit_delta_units"`
	ConsumedAfterUnits  int64  `json:"consumed_after_units"`
	RemainingAfterUnits int64  `json:"remaining_after_units"`
	CreatedAtMS         int64  `json:"created_at_ms"`
}

func newLedgerListResponse(scope domain.DataScopeKind, value domain.TimeRange, result domain.LedgerList) (ledgerListResponse, error) {
	response := ledgerListResponse{Scope: scope, Items: make([]ledgerResponse, 0, len(result.Items))}
	for _, item := range result.Items {
		response.Items = append(response.Items, ledgerResponse{
			EntryID: item.EntryID, AccountID: item.AccountID, ReferenceID: item.ReferenceID,
			EntryType: item.EntryType, CreditDeltaUnits: item.CreditDeltaUnits,
			ConsumedAfterUnits: item.ConsumedAfterUnits, RemainingAfterUnits: item.RemainingAfterUnits,
			CreatedAtMS: item.CreatedAt.UnixMilli(),
		})
	}
	if !result.NextBeforeAt.IsZero() {
		cursor, err := encodeManagementCursor(scope, "ledger", value, result.NextBeforeAt, result.NextBeforeID)
		if err != nil {
			return ledgerListResponse{}, err
		}
		response.NextCursor = cursor
	}
	return response, nil
}

type policyListResponse struct {
	Items      []policyResponse `json:"items"`
	NextCursor string           `json:"next_cursor,omitempty"`
}

type policyResponse struct {
	PolicyID        string           `json:"policy_id"`
	ScopeType       domain.ScopeType `json:"scope_type"`
	SubjectID       string           `json:"subject_id,omitempty"`
	Period          string           `json:"period"`
	BaseCreditUnits int64            `json:"base_credit_units"`
	Status          string           `json:"status"`
	Revision        int64            `json:"revision"`
}

func newPolicyListResponse(result domain.PolicyList) (policyListResponse, error) {
	response := policyListResponse{Items: make([]policyResponse, 0, len(result.Items))}
	for _, policy := range result.Items {
		if policy.Validate() != nil {
			return policyListResponse{}, domain.ErrConflict
		}
		response.Items = append(response.Items, policyResponse{
			PolicyID: policy.PolicyID, ScopeType: policy.ScopeType, SubjectID: policy.SubjectID,
			Period: policy.Period, BaseCreditUnits: policy.BaseCreditUnits,
			Status: policy.Status, Revision: policy.Revision,
		})
	}
	if result.NextAfterID != "" {
		cursor, err := encodePolicyCursor(result.NextAfterID)
		if err != nil {
			return policyListResponse{}, err
		}
		response.NextCursor = cursor
	}
	return response, nil
}

func writeManagementError(response http.ResponseWriter, status int, code string) {
	httpresponse.WriteError(response, nil, httpresponse.Failure{Status: status, Code: "usage." + code, Message: code})
}

func writeManagementJSON(response http.ResponseWriter, status int, value any) {
	httpresponse.WriteJSON(response, status, value)
}

func writeVersionedManagementJSON(response http.ResponseWriter, status int, value any, revision int64, replayed bool) {
	if revision < 1 {
		writeManagementError(response, http.StatusServiceUnavailable, "unavailable")
		return
	}
	response.Header().Set("ETag", revisionETag(revision))
	response.Header().Set("Access-Control-Expose-Headers", "ETag, Idempotency-Replayed")
	if replayed {
		response.Header().Set("Idempotency-Replayed", "true")
	}
	writeManagementJSON(response, status, value)
}

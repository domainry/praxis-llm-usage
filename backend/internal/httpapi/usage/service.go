package usage

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"
	"time"

	"github.com/domainry/domainry-foundation/httpresponse"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

const (
	ServiceAdmissionPath                = "/api/usage-service/v1/admissions"
	ServiceSettlementPath               = "/api/usage-service/v1/settlements"
	ServiceExternalAgentObservationPath = "/api/usage-service/v1/external-agent-observations"
	serviceBodyLimit                    = int64(64 << 10)
	serviceTokenLimit                   = 16 << 10
)

type ServicePrincipalVerifier interface {
	Verify(context.Context, string, string) (domain.ServicePrincipal, error)
}

type ServiceApplication interface {
	Admit(context.Context, domain.ServicePrincipal, domain.AdmissionRequest) (domain.AdmissionSnapshot, bool, error)
	Settle(context.Context, domain.ServicePrincipal, domain.InvocationEvidence) (domain.Settlement, bool, error)
	ObserveExternalAgent(context.Context, domain.ServicePrincipal, domain.ExternalAgentUsageObservation) (domain.ExternalAgentUsageRecord, bool, error)
}

type ServiceDependencies struct {
	Verifier    ServicePrincipalVerifier
	Application ServiceApplication
}

type serviceHandler struct {
	verifier    ServicePrincipalVerifier
	application ServiceApplication
	mux         *http.ServeMux
}

func NewService(dependencies ServiceDependencies) (http.Handler, error) {
	if dependencies.Verifier == nil || dependencies.Application == nil {
		return nil, errors.New("usage service dependencies are required")
	}
	handler := &serviceHandler{
		verifier: dependencies.Verifier, application: dependencies.Application, mux: http.NewServeMux(),
	}
	handler.mux.HandleFunc("POST "+ServiceAdmissionPath, handler.admit)
	handler.mux.HandleFunc("POST "+ServiceSettlementPath, handler.settle)
	handler.mux.HandleFunc("POST "+ServiceExternalAgentObservationPath, handler.observeExternalAgent)
	return handler, nil
}

func (handler *serviceHandler) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	setSecurityHeaders(response)
	handler.mux.ServeHTTP(response, request)
}

type pricingRequest struct {
	PricingRevision                    string `json:"pricing_revision"`
	Currency                           string `json:"currency"`
	InputProviderMicrosPerMillion      int64  `json:"input_provider_micros_per_million"`
	OutputProviderMicrosPerMillion     int64  `json:"output_provider_micros_per_million"`
	CacheReadProviderMicrosPerMillion  int64  `json:"cache_read_provider_micros_per_million"`
	CacheWriteProviderMicrosPerMillion int64  `json:"cache_write_provider_micros_per_million"`
	InputCreditUnitsPerMillion         int64  `json:"input_credit_units_per_million"`
	OutputCreditUnitsPerMillion        int64  `json:"output_credit_units_per_million"`
	CacheReadCreditUnitsPerMillion     int64  `json:"cache_read_credit_units_per_million"`
	CacheWriteCreditUnitsPerMillion    int64  `json:"cache_write_credit_units_per_million"`
}

func (value pricingRequest) domain() domain.PricingSnapshot {
	return domain.PricingSnapshot{
		PricingRevision: value.PricingRevision, Currency: value.Currency,
		InputProviderMicrosPerMillion:      value.InputProviderMicrosPerMillion,
		OutputProviderMicrosPerMillion:     value.OutputProviderMicrosPerMillion,
		CacheReadProviderMicrosPerMillion:  value.CacheReadProviderMicrosPerMillion,
		CacheWriteProviderMicrosPerMillion: value.CacheWriteProviderMicrosPerMillion,
		InputCreditUnitsPerMillion:         value.InputCreditUnitsPerMillion,
		OutputCreditUnitsPerMillion:        value.OutputCreditUnitsPerMillion,
		CacheReadCreditUnitsPerMillion:     value.CacheReadCreditUnitsPerMillion,
		CacheWriteCreditUnitsPerMillion:    value.CacheWriteCreditUnitsPerMillion,
	}
}

type admissionRequest struct {
	RequestID          string         `json:"request_id"`
	UserID             string         `json:"user_id"`
	OrgIDs             []string       `json:"org_ids,omitempty"`
	RoleIDs            []string       `json:"role_ids,omitempty"`
	RuntimeID          string         `json:"runtime_id"`
	RouteKey           string         `json:"route_key"`
	RouteRevision      string         `json:"route_revision"`
	ConnectionKey      string         `json:"connection_key"`
	ConnectionRevision string         `json:"connection_revision"`
	Protocol           string         `json:"protocol"`
	Provider           string         `json:"provider"`
	ProviderModel      string         `json:"provider_model"`
	MaxOutputTokens    int64          `json:"max_output_tokens"`
	Pricing            pricingRequest `json:"pricing"`
}

func (value admissionRequest) domain() domain.AdmissionRequest {
	return domain.AdmissionRequest{
		RequestID: value.RequestID, UserID: value.UserID, OrgIDs: value.OrgIDs, RoleIDs: value.RoleIDs, RuntimeID: value.RuntimeID,
		RouteKey: value.RouteKey, RouteRevision: value.RouteRevision,
		ConnectionKey: value.ConnectionKey, ConnectionRevision: value.ConnectionRevision,
		Protocol: value.Protocol, Provider: value.Provider, ProviderModel: value.ProviderModel,
		MaxOutputTokens: value.MaxOutputTokens, Pricing: value.Pricing.domain(),
	}
}

type tokenUsageRequest struct {
	Input      int64 `json:"input"`
	Output     int64 `json:"output"`
	CacheRead  int64 `json:"cache_read"`
	CacheWrite int64 `json:"cache_write"`
}

type settlementRequest struct {
	RequestID          string            `json:"request_id"`
	RouteKey           string            `json:"route_key"`
	RouteRevision      string            `json:"route_revision"`
	ConnectionKey      string            `json:"connection_key"`
	ConnectionRevision string            `json:"connection_revision"`
	PricingRevision    string            `json:"pricing_revision"`
	Protocol           string            `json:"protocol"`
	Provider           string            `json:"provider"`
	ProviderModel      string            `json:"provider_model"`
	Outcome            string            `json:"outcome"`
	ReachedProvider    bool              `json:"reached_provider"`
	UsageSource        string            `json:"usage_source"`
	UsageTrusted       bool              `json:"usage_trusted"`
	Tokens             tokenUsageRequest `json:"tokens"`
	HTTPStatus         int               `json:"http_status"`
	ErrorClass         string            `json:"error_class"`
	ProviderReference  string            `json:"provider_reference"`
	FirstTokenMillis   int64             `json:"first_token_millis"`
	DurationMillis     int64             `json:"duration_millis"`
	OccurredAt         time.Time         `json:"occurred_at"`
}

type externalAgentObservationRequest struct {
	ObservationID       string            `json:"observation_id"`
	UserID              string            `json:"user_id"`
	RuntimeID           string            `json:"runtime_id"`
	WorkspaceID         string            `json:"workspace_id"`
	SessionID           string            `json:"session_id"`
	RunID               string            `json:"run_id"`
	MessageID           string            `json:"message_id"`
	AgentProvider       string            `json:"agent_provider"`
	ProviderModel       string            `json:"provider_model"`
	Tokens              tokenUsageRequest `json:"tokens"`
	SourceEventSequence int64             `json:"source_event_sequence"`
	ObservedAt          time.Time         `json:"observed_at"`
}

func (value externalAgentObservationRequest) domain() domain.ExternalAgentUsageObservation {
	return domain.ExternalAgentUsageObservation{
		ObservationID: value.ObservationID, UserID: value.UserID, RuntimeID: value.RuntimeID,
		WorkspaceID: value.WorkspaceID, SessionID: value.SessionID, RunID: value.RunID,
		MessageID: value.MessageID, AgentProvider: value.AgentProvider, ProviderModel: value.ProviderModel,
		Tokens: domain.TokenUsage{
			Input: value.Tokens.Input, Output: value.Tokens.Output,
			CacheRead: value.Tokens.CacheRead, CacheWrite: value.Tokens.CacheWrite,
		},
		SourceEventSequence: value.SourceEventSequence, ObservedAt: value.ObservedAt,
	}
}

func (value settlementRequest) domain() domain.InvocationEvidence {
	return domain.InvocationEvidence{
		RequestID: value.RequestID, RouteKey: value.RouteKey, RouteRevision: value.RouteRevision,
		ConnectionKey: value.ConnectionKey, ConnectionRevision: value.ConnectionRevision,
		PricingRevision: value.PricingRevision, Protocol: value.Protocol, Provider: value.Provider,
		ProviderModel: value.ProviderModel, Outcome: value.Outcome, ReachedProvider: value.ReachedProvider,
		UsageSource: value.UsageSource, UsageTrusted: value.UsageTrusted,
		Tokens: domain.TokenUsage{
			Input: value.Tokens.Input, Output: value.Tokens.Output,
			CacheRead: value.Tokens.CacheRead, CacheWrite: value.Tokens.CacheWrite,
		},
		HTTPStatus: value.HTTPStatus, ErrorClass: value.ErrorClass,
		ProviderReference: value.ProviderReference, FirstTokenMillis: value.FirstTokenMillis,
		DurationMillis: value.DurationMillis, OccurredAt: value.OccurredAt,
	}
}

type admissionResponse struct {
	RequestID       string    `json:"request_id"`
	Allowed         bool      `json:"allowed"`
	Reason          string    `json:"reason"`
	AdmissionDigest string    `json:"admission_digest"`
	Replayed        bool      `json:"replayed"`
	CreatedAt       time.Time `json:"created_at"`
}

type settlementResponse struct {
	RequestID    string    `json:"request_id"`
	InvocationID string    `json:"invocation_id"`
	Replayed     bool      `json:"replayed"`
	RecordedAt   time.Time `json:"recorded_at"`
}

type externalAgentObservationResponse struct {
	ObservationID string    `json:"observation_id"`
	UsageSource   string    `json:"usage_source"`
	UsageTrusted  bool      `json:"usage_trusted"`
	Replayed      bool      `json:"replayed"`
	RecordedAt    time.Time `json:"recorded_at"`
}

func (handler *serviceHandler) admit(response http.ResponseWriter, request *http.Request) {
	principal, ok := handler.authenticate(response, request, domain.CapabilityAdmit)
	if !ok {
		return
	}
	var input admissionRequest
	if !decodeServiceJSON(response, request, &input) {
		return
	}
	snapshot, replayed, err := handler.application.Admit(request.Context(), principal, input.domain())
	if err != nil {
		writeServiceDomainError(response, err)
		return
	}
	writeServiceJSON(response, http.StatusOK, admissionResponse{
		RequestID: snapshot.RequestID, Allowed: snapshot.Allowed, Reason: snapshot.Reason,
		AdmissionDigest: snapshot.AdmissionDigest, Replayed: replayed, CreatedAt: snapshot.CreatedAt,
	})
}

func (handler *serviceHandler) settle(response http.ResponseWriter, request *http.Request) {
	principal, ok := handler.authenticate(response, request, domain.CapabilitySettle)
	if !ok {
		return
	}
	var input settlementRequest
	if !decodeServiceJSON(response, request, &input) {
		return
	}
	settlement, replayed, err := handler.application.Settle(request.Context(), principal, input.domain())
	if err != nil {
		writeServiceDomainError(response, err)
		return
	}
	writeServiceJSON(response, http.StatusOK, settlementResponse{
		RequestID: settlement.Invocation.RequestID, InvocationID: settlement.Invocation.InvocationID,
		Replayed: replayed, RecordedAt: settlement.Invocation.RecordedAt,
	})
}

func (handler *serviceHandler) observeExternalAgent(response http.ResponseWriter, request *http.Request) {
	principal, ok := handler.authenticate(response, request, domain.CapabilityObserveAgent)
	if !ok {
		return
	}
	var input externalAgentObservationRequest
	if !decodeServiceJSON(response, request, &input) {
		return
	}
	record, replayed, err := handler.application.ObserveExternalAgent(request.Context(), principal, input.domain())
	if err != nil {
		writeServiceDomainError(response, err)
		return
	}
	writeServiceJSON(response, http.StatusOK, externalAgentObservationResponse{
		ObservationID: record.ObservationID, UsageSource: record.UsageSource,
		UsageTrusted: record.UsageTrusted, Replayed: replayed, RecordedAt: record.RecordedAt,
	})
}

func (handler *serviceHandler) authenticate(
	response http.ResponseWriter,
	request *http.Request,
	capability string,
) (domain.ServicePrincipal, bool) {
	token, status, ok := validateServiceRequestShape(request)
	if !ok {
		if status == http.StatusUnauthorized {
			response.Header().Set("WWW-Authenticate", "Bearer")
			writeServiceError(response, status, "unauthorized")
		} else {
			writeServiceError(response, status, "invalid_request")
		}
		return domain.ServicePrincipal{}, false
	}
	principal, err := handler.verifier.Verify(request.Context(), token, capability)
	if err != nil || principal.Validate(capability) != nil {
		response.Header().Set("WWW-Authenticate", "Bearer")
		writeServiceError(response, http.StatusUnauthorized, "unauthorized")
		return domain.ServicePrincipal{}, false
	}
	return principal, true
}

func validateServiceRequestShape(request *http.Request) (string, int, bool) {
	if request == nil || request.URL.RawQuery != "" || request.ContentLength > serviceBodyLimit || len(request.TransferEncoding) != 0 {
		return "", http.StatusBadRequest, false
	}
	for _, header := range []string{
		"Origin", "Cookie", "Referer", "Forwarded", "X-Forwarded-For", "X-Forwarded-Host", "X-Forwarded-Proto",
		"X-Tenant-ID", "X-Domainry-Tenant-ID", "X-Praxis-Tenant-ID", "X-User-ID", "X-Domainry-User-ID",
		"X-Principal-ID", "X-Authorization-Revision", "DPoP", "Idempotency-Key", "Content-Encoding",
	} {
		if len(request.Header.Values(header)) != 0 {
			return "", http.StatusBadRequest, false
		}
	}
	contentTypes := request.Header.Values("Content-Type")
	accepts := request.Header.Values("Accept")
	if len(contentTypes) != 1 || strings.TrimSpace(strings.ToLower(contentTypes[0])) != "application/json" ||
		len(accepts) != 1 || strings.TrimSpace(strings.ToLower(accepts[0])) != "application/json" {
		return "", http.StatusBadRequest, false
	}
	values := request.Header.Values("Authorization")
	if len(values) != 1 || strings.Contains(values[0], ",") {
		return "", http.StatusUnauthorized, false
	}
	parts := strings.Fields(values[0])
	if len(parts) != 2 || !strings.EqualFold(parts[0], "Bearer") || parts[1] != strings.TrimSpace(parts[1]) ||
		len(parts[1]) == 0 || len(parts[1]) > serviceTokenLimit || strings.ContainsAny(parts[1], "\r\n") {
		return "", http.StatusUnauthorized, false
	}
	return parts[1], http.StatusOK, true
}

func decodeServiceJSON(response http.ResponseWriter, request *http.Request, target any) bool {
	request.Body = http.MaxBytesReader(response, request.Body, serviceBodyLimit)
	content, err := io.ReadAll(request.Body)
	if err != nil || len(content) == 0 || rejectDuplicateJSONNames(content) != nil {
		writeServiceError(response, http.StatusBadRequest, "invalid_request")
		return false
	}
	decoder := json.NewDecoder(bytes.NewReader(content))
	decoder.DisallowUnknownFields()
	if decoder.Decode(target) != nil || decoder.Decode(&struct{}{}) != io.EOF {
		writeServiceError(response, http.StatusBadRequest, "invalid_request")
		return false
	}
	return true
}

func rejectDuplicateJSONNames(value []byte) error {
	decoder := json.NewDecoder(bytes.NewReader(value))
	var walk func() error
	walk = func() error {
		token, err := decoder.Token()
		if err != nil {
			return err
		}
		delimiter, compound := token.(json.Delim)
		if !compound {
			return nil
		}
		switch delimiter {
		case '{':
			seen := map[string]struct{}{}
			for decoder.More() {
				nameToken, err := decoder.Token()
				if err != nil {
					return err
				}
				name, valid := nameToken.(string)
				if !valid {
					return errors.New("JSON member name is invalid")
				}
				if _, duplicate := seen[name]; duplicate {
					return errors.New("JSON member is duplicated")
				}
				seen[name] = struct{}{}
				if err := walk(); err != nil {
					return err
				}
			}
			_, err = decoder.Token()
			return err
		case '[':
			for decoder.More() {
				if err := walk(); err != nil {
					return err
				}
			}
			_, err = decoder.Token()
			return err
		default:
			return errors.New("JSON delimiter is invalid")
		}
	}
	if err := walk(); err != nil {
		return err
	}
	if _, err := decoder.Token(); !errors.Is(err, io.EOF) {
		return errors.New("JSON contains trailing data")
	}
	return nil
}

func writeServiceDomainError(response http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, domain.ErrInvalid), errors.Is(err, domain.ErrForbidden):
		writeServiceError(response, http.StatusBadRequest, "invalid_request")
	case errors.Is(err, domain.ErrNotFound):
		writeServiceError(response, http.StatusNotFound, "not_found")
	case errors.Is(err, domain.ErrConflict):
		writeServiceError(response, http.StatusConflict, "conflict")
	case errors.Is(err, domain.ErrNotConfigured):
		writeServiceError(response, http.StatusServiceUnavailable, "not_configured")
	default:
		writeServiceError(response, http.StatusServiceUnavailable, "unavailable")
	}
}

func writeServiceError(response http.ResponseWriter, status int, code string) {
	httpresponse.WriteError(response, nil, httpresponse.Failure{Status: status, Code: "usage." + code, Message: code})
}

func writeServiceJSON(response http.ResponseWriter, status int, value any) {
	httpresponse.WriteJSON(response, status, value)
}

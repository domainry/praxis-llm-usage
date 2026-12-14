package composition

import (
	"bytes"
	"net/http"
	"net/http/httptest"
	"testing"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	httpusage "github.com/domainry/praxis-llm-usage/internal/httpapi/usage"
)

func TestRuntimeHandlerPropagatesW3CTraceparentEndToEndAndIgnoresSpoofedRequestID(t *testing.T) {
	verifier := &compositionServiceVerifier{}
	runtime, err := buildWithOptions(t.Context(), storeTestOptions(t), verifier, nil)
	if err != nil {
		t.Fatal(err)
	}
	defer runtime.Close()

	const (
		incomingTraceID    = "4bf92f3577b34da6a3ce929d0e0e4736"
		incomingParentSpan = "00f067aa0ba902b7"
		incomingTP         = "00-" + incomingTraceID + "-" + incomingParentSpan + "-01"
		spoofedRequestID   = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
	)

	body := `{"request_id":"req-e2e-tp","user_id":"user-a","runtime_id":"runtime-a","route_key":"route-a","route_revision":"route-revision-a","connection_key":"connection-a","connection_revision":"connection-revision-a","protocol":"openai_responses","provider":"openai","provider_model":"gpt-5","max_output_tokens":100,"pricing":{"pricing_revision":"pricing-revision-a","currency":"USD","input_provider_micros_per_million":0,"output_provider_micros_per_million":1,"cache_read_provider_micros_per_million":0,"cache_write_provider_micros_per_million":0,"input_credit_units_per_million":0,"output_credit_units_per_million":1,"cache_read_credit_units_per_million":0,"cache_write_credit_units_per_million":0}}`
	req := httptest.NewRequest(http.MethodPost, httpusage.ServiceAdmissionPath, bytes.NewBufferString(body))
	req.Header.Set("Authorization", "Bearer signed-service-token")
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	req.Header.Set("traceparent", incomingTP)
	req.Header.Set("tracestate", "praxis=edge1")
	req.Header.Set("X-Request-ID", spoofedRequestID)
	rec := httptest.NewRecorder()
	runtime.Handler.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", rec.Code, rec.Body.String())
	}
	respTP := rec.Header().Get("Traceparent")
	parsed, ok := domain.ParseTraceparent(respTP)
	if !ok || parsed.TraceID != incomingTraceID || parsed.SpanID == incomingParentSpan {
		t.Fatalf("unexpected response traceparent %q", respTP)
	}
	if rec.Header().Get("Tracestate") != "praxis=edge1" {
		t.Fatalf("tracestate=%q", rec.Header().Get("Tracestate"))
	}

	var storedTP string
	if err := runtime.host.Database().QueryRowContext(
		t.Context(),
		"SELECT traceparent FROM usage_admissions WHERE tenant_id = ? AND request_id = ?",
		"tenant-a", "req-e2e-tp",
	).Scan(&storedTP); err != nil {
		t.Fatal(err)
	}
	if storedTP != respTP {
		t.Fatalf("stored traceparent=%q, want %q", storedTP, respTP)
	}

	// Missing traceparent with spoofed X-Request-ID must generate a fresh random TraceID.
	req2 := httptest.NewRequest(http.MethodGet, "/ready", nil)
	req2.Header.Set("X-Request-ID", spoofedRequestID)
	rec2 := httptest.NewRecorder()
	runtime.Handler.ServeHTTP(rec2, req2)
	parsed2, ok := domain.ParseTraceparent(rec2.Header().Get("Traceparent"))
	if !ok || parsed2.TraceID == spoofedRequestID {
		t.Fatalf("unexpected generated traceparent %q", rec2.Header().Get("Traceparent"))
	}
}

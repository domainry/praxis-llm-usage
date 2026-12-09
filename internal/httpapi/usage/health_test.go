package usage

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestHealthOnlyHandlerKeepsBusinessRoutesFailClosed(t *testing.T) {
	handler := NewHealth(func(context.Context) error { return nil })
	for _, path := range []string{"/v1/admissions", "/v1/invocations/settle", "/v1/invocations/fail", "/v1/budgets", "/v1/usage-ledger"} {
		request := httptest.NewRequest(http.MethodPost, path, nil)
		response := httptest.NewRecorder()
		handler.ServeHTTP(response, request)
		if response.Code != http.StatusNotFound || response.Header().Get("Access-Control-Allow-Origin") != "" {
			t.Fatalf("%s status=%d headers=%v", path, response.Code, response.Header())
		}
	}
	ready := httptest.NewRecorder()
	handler.ServeHTTP(ready, httptest.NewRequest(http.MethodGet, "/ready", nil))
	if ready.Code != http.StatusOK || ready.Header().Get("Cache-Control") != "no-store" {
		t.Fatalf("ready status=%d headers=%v", ready.Code, ready.Header())
	}

	notReady := httptest.NewRecorder()
	NewHealth(func(context.Context) error { return errors.New("database unavailable") }).ServeHTTP(notReady, httptest.NewRequest(http.MethodGet, "/ready", nil))
	if notReady.Code != http.StatusServiceUnavailable {
		t.Fatalf("not ready status=%d", notReady.Code)
	}
}

package composition

import (
	"bytes"
	"context"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	frontendhttp "github.com/domainry/praxis-llm-usage/internal/httpapi/frontendmodule"
	httpusage "github.com/domainry/praxis-llm-usage/internal/httpapi/usage"
)

func TestBuildUsesHostDatabaseAndKeepsBusinessRoutesClosed(t *testing.T) {
	t.Setenv("DATABASE_DRIVER", "sqlite")
	t.Setenv("APP_DB_PATH", filepath.Join(t.TempDir(), "usage.db"))
	t.Setenv("DATABASE_DSN", "")
	t.Setenv("DATABASE_SCHEMA", "")
	t.Setenv("PRAXIS_LLM_USAGE_MANAGEMENT_ENABLED", "false")
	runtime, err := build(t.Context(), nil)
	if err != nil {
		t.Fatal(err)
	}
	defer runtime.Close()
	if runtime.host == nil || runtime.ledger == nil || runtime.host.Driver() != "sqlite" {
		t.Fatalf("runtime did not initialize the usage Host Database")
	}
	if err := runtime.host.Ping(context.Background()); err != nil {
		t.Fatal(err)
	}

	ready := httptest.NewRecorder()
	runtime.Handler.ServeHTTP(ready, httptest.NewRequest(http.MethodGet, "/ready", nil))
	if ready.Code != http.StatusOK {
		t.Fatalf("ready status=%d body=%s", ready.Code, ready.Body.String())
	}
	frontend := httptest.NewRecorder()
	runtime.Handler.ServeHTTP(frontend, httptest.NewRequest(http.MethodGet, frontendhttp.ModuleBasePath+"/module.json", nil))
	if frontend.Code != http.StatusOK || frontend.Header().Get("Content-Type") != "application/json" ||
		!strings.Contains(frontend.Body.String(), `"module_key": "praxis-llm-usage"`) {
		t.Fatalf("frontend module status=%d headers=%v body=%q", frontend.Code, frontend.Header(), frontend.Body.String())
	}
	for _, path := range []string{
		"/v1/admissions", "/v1/invocations/settle", "/v1/budgets", "/v1/usage-ledger",
		httpusage.ServiceAdmissionPath, httpusage.ServiceSettlementPath,
	} {
		response := httptest.NewRecorder()
		runtime.Handler.ServeHTTP(response, httptest.NewRequest(http.MethodPost, path, nil))
		if response.Code != http.StatusNotFound {
			t.Fatalf("unsafe route %s is exposed with status %d", path, response.Code)
		}
	}
}

func TestInjectedServiceVerifierConnectsHTTPToTheTenantScopedLedger(t *testing.T) {
	t.Setenv("DATABASE_DRIVER", "sqlite")
	t.Setenv("APP_DB_PATH", filepath.Join(t.TempDir(), "usage.db"))
	t.Setenv("DATABASE_DSN", "")
	t.Setenv("DATABASE_SCHEMA", "")
	t.Setenv("PRAXIS_LLM_USAGE_MANAGEMENT_ENABLED", "false")
	verifier := &compositionServiceVerifier{}
	runtime, err := build(t.Context(), verifier)
	if err != nil {
		t.Fatal(err)
	}
	defer runtime.Close()

	body := `{"request_id":"request-composition-a","user_id":"user-a","runtime_id":"runtime-a","route_key":"route-a","route_revision":"route-revision-a","connection_key":"connection-a","connection_revision":"connection-revision-a","protocol":"openai_responses","provider":"openai","provider_model":"gpt-5","max_output_tokens":100,"pricing":{"pricing_revision":"pricing-revision-a","currency":"USD","input_provider_micros_per_million":0,"output_provider_micros_per_million":1,"cache_read_provider_micros_per_million":0,"cache_write_provider_micros_per_million":0,"input_credit_units_per_million":0,"output_credit_units_per_million":1,"cache_read_credit_units_per_million":0,"cache_write_credit_units_per_million":0}}`
	request := httptest.NewRequest(http.MethodPost, httpusage.ServiceAdmissionPath, bytes.NewBufferString(body))
	request.Header.Set("Authorization", "Bearer signed-service-token")
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Accept", "application/json")
	response := httptest.NewRecorder()
	runtime.Handler.ServeHTTP(response, request)
	if response.Code != http.StatusOK || verifier.capability != domain.CapabilityAdmit ||
		!strings.Contains(response.Body.String(), `"reason":"not_configured"`) ||
		strings.Contains(response.Body.String(), "tenant-a") {
		t.Fatalf("status=%d capability=%q body=%q", response.Code, verifier.capability, response.Body.String())
	}
}

func TestManagementEnablementFailsClosedWithoutIdentityConfiguration(t *testing.T) {
	t.Setenv("DATABASE_DRIVER", "sqlite")
	t.Setenv("APP_DB_PATH", filepath.Join(t.TempDir(), "usage.db"))
	t.Setenv("DATABASE_DSN", "")
	t.Setenv("DATABASE_SCHEMA", "")
	t.Setenv("PRAXIS_LLM_USAGE_MANAGEMENT_ENABLED", "true")
	t.Setenv("IDENTITY_ENDPOINT", "")
	t.Setenv("IDENTITY_ISSUER", "")
	t.Setenv("IDENTITY_SERVICE_ACCESS_TOKEN", "")
	if runtime, err := Build(t.Context()); err == nil {
		_ = runtime.Close()
		t.Fatal("management routes started without Identity configuration")
	}
}

type compositionServiceVerifier struct {
	capability string
}

func (verifier *compositionServiceVerifier) Verify(
	_ context.Context,
	_ string,
	capability string,
) (domain.ServicePrincipal, error) {
	verifier.capability = capability
	return domain.ServicePrincipal{
		TenantID: "tenant-a", ApplicationID: "praxis-llm-gateway", AuthorizationRevision: "revision-a",
		Capabilities: map[string]struct{}{capability: {}},
	}, nil
}

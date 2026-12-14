package usagemonitoring

import (
	"context"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	monitoringsdk "github.com/domainry/domainry-monitoring-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	monitoringdomain "github.com/domainry/praxis-llm-usage/internal/domain/usagemonitoring"
	monitoringbindings "github.com/domainry/praxis-llm-usage/internal/runtimebindings/usagemonitoring"
)

var monitoringTestNow = time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)

type verifierStub struct {
	principal serviceidentity.Principal
	err       error
}

func (stub verifierStub) VerifyMonitoring(
	string,
	string,
	serviceidentity.Grant,
	time.Time,
) (serviceidentity.Principal, error) {
	return stub.principal, stub.err
}

type monitoringSourceStub struct {
	tenantID string
	install  bool
	err      error
}

func (source *monitoringSourceStub) ReadUsageMonitoring(
	_ context.Context,
	tenantID string,
	observedAt time.Time,
) (monitoringdomain.DurableSnapshot, error) {
	source.tenantID = tenantID
	if source.err != nil {
		return monitoringdomain.DurableSnapshot{}, source.err
	}
	return monitoringdomain.DurableSnapshot{ObservedAt: observedAt}, nil
}

func (source *monitoringSourceStub) ReadUsageInstallationMonitoring(
	_ context.Context,
	observedAt time.Time,
) (monitoringdomain.DurableSnapshot, error) {
	source.install = true
	if source.err != nil {
		return monitoringdomain.DurableSnapshot{}, source.err
	}
	return monitoringdomain.DurableSnapshot{ObservedAt: observedAt}, nil
}

func monitoringPrincipal(caller string, grant serviceidentity.Grant) serviceidentity.Principal {
	return serviceidentity.Principal{
		Subject: "service:" + caller, Audience: audience, TenantID: "tenant-from-token", ApplicationKey: caller,
		WorkloadKeyID: "workload-key", AuthorizationRevision: "revision-a", Grants: []serviceidentity.Grant{grant},
		Assurance: serviceidentity.WorkloadKeyAssurance, IssuedAt: monitoringTestNow.Add(-time.Minute), ExpiresAt: monitoringTestNow.Add(time.Minute),
	}
}

func monitoringRoutes(t *testing.T, verifier ServicePrincipalVerifier) (*Routes, *monitoringSourceStub) {
	return monitoringRoutesWithRecorder(t, verifier, monitoringbindings.NewRecorder())
}

func monitoringRoutesWithRecorder(
	t *testing.T,
	verifier ServicePrincipalVerifier,
	recorder *monitoringbindings.Recorder,
) (*Routes, *monitoringSourceStub) {
	t.Helper()
	source := &monitoringSourceStub{}
	providers, err := monitoringbindings.NewProviderFactory(source, recorder)
	if err != nil {
		t.Fatal(err)
	}
	routes, err := NewRoutes(verifier, providers)
	if err != nil {
		t.Fatal(err)
	}
	routes.now = func() time.Time { return monitoringTestNow }
	return routes, source
}

func monitoringRequest(path, accept string) *http.Request {
	request := httptest.NewRequest(http.MethodGet, path, nil)
	request.Header.Set("Authorization", "Bearer service-token")
	if accept != "" {
		request.Header.Set("Accept", accept)
	}
	return request
}

func TestSnapshotDerivesTenantOnlyFromVerifiedPrincipalAndLeaksNoUsageEvidence(t *testing.T) {
	routes, source := monitoringRoutes(t, verifierStub{principal: monitoringPrincipal(snapshotCaller, snapshotGrant)})
	response := httptest.NewRecorder()
	routes.ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
	if response.Code != http.StatusOK || source.tenantID != "tenant-from-token" {
		t.Fatalf("status=%d tenant=%q body=%s", response.Code, source.tenantID, response.Body.String())
	}
	lower := strings.ToLower(response.Body.String())
	for _, forbidden := range []string{
		"tenant-from-token", "user_id", "request_id", "provider_model", "pricing", "input_tokens", "output_tokens",
		"access_token", "authorization_revision",
	} {
		if strings.Contains(lower, forbidden) {
			t.Fatalf("snapshot leaked %q: %s", forbidden, response.Body.String())
		}
	}
}

func TestRoutesRejectSelfAssertedScopeBrowserContextAndBody(t *testing.T) {
	mutations := []func(*http.Request){
		func(request *http.Request) { request.Header.Set("X-Praxis-Tenant-ID", "tenant-attacker") },
		func(request *http.Request) { request.Header.Set("X-Organization-ID", "organization-attacker") },
		func(request *http.Request) { request.Header.Set("Origin", "https://attacker.example") },
		func(request *http.Request) { request.Header.Set("Cookie", "session=ambient") },
		func(request *http.Request) { request.Header.Set("Forwarded", "for=attacker") },
		func(request *http.Request) { request.Header.Set("DPoP", "proof") },
		func(request *http.Request) { request.Header.Set("Idempotency-Key", "attacker") },
		func(request *http.Request) { request.Header.Set("Sec-Fetch-Mode", "cors") },
		func(request *http.Request) { request.URL.RawQuery = "tenant=attacker" },
		func(request *http.Request) {
			request.Body = io.NopCloser(strings.NewReader("attacker"))
			request.ContentLength = 8
		},
	}
	for index, mutate := range mutations {
		request := monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json")
		mutate(request)
		response := httptest.NewRecorder()
		routes, _ := monitoringRoutes(t, verifierStub{principal: monitoringPrincipal(snapshotCaller, snapshotGrant)})
		routes.ServeHTTP(response, request)
		if response.Code != http.StatusBadRequest {
			t.Fatalf("case=%d status=%d body=%s", index, response.Code, response.Body.String())
		}
	}
}

func TestRoutesRejectWrongCallerGrantLifetimeAndAmbiguousBearer(t *testing.T) {
	tests := map[string]func(*serviceidentity.Principal){
		"caller":  func(principal *serviceidentity.Principal) { principal.ApplicationKey = "attacker" },
		"subject": func(principal *serviceidentity.Principal) { principal.Subject = "service:attacker" },
		"grant": func(principal *serviceidentity.Principal) {
			principal.Grants = []serviceidentity.Grant{metricsGrant}
		},
		"lifetime": func(principal *serviceidentity.Principal) {
			principal.ExpiresAt = monitoringTestNow.Add(6 * time.Minute)
		},
	}
	for name, mutate := range tests {
		t.Run(name, func(t *testing.T) {
			principal := monitoringPrincipal(snapshotCaller, snapshotGrant)
			mutate(&principal)
			routes, _ := monitoringRoutes(t, verifierStub{principal: principal})
			response := httptest.NewRecorder()
			routes.ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
			if response.Code != http.StatusForbidden {
				t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
			}
		})
	}
	request := monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json")
	request.Header.Add("Authorization", "Bearer second")
	routes, _ := monitoringRoutes(t, verifierStub{principal: monitoringPrincipal(snapshotCaller, snapshotGrant)})
	response := httptest.NewRecorder()
	routes.ServeHTTP(response, request)
	if response.Code != http.StatusUnauthorized {
		t.Fatalf("duplicate bearer status=%d body=%s", response.Code, response.Body.String())
	}
}

func TestRoutesRedactVerifierAndDatabaseFailures(t *testing.T) {
	routes, source := monitoringRoutes(t, verifierStub{err: errors.New("raw token and key parser detail")})
	response := httptest.NewRecorder()
	routes.ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
	if response.Code != http.StatusForbidden || strings.Contains(response.Body.String(), "raw token") {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}

	routes, source = monitoringRoutes(t, verifierStub{principal: monitoringPrincipal(snapshotCaller, snapshotGrant)})
	source.err = errors.New("postgres://user:password@database.internal/usage")
	response = httptest.NewRecorder()
	routes.ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
	if response.Code != http.StatusOK || strings.Contains(response.Body.String(), "password") ||
		!strings.Contains(response.Body.String(), `"status":"unavailable"`) {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
}

func TestMetricsRequireDedicatedGrantAndContainNoTenantLabel(t *testing.T) {
	now := time.Now().UTC()
	recorder := monitoringbindings.NewRecorder()
	recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-a", true, now)
	recorder.Record(monitoringdomain.EventAdmitOperation, "tenant-b", false, now)
	principal := monitoringPrincipal(metricsCaller, metricsGrant)
	principal.IssuedAt = now.Add(-time.Minute)
	principal.ExpiresAt = now.Add(time.Minute)
	routes, source := monitoringRoutesWithRecorder(t, verifierStub{principal: principal}, recorder)
	routes.now = func() time.Time { return now }
	response := httptest.NewRecorder()
	routes.ServeHTTP(response, monitoringRequest(MetricsPath, "application/openmetrics-text"))
	if response.Code != http.StatusOK || !source.install || !strings.Contains(response.Body.String(), "# EOF") ||
		!strings.Contains(response.Body.String(), `domainry_owner_slo_total{owner="usage",key="admit"} 2`) ||
		strings.Contains(response.Body.String(), "tenant-from-token") || strings.Contains(response.Body.String(), "tenant_id") {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
}

func TestSnapshotAndMetricsCallersCannotCrossRoutes(t *testing.T) {
	tests := []struct {
		name      string
		path      string
		accept    string
		principal serviceidentity.Principal
	}{
		{
			name: "scraper cannot read snapshot", path: monitoringsdk.InternalSnapshotPath, accept: "application/json",
			principal: monitoringPrincipal(metricsCaller, snapshotGrant),
		},
		{
			name: "monitoring cannot scrape metrics", path: MetricsPath, accept: "application/openmetrics-text",
			principal: monitoringPrincipal(snapshotCaller, metricsGrant),
		},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			routes, _ := monitoringRoutes(t, verifierStub{principal: test.principal})
			response := httptest.NewRecorder()
			routes.ServeHTTP(response, monitoringRequest(test.path, test.accept))
			if response.Code != http.StatusForbidden {
				t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
			}
		})
	}
}

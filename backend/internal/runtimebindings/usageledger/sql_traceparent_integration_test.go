package usageledger

import (
	"os"
	"testing"
	"time"

	"github.com/domainry/domainry-foundation/requestcontext"
	"github.com/domainry/domainry-orm/query"
	"github.com/domainry/praxis-llm-usage/internal/composition/databasehost"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

func TestSQLiteTraceparentPersistsOnAdmissionSettlementAndExternalObservation(t *testing.T) {
	store, service := openUsageStore(t)
	runTraceparentPersistenceContract(t, store, service)
}

func TestPostgresTraceparentPersistsOnAdmissionSettlementAndExternalObservation(t *testing.T) {
	store, service := openPostgresUsageStore(t)
	runTraceparentPersistenceContract(t, store, service)
}

func openPostgresUsageStore(t *testing.T) (*SQLStore, *sqliteApplication) {
	t.Helper()
	dsn := os.Getenv("PRAXIS_LLM_USAGE_TEST_POSTGRES_DSN")
	if dsn == "" {
		t.Skip("PRAXIS_LLM_USAGE_TEST_POSTGRES_DSN is not configured")
	}
	host, err := databasehost.Open(t.Context(), databasehost.Config{
		Driver: "postgres",
		DSN:    dsn,
		Schema: os.Getenv("PRAXIS_LLM_USAGE_TEST_POSTGRES_SCHEMA"),
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = host.Close() })
	coordinator, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	if err := ApplyMigrations(t.Context(), coordinator, host.Database(), host.Profile(), host.Renderer()); err != nil {
		t.Fatal(err)
	}
	store, err := NewSQLStore(host.Database(), host.Profile(), host.Renderer(), host.Driver())
	if err != nil {
		t.Fatal(err)
	}
	service := &sqliteApplication{capabilities: &sqliteCapabilities{SQLStore: store}}
	return store, service
}

func runTraceparentPersistenceContract(t *testing.T, store *SQLStore, service *sqliteApplication) {
	t.Helper()
	const (
		validTraceparent = "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"
		spoofedRequestID = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
	)

	now := time.Now().UTC().Truncate(time.Millisecond)
	manager := managementPrincipal(domain.CapabilityPolicyManage)
	manager.TenantID = "tenant-tp-contract"
	if _, _, err := service.CreatePolicy(t.Context(), manager, policyCommand("policy-tp", domain.ScopeTenant, "", 1_000)); err != nil {
		t.Fatal(err)
	}

	gateway := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	gateway.TenantID = manager.TenantID

	tracedCtx := domain.WithTraceparent(requestcontext.WithRequestID(t.Context(), spoofedRequestID), validTraceparent)
	req := admission("req-tp-1", 50)
	if _, _, err := service.Admit(tracedCtx, gateway, req); err != nil {
		t.Fatal(err)
	}

	occurredAt := now.Add(-1500 * time.Millisecond)
	if _, _, err := service.Settle(tracedCtx, gateway, unavailableUsage(req, occurredAt)); err != nil {
		t.Fatal(err)
	}

	var storedAdmTP string
	stmt, args, err := query.NewSelectBuilder(store.renderer, admissionTable).
		Columns("traceparent").
		Where(query.And(query.Equal("tenant_id", gateway.TenantID), query.Equal("request_id", req.RequestID))).
		Build()
	if err != nil {
		t.Fatal(err)
	}
	if err := store.database.QueryRowContext(t.Context(), stmt, args...).Scan(&storedAdmTP); err != nil {
		t.Fatal(err)
	}
	if storedAdmTP != validTraceparent {
		t.Fatalf("admission traceparent=%q, want %q", storedAdmTP, validTraceparent)
	}

	var storedInvTP string
	var storedAttempt, storedQueueWaitMs int64
	stmt, args, err = query.NewSelectBuilder(store.renderer, invocationTable).
		Columns("traceparent", "attempt", "queue_wait_ms").
		Where(query.And(query.Equal("tenant_id", gateway.TenantID), query.Equal("request_id", req.RequestID))).
		Build()
	if err != nil {
		t.Fatal(err)
	}
	if err := store.database.QueryRowContext(t.Context(), stmt, args...).Scan(&storedInvTP, &storedAttempt, &storedQueueWaitMs); err != nil {
		t.Fatal(err)
	}
	if storedInvTP != validTraceparent || storedAttempt != 1 || storedQueueWaitMs < 1000 {
		t.Fatalf("invocation trace metadata=%q attempt=%d queue_wait_ms=%d", storedInvTP, storedAttempt, storedQueueWaitMs)
	}

	// Missing traceparent with spoofed request_id must store empty traceparent, never deriving from request_id.
	untracedCtx := requestcontext.WithRequestID(t.Context(), spoofedRequestID)
	reqNoTrace := admission(spoofedRequestID, 25)
	if _, _, err := service.Admit(untracedCtx, gateway, reqNoTrace); err != nil {
		t.Fatal(err)
	}
	if _, _, err := service.Settle(untracedCtx, gateway, unavailableUsage(reqNoTrace, now)); err != nil {
		t.Fatal(err)
	}
	stmt, args, err = query.NewSelectBuilder(store.renderer, invocationTable).
		Columns("traceparent").
		Where(query.And(query.Equal("tenant_id", gateway.TenantID), query.Equal("request_id", reqNoTrace.RequestID))).
		Build()
	if err != nil {
		t.Fatal(err)
	}
	if err := store.database.QueryRowContext(t.Context(), stmt, args...).Scan(&storedInvTP); err != nil {
		t.Fatal(err)
	}
	if storedInvTP != "" {
		t.Fatalf("expected empty traceparent when absent from context, got %q", storedInvTP)
	}

	// External agent usage observation persists validated traceparent, attempt, and queue_wait_ms.
	control := domain.ServicePrincipal{
		TenantID:              manager.TenantID,
		ApplicationID:         domain.ControlApplication,
		AuthorizationRevision: "auth-rev-ext",
		Capabilities:          map[string]struct{}{domain.CapabilityObserveAgent: {}},
	}
	obs := domain.ExternalAgentUsageObservation{
		ObservationID:       "obs-tp-1",
		UserID:              "user-a",
		RuntimeID:           "runtime-a",
		WorkspaceID:         "workspace-a",
		SessionID:           "session-a",
		RunID:               "run-a",
		MessageID:           "msg-a",
		AgentProvider:       "codex-acp",
		ProviderModel:       "gpt-5",
		Tokens:              domain.TokenUsage{Input: 100, Output: 50},
		SourceEventSequence: 1,
		ObservedAt:          now.Add(-2 * time.Second),
	}
	if _, _, err := service.ObserveExternalAgent(tracedCtx, control, obs); err != nil {
		t.Fatal(err)
	}
	var obsTP string
	var obsAttempt, obsQueueWaitMs int64
	stmt, args, err = query.NewSelectBuilder(store.renderer, externalObservationTable).
		Columns("traceparent", "attempt", "queue_wait_ms").
		Where(query.And(query.Equal("tenant_id", control.TenantID), query.Equal("observation_id", obs.ObservationID))).
		Build()
	if err != nil {
		t.Fatal(err)
	}
	if err := store.database.QueryRowContext(t.Context(), stmt, args...).Scan(&obsTP, &obsAttempt, &obsQueueWaitMs); err != nil {
		t.Fatal(err)
	}
	if obsTP != validTraceparent || obsAttempt != 1 || obsQueueWaitMs < 1500 {
		t.Fatalf("external observation trace metadata=%q attempt=%d queue_wait_ms=%d", obsTP, obsAttempt, obsQueueWaitMs)
	}
}

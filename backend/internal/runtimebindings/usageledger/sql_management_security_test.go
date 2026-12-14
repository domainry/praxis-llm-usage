package usageledger

import (
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/domainry/domainry-orm/dialect"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

func TestSQLiteManagementRateLimitIsTenantUserAndEndpointBound(t *testing.T) {
	store, _ := openUsageStore(t)
	base := domain.ManagementRateLimitRequest{
		TenantID: "tenant-a", UserID: "admin-a", EndpointPolicy: "usage.policy.create",
		Scope: domain.ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 2, WindowSeconds: 60,
	}
	for index := range 3 {
		decision, err := store.AllowManagementRequest(t.Context(), base)
		if err != nil {
			t.Fatal(err)
		}
		if decision.Allowed != (index < 2) || index == 2 && decision.RetryAfter <= 0 {
			t.Fatalf("decision[%d]=%#v", index, decision)
		}
	}
	for _, mutate := range []func(*domain.ManagementRateLimitRequest){
		func(value *domain.ManagementRateLimitRequest) { value.TenantID = "tenant-b" },
		func(value *domain.ManagementRateLimitRequest) { value.UserID = "admin-b" },
		func(value *domain.ManagementRateLimitRequest) { value.EndpointPolicy = "usage.policy.update" },
	} {
		request := base
		mutate(&request)
		decision, err := store.AllowManagementRequest(t.Context(), request)
		if err != nil || !decision.Allowed {
			t.Fatalf("isolated scope request=%#v decision=%#v error=%v", request, decision, err)
		}
	}
}

func TestSQLiteManagementRateLimitConcurrentRequestsNeverExceedLimit(t *testing.T) {
	store, _ := openUsageStore(t)
	request := domain.ManagementRateLimitRequest{
		TenantID: "tenant-a", UserID: "admin-a", EndpointPolicy: "usage.credit.adjust",
		Scope: domain.ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 4, WindowSeconds: 60,
	}
	const attempts = 12
	var wait sync.WaitGroup
	decisions := make(chan domain.ManagementRateLimitDecision, attempts)
	errorsChannel := make(chan error, attempts)
	for range attempts {
		wait.Add(1)
		go func() {
			defer wait.Done()
			decision, err := store.AllowManagementRequest(t.Context(), request)
			decisions <- decision
			errorsChannel <- err
		}()
	}
	wait.Wait()
	close(decisions)
	close(errorsChannel)
	for err := range errorsChannel {
		if err != nil {
			t.Fatal(err)
		}
	}
	var allowed int64
	for decision := range decisions {
		if decision.Allowed {
			allowed++
		}
	}
	if allowed != request.MaximumRequests {
		t.Fatalf("allowed=%d want=%d", allowed, request.MaximumRequests)
	}
}

func TestSQLiteManagementSecurityAuditPersistsOnlyApprovedFacts(t *testing.T) {
	store, _ := openUsageStore(t)
	event := domain.ManagementSecurityEvent{
		EventID: domain.Fingerprint("event-a"), Event: domain.ManagementSecurityEventRejected,
		TenantID: "tenant-a", UserID: "admin-a", AuthorizationRevision: "revision-a",
		EndpointPolicy: "usage.policy.create", Method: "POST", Reason: "rate_limited",
		OriginDigest: domain.Fingerprint("https://console.example.test"), OccurredAt: time.Now().UTC(),
	}
	if err := store.RecordManagementSecurityEvent(t.Context(), event); err != nil {
		t.Fatal(err)
	}
	var tenantID, userID, endpointPolicy, reason, originDigest string
	if err := store.database.QueryRowContext(t.Context(),
		"SELECT tenant_id, user_id, endpoint_policy, reason, origin_digest FROM usage_management_security_events WHERE event_id = ?",
		event.EventID,
	).Scan(&tenantID, &userID, &endpointPolicy, &reason, &originDigest); err != nil {
		t.Fatal(err)
	}
	if tenantID != event.TenantID || userID != event.UserID || endpointPolicy != event.EndpointPolicy ||
		reason != event.Reason || originDigest != event.OriginDigest {
		t.Fatalf("stored audit facts do not match event")
	}
	rows, err := store.database.QueryContext(t.Context(), "PRAGMA table_info(usage_management_security_events)")
	if err != nil {
		t.Fatal(err)
	}
	defer rows.Close()
	for rows.Next() {
		var sequence, notNull, primaryKey int
		var name, columnType string
		var defaultValue any
		if err := rows.Scan(&sequence, &name, &columnType, &notNull, &defaultValue, &primaryKey); err != nil {
			t.Fatal(err)
		}
		lower := strings.ToLower(name)
		for _, forbidden := range []string{"token", "body", "payload", "credential", "secret", "idempotency"} {
			if strings.Contains(lower, forbidden) {
				t.Fatalf("security audit schema exposes %q column", name)
			}
		}
	}
	if err := rows.Err(); err != nil {
		t.Fatal(err)
	}
}

func TestManagementRateLimitQueriesCarryCompleteScopeAcrossDialects(t *testing.T) {
	request := domain.ManagementRateLimitRequest{
		TenantID: "tenant-a", UserID: "admin-a", EndpointPolicy: "usage.policy.update",
		Scope: domain.ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 30, WindowSeconds: 60,
	}
	for _, name := range []string{"sqlite", "postgres", "mysql", "tidb"} {
		t.Run(name, func(t *testing.T) {
			rendererName := name
			if name == "tidb" {
				rendererName = "mysql"
			}
			renderer, err := dialect.ParseRenderer(rendererName, "", "")
			if err != nil {
				t.Fatal(err)
			}
			for _, build := range []func() (string, []any, error){
				func() (string, []any, error) { return buildManagementRateLimitBucketSelect(renderer, request) },
				func() (string, []any, error) {
					return buildManagementRateLimitBucketAdvance(renderer, request, 1, time.Now().UTC(), 2, time.Now().UTC())
				},
			} {
				statement, arguments, buildErr := build()
				if buildErr != nil {
					t.Fatal(buildErr)
				}
				for _, column := range []string{"tenant_id", "user_id", "endpoint_policy"} {
					if !strings.Contains(statement, column) {
						t.Fatalf("%s query misses %s: %s", name, column, statement)
					}
				}
				joined := make([]string, len(arguments))
				for index, value := range arguments {
					if text, ok := value.(string); ok {
						joined[index] = text
					}
				}
				for _, expected := range []string{request.TenantID, request.UserID, request.EndpointPolicy} {
					if !strings.Contains(strings.Join(joined, "\x00"), expected) {
						t.Fatalf("%s query arguments miss %q: %#v", name, expected, arguments)
					}
				}
			}
		})
	}
}

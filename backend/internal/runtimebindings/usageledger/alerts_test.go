package usageledger

import (
	"context"
	"encoding/json"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
	"testing"
	"time"
)

type alertClock struct {
	*SQLStore
	now time.Time
}

func (c *alertClock) Now() time.Time { return c.now }

func TestPostgresAlerts(t *testing.T) {
	store, app := openPostgresUsageStore(t)
	ctx := t.Context()
	cmd := policyCommand("limit", domain.ScopeTenant, "", 100)
	cmd.Period = "monthly"
	cmd.AlertThresholds = "80,100"
	manager := managementPrincipal(domain.CapabilityPolicyManage)
	manager.TenantID = "tenant-alerts"
	if _, _, err := app.CreatePolicy(ctx, manager, cmd); err != nil {
		t.Fatal(err)
	}
	if _, replay, err := app.CreatePolicy(ctx, manager, cmd); err != nil || !replay {
		t.Fatal(replay, err)
	}
	c := &alertClock{store, time.Date(2026, 1, 15, 0, 0, 0, 0, time.UTC)}
	principal := gatewayPrincipal(domain.CapabilityAdmit, domain.CapabilitySettle)
	principal.TenantID = manager.TenantID
	settle := func(id string, amount int64, want int) {
		t.Helper()
		req := admission(id, amount)
		if result, _, err := handlers.Admit(ctx, c, principal, req); err != nil || !result.Allowed {
			t.Fatal(result, err)
		}
		for i := 0; i < 2; i++ {
			if _, replay, err := handlers.Settle(ctx, c, principal, unavailableUsage(req, c.now)); err != nil || replay != (i == 1) {
				t.Fatal(replay, err)
			}
		}
		if n := tableCount(t, store, alertTable); n != want {
			t.Fatalf("got %d want %d", n, want)
		}
	}
	settle("before", 79, 0)
	settle("hit", 1, 1)
	var first string
	calls := 0
	send := func(ctx context.Context, tenant, id string, payload []byte) bool {
		calls++
		var body map[string]any
		if json.Unmarshal(payload, &body) != nil || body["event_id"] != id || tenant != manager.TenantID || body["threshold_percent"] != float64(80) {
			t.Fatal(string(payload))
		}
		if calls == 1 {
			first = id
			return false
		}
		if first != id {
			t.Fatal("unstable key")
		}
		return true
	}
	for i, offset := range []time.Duration{0, time.Second, time.Minute, 2 * time.Minute} {
		ok, err := store.DispatchAlert(ctx, c.now.Add(offset), send)
		if err != nil || ok != (i%2 == 0) {
			t.Fatal(i, ok, err)
		}
	}
	if calls != 2 {
		t.Fatal(calls)
	}
	settle("above", 7, 1)
	settle("finish", 13, 2)
	c.now = c.now.AddDate(0, 1, 0)
	settle("reset", 101, 4)
	update := domain.UpdatePolicyCommand{PolicyID: "limit", ExpectedRevision: 1, BaseCreditUnits: 100, Status: "active", AlertThresholds: "95"}
	if p, _, err := app.UpdatePolicy(ctx, manager, update); err != nil || p.AlertThresholds != "95" {
		t.Fatal(p, err)
	}
	for _, bad := range []string{"80,80", "101", "0", "99,20", "03", "1,2,3,4,5,6,7,8,9"} {
		if domain.ValidThresholds(bad) {
			t.Fatal(bad)
		}
	}
}

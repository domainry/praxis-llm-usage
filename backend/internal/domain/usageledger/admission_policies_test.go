package usageledger

import "testing"

func TestAdmissionBudgetsPerPeriod(t *testing.T) {
	m := QuotaMemberContext{TenantID: "t", UserID: "u", OrgIDs: []string{"dept"}, Roles: []string{"low", "high"}}
	p := func(id string, scope ScopeType, period string, units int64) Policy {
		return Policy{TenantID: "t", PolicyID: id, ScopeType: scope, SubjectID: id, Status: "active", Period: period, BaseCreditUnits: units}
	}
	policies := []Policy{p("org", ScopeTenant, "monthly", 100), p("dept", ScopeOrganization, "monthly", 90), p("u", ScopeUser, "monthly", 40), p("low", ScopeRole, "monthly", 10), p("high", ScopeRole, "monthly", 20), p("high", ScopeRole, "daily", 5)}
	policies[5].PolicyID = "daily"
	check := func(want string) {
		got := ""
		for _, policy := range AdmissionPolicies(policies, m) {
			got += policy.PolicyID + " "
		}
		if got != want {
			t.Fatalf("got %q expected %q", got, want)
		}
	}
	check("daily dept org u ")
	policies[2].Status = "disabled"
	check("daily dept high org ")
}

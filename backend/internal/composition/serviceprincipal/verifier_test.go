package serviceprincipal

import (
	"testing"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

func TestConfigAndCapabilitiesAreClosed(t *testing.T) {
	valid := Config{Issuer: "https://identity.example.com/runtime", TrustBundleFile: "/run/praxis/identity-jwks.json"}
	if err := valid.Validate(); err != nil {
		t.Fatal(err)
	}
	for name, mutate := range map[string]func(*Config){
		"issuer":   func(value *Config) { value.Issuer = "" },
		"bundle":   func(value *Config) { value.TrustBundleFile = "" },
		"relative": func(value *Config) { value.TrustBundleFile = "identity-jwks.json" },
	} {
		t.Run(name, func(t *testing.T) {
			candidate := valid
			mutate(&candidate)
			if candidate.Validate() == nil {
				t.Fatal("invalid verifier config accepted")
			}
		})
	}
	if grant, application, ok := capabilityGrant(domain.CapabilityAdmit); !ok || grant.Resource != "usage" || grant.Action != "admit" || application != domain.GatewayApplication {
		t.Fatalf("admission grant=%#v application=%q allowed=%t", grant, application, ok)
	}
	if grant, application, ok := capabilityGrant(domain.CapabilityObserveAgent); !ok || grant.Resource != "usage" || grant.Action != "external_observe" || application != domain.ControlApplication {
		t.Fatalf("observation grant=%#v application=%q allowed=%t", grant, application, ok)
	}
	if _, _, ok := capabilityGrant("usage.manage"); ok {
		t.Fatal("unknown service capability accepted")
	}
}

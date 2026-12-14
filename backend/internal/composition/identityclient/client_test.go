package identityclient

import (
	"net/netip"
	"testing"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

func TestConfigRejectsTenantScopedOrUnsafeIdentityEndpoint(t *testing.T) {
	t.Setenv("IDENTITY_ENDPOINT", "https://identity.example.test")
	t.Setenv("IDENTITY_ISSUER", "https://identity.example.test")
	t.Setenv("IDENTITY_BROWSER_APPLICATION_CREDENTIAL", "usage-browser-credential")
	t.Setenv("PRAXIS_IDENTITY_CATALOG_TENANT_ID", "tenant-catalog")
	t.Setenv("IDENTITY_SERVICE_ACCESS_TOKEN", "service-credential")
	t.Setenv("PRAXIS_LLM_USAGE_DEVELOPMENT", "false")
	if _, err := ConfigFromEnvironment(); err == nil {
		t.Fatal("static usage Identity credential was accepted")
	}
	t.Setenv("IDENTITY_SERVICE_ACCESS_TOKEN", "")
	t.Setenv("IDENTITY_TENANT_ID", "tenant-a")
	if _, err := ConfigFromEnvironment(); err == nil {
		t.Fatal("tenant-scoped Identity binding was accepted")
	}

	t.Setenv("IDENTITY_TENANT_ID", "")
	for _, endpoint := range []string{
		"http://identity.example.test", "https://identity.example.test/path", "https://user@identity.example.test",
		"https://identity.example.test?token=secret", "https://127.0.0.1",
	} {
		t.Setenv("IDENTITY_ENDPOINT", endpoint)
		if _, err := ConfigFromEnvironment(); err == nil {
			t.Fatalf("unsafe endpoint %q was accepted", endpoint)
		}
	}
}

func TestDevelopmentIdentityEndpointIsExplicit(t *testing.T) {
	if _, err := validatedEndpoint("http://127.0.0.1:31940", true, ""); err != nil {
		t.Fatal(err)
	}
	for _, endpoint := range []string{"http://10.0.0.1:31940", "http://identity.example.test:31940"} {
		if _, err := validatedEndpoint(endpoint, true, ""); err == nil {
			t.Fatalf("non-loopback development endpoint %q was accepted", endpoint)
		}
	}
	if _, err := validatedEndpoint("http://identity:31810", true, "identity"); err != nil {
		t.Fatalf("explicit Docker Identity endpoint rejected: %v", err)
	}
	for _, value := range []string{
		"127.0.0.1", "168.63.129.16", "169.254.169.254", "100.64.0.1",
		"ff02::1", "64:ff9b::a9fe:a9fe", "64:ff9b:1::a9fe:a9fe", "fd00:ec2::254", "fd20:ce::254",
	} {
		if allowedIdentityAddress(netip.MustParseAddr(value), false, "identity.example.test", false) {
			t.Fatalf("production Identity client allowed forbidden address %s", value)
		}
		if allowedIdentityAddress(netip.MustParseAddr(value), true, "identity", true) {
			t.Fatalf("development Identity client allowed forbidden address %s", value)
		}
	}
	if !allowedIdentityAddress(netip.MustParseAddr("10.0.0.8"), true, "identity", true) {
		t.Fatal("explicit development Identity service address was rejected")
	}
}

func TestConfigAcceptsPrivateBrowserCredentialFile(t *testing.T) {
	config := Config{
		Endpoint: "https://identity.example.test", Issuer: "https://identity.example.test", CatalogTenantID: "tenant-catalog",
		BrowserCredentialFile: "/run/secrets/usage-browser-credential",
	}
	if err := config.Validate(); err != nil {
		t.Fatal(err)
	}
	config.BrowserCredential = "duplicate"
	if err := config.Validate(); err == nil {
		t.Fatal("multiple browser credential sources were accepted")
	}
}

func TestPermissionCatalogOwnsExactLocalizedUsageCapabilities(t *testing.T) {
	definitions := permissionDefinitions()
	request, err := identitysdk.NewPermissionReconcileRequest(permissionSourceOwner, "", definitions)
	if err != nil {
		t.Fatal(err)
	}
	expected := map[string]bool{
		domain.CapabilityOwnRead: true, domain.CapabilityTenantRead: true,
		domain.CapabilityPolicyManage: true, domain.CapabilityCreditAdjust: true,
	}
	if len(request.Definitions) != len(expected) {
		t.Fatalf("definitions=%d", len(request.Definitions))
	}
	for _, definition := range request.Definitions {
		if !expected[definition.PermissionKey] {
			t.Fatalf("unexpected permission %q", definition.PermissionKey)
		}
		for _, locale := range []string{"en", "zh-CN", "ja"} {
			if definition.I18n[locale].Label == "" {
				t.Fatalf("permission %q missing %s label", definition.PermissionKey, locale)
			}
		}
	}
}

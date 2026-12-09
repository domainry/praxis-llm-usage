package serviceprincipal

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/domainry/praxis-identity/serviceidentity"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

const gatewayApplication = "praxis-llm-gateway"

type Config struct {
	Issuer          string
	TrustBundleFile string
}

func ConfigFromEnvironment() (Config, error) {
	config := Config{
		Issuer:          strings.TrimSpace(os.Getenv("PRAXIS_IDENTITY_RUNTIME_ISSUER")),
		TrustBundleFile: strings.TrimSpace(os.Getenv("PRAXIS_IDENTITY_TRUST_BUNDLE_FILE")),
	}
	if err := config.Validate(); err != nil {
		return Config{}, err
	}
	return config, nil
}

func (config Config) Validate() error {
	if strings.TrimSpace(config.Issuer) == "" || strings.TrimSpace(config.TrustBundleFile) == "" ||
		!filepath.IsAbs(strings.TrimSpace(config.TrustBundleFile)) {
		return errors.New("Praxis service principal issuer and absolute trust bundle file are required")
	}
	return nil
}

type Verifier struct {
	identity *serviceidentity.Verifier
	now      func() time.Time
}

func Open(config Config) (*Verifier, error) {
	if err := config.Validate(); err != nil {
		return nil, err
	}
	identity, err := serviceidentity.LoadVerifier(
		strings.TrimSpace(config.Issuer),
		strings.TrimSpace(config.TrustBundleFile),
	)
	if err != nil {
		return nil, err
	}
	return &Verifier{identity: identity, now: func() time.Time { return time.Now().UTC() }}, nil
}

func OpenFromEnvironment() (*Verifier, error) {
	config, err := ConfigFromEnvironment()
	if err != nil {
		return nil, err
	}
	return Open(config)
}

func (verifier *Verifier) Verify(ctx context.Context, token, capability string) (domain.ServicePrincipal, error) {
	grant, ok := capabilityGrant(capability)
	if verifier == nil || verifier.identity == nil || verifier.now == nil || ctx == nil || !ok || ctx.Err() != nil {
		return domain.ServicePrincipal{}, domain.ErrForbidden
	}
	principal, err := verifier.identity.Verify(token, domain.UsageAudience, grant, verifier.now().UTC())
	if err != nil || principal.Subject != "service:"+gatewayApplication || principal.ApplicationKey != gatewayApplication ||
		principal.Assurance != serviceidentity.WorkloadKeyAssurance || len(principal.Grants) != 1 || principal.Grants[0] != grant {
		return domain.ServicePrincipal{}, domain.ErrForbidden
	}
	return domain.ServicePrincipal{
		TenantID: principal.TenantID, ApplicationID: principal.ApplicationKey,
		AuthorizationRevision: principal.AuthorizationRevision,
		Capabilities:          map[string]struct{}{capability: {}},
	}, nil
}

func capabilityGrant(capability string) (serviceidentity.Grant, bool) {
	switch capability {
	case domain.CapabilityAdmit:
		return serviceidentity.Grant{Resource: "usage", Action: "admit"}, true
	case domain.CapabilitySettle:
		return serviceidentity.Grant{Resource: "usage", Action: "settle"}, true
	default:
		return serviceidentity.Grant{}, false
	}
}

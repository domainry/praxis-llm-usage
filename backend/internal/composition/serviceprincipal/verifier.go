package serviceprincipal

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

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

const maximumServiceTokenLifetime = 5*time.Minute + 30*time.Second

var (
	monitoringSnapshotGrant = serviceidentity.Grant{Resource: "monitoring.snapshot", Action: "read"}
	monitoringMetricsGrant  = serviceidentity.Grant{Resource: "monitoring.metrics", Action: "read"}
)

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

func (verifier *Verifier) IdentityVerifier() *serviceidentity.Verifier {
	if verifier == nil {
		return nil
	}
	return verifier.identity
}

func (verifier *Verifier) Verify(ctx context.Context, token, capability string) (domain.ServicePrincipal, error) {
	grant, application, ok := capabilityGrant(capability)
	if verifier == nil || verifier.identity == nil || verifier.now == nil || ctx == nil || !ok || ctx.Err() != nil {
		return domain.ServicePrincipal{}, domain.ErrForbidden
	}
	now := verifier.now().UTC()
	principal, err := verifier.identity.Verify(token, domain.UsageAudience, grant, now)
	if err != nil || principal.Subject != "service:"+application || principal.ApplicationKey != application ||
		principal.Audience != domain.UsageAudience || principal.Assurance != serviceidentity.WorkloadKeyAssurance ||
		len(principal.Grants) != 1 || principal.Grants[0] != grant || principal.ExpiresAt.After(now.Add(maximumServiceTokenLifetime)) {
		return domain.ServicePrincipal{}, domain.ErrForbidden
	}
	return domain.ServicePrincipal{
		TenantID: principal.TenantID, ApplicationID: principal.ApplicationKey,
		AuthorizationRevision: principal.AuthorizationRevision,
		Capabilities:          map[string]struct{}{capability: {}},
	}, nil
}

func (verifier *Verifier) VerifyMonitoring(
	token string,
	audience string,
	grant serviceidentity.Grant,
	now time.Time,
) (serviceidentity.Principal, error) {
	if verifier == nil || verifier.identity == nil || audience != domain.UsageAudience ||
		grant != monitoringSnapshotGrant && grant != monitoringMetricsGrant || now.IsZero() {
		return serviceidentity.Principal{}, serviceidentity.ErrForbidden
	}
	return verifier.identity.Verify(token, audience, grant, now.UTC())
}

func capabilityGrant(capability string) (serviceidentity.Grant, string, bool) {
	switch capability {
	case domain.CapabilityAdmit:
		return serviceidentity.Grant{Resource: "usage", Action: "admit"}, domain.GatewayApplication, true
	case domain.CapabilitySettle:
		return serviceidentity.Grant{Resource: "usage", Action: "settle"}, domain.GatewayApplication, true
	case domain.CapabilityObserveAgent:
		return serviceidentity.Grant{Resource: "usage", Action: "external_observe"}, domain.ControlApplication, true
	default:
		return serviceidentity.Grant{}, "", false
	}
}

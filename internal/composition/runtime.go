package composition

import (
	"context"
	"errors"
	"net/http"
	"os"
	"strings"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identitybrowser "github.com/domainry/domainry-identity-sdk/browsergateway"
	"github.com/domainry/praxis-identity/serviceidentity"
	"github.com/domainry/praxis-llm-usage/internal/composition/databasehost"
	"github.com/domainry/praxis-llm-usage/internal/composition/identityclient"
	"github.com/domainry/praxis-llm-usage/internal/composition/serviceprincipal"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
	browseridentity "github.com/domainry/praxis-llm-usage/internal/httpapi/browseridentity"
	frontendhttp "github.com/domainry/praxis-llm-usage/internal/httpapi/frontendmodule"
	httpusage "github.com/domainry/praxis-llm-usage/internal/httpapi/usage"
	ledgerbindings "github.com/domainry/praxis-llm-usage/internal/runtimebindings/usageledger"
)

type Runtime struct {
	Handler  http.Handler
	host     *databasehost.Host
	identity *identityclient.Client
	ledger   *ledgerbindings.SQLStore
}

func Build(ctx context.Context) (*Runtime, error) {
	verifier, err := serviceprincipal.OpenFromEnvironment()
	if err != nil {
		return nil, err
	}
	return build(ctx, verifier)
}

func build(ctx context.Context, verifier httpusage.ServicePrincipalVerifier) (*Runtime, error) {
	config, err := databasehost.ConfigFromEnvironment()
	if err != nil {
		return nil, err
	}
	host, err := databasehost.Open(ctx, config)
	if err != nil {
		return nil, err
	}
	coordinator, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		_ = host.Close()
		return nil, err
	}
	if err := ledgerbindings.ApplyMigrations(ctx, coordinator, host.Database(), host.Profile(), host.Renderer()); err != nil {
		_ = host.Close()
		return nil, err
	}
	ledger, err := ledgerbindings.NewSQLStore(host.Database(), host.Profile(), host.Renderer(), host.Driver())
	if err != nil {
		_ = host.Close()
		return nil, err
	}
	frontend, err := frontendhttp.NewRoutes()
	if err != nil {
		_ = host.Close()
		return nil, err
	}
	router := http.NewServeMux()
	router.Handle(frontendhttp.ModuleBasePath+"/", frontend)
	router.Handle("/", httpusage.NewHealth(host.Ping))
	if verifier != nil {
		service, serviceErr := httpusage.NewService(httpusage.ServiceDependencies{
			Verifier: verifier, Application: usageServiceApplication{ledger: ledger, clock: systemClock{}},
		})
		if serviceErr != nil {
			_ = host.Close()
			return nil, serviceErr
		}
		router.Handle(httpusage.ServiceAdmissionPath, service)
		router.Handle(httpusage.ServiceSettlementPath, service)
	}
	managementEnabled, err := booleanEnvironment("PRAXIS_LLM_USAGE_MANAGEMENT_ENABLED")
	if err != nil {
		_ = host.Close()
		return nil, err
	}
	var identity *identityclient.Client
	if managementEnabled {
		identityConfig, configErr := identityclient.ConfigFromEnvironment()
		if configErr != nil {
			_ = host.Close()
			return nil, configErr
		}
		identity, err = identityclient.Open(ctx, identityConfig)
		if err != nil {
			_ = host.Close()
			return nil, err
		}
		serviceIdentity, serviceIdentityErr := serviceidentity.NewClient(serviceidentity.ClientConfig{
			Endpoint: identityConfig.Endpoint, ApplicationKey: domain.UsageAudience,
			KeyID:           strings.TrimSpace(os.Getenv("PRAXIS_LLM_USAGE_WORKLOAD_KEY_ID")),
			PrivateKeyFile:  strings.TrimSpace(os.Getenv("PRAXIS_LLM_USAGE_WORKLOAD_PRIVATE_KEY_FILE")),
			Development:     identityConfig.Development,
			DevelopmentHost: identityConfig.DevelopmentHost,
		})
		if serviceIdentityErr != nil {
			_ = identity.Close(context.Background())
			_ = host.Close()
			return nil, serviceIdentityErr
		}
		if err = identityclient.ReconcilePermissions(ctx, serviceIdentity, identityConfig.CatalogTenantID); err != nil {
			_ = identity.Close(context.Background())
			_ = host.Close()
			return nil, err
		}
		management, managementErr := httpusage.NewManagement(httpusage.ManagementDependencies{
			Authenticator: identity.Authenticator(), Authorization: identity.Authorization(),
			Application: usageManagementApplication{ledger: ledger, clock: systemClock{}},
			Clock:       systemClock{}, RateLimiter: ledger, Auditor: ledger,
			AllowedOrigins: managementAllowedOrigins(), Development: identityConfig.Development,
		})
		if managementErr != nil {
			_ = identity.Close(context.Background())
			_ = host.Close()
			return nil, managementErr
		}
		router.Handle(httpusage.ManagementBasePath+"/", management)
		browserGateway, browserErr := identity.BrowserGateway(identitybrowser.Config{
			AllowGlobalApplication: true,
			ApplicationKey:         identitysdk.ApplicationKey(domain.UsageAudience),
			Cookie: identitybrowser.CookieConfig{
				Name: "praxis_usage_identity_refresh", Path: browseridentity.BasePath, Secure: !identityConfig.Development, SameSite: http.SameSiteLaxMode,
			},
		})
		if browserErr != nil {
			_ = identity.Close(context.Background())
			_ = host.Close()
			return nil, browserErr
		}
		browserRoutes, browserErr := browseridentity.NewRoutes(browserGateway)
		if browserErr != nil {
			_ = identity.Close(context.Background())
			_ = host.Close()
			return nil, browserErr
		}
		router.Handle(browseridentity.BasePath+"/", browserRoutes)
	}
	return &Runtime{Handler: router, host: host, identity: identity, ledger: ledger}, nil
}

type usageManagementApplication struct {
	ledger *ledgerbindings.SQLStore
	clock  handlers.Clock
}

func (application usageManagementApplication) UsageOverview(ctx context.Context, scope handlers.DataScope, value handlers.TimeRange) (handlers.UsageOverview, error) {
	return application.ledger.UsageOverview(ctx, scope, value)
}

func (application usageManagementApplication) UsageInvocations(ctx context.Context, scope handlers.DataScope, value handlers.TimeRange, page handlers.Page) (handlers.InvocationList, error) {
	return application.ledger.UsageInvocations(ctx, scope, value, page)
}

func (application usageManagementApplication) UsageLedger(ctx context.Context, scope handlers.DataScope, value handlers.TimeRange, page handlers.Page) (handlers.LedgerList, error) {
	return application.ledger.UsageLedger(ctx, scope, value, page)
}

func (application usageManagementApplication) UsagePolicies(ctx context.Context, tenantID string, page handlers.PolicyPage) (handlers.PolicyList, error) {
	return application.ledger.UsagePolicies(ctx, tenantID, page)
}

func (application usageManagementApplication) CreatePolicy(ctx context.Context, principal domain.ManagementPrincipal, command handlers.CreatePolicyCommand) (domain.Policy, bool, error) {
	return handlers.CreatePolicy(ctx, application.ledger, application.clock, principal, command)
}

func (application usageManagementApplication) UpdatePolicy(ctx context.Context, principal domain.ManagementPrincipal, command handlers.UpdatePolicyCommand) (domain.Policy, bool, error) {
	return handlers.UpdatePolicy(ctx, application.ledger, application.clock, principal, command)
}

func (application usageManagementApplication) AdjustCredits(ctx context.Context, principal domain.ManagementPrincipal, command handlers.AdjustCreditsCommand) (domain.CreditAdjustment, bool, error) {
	return handlers.AdjustCredits(ctx, application.ledger, application.clock, principal, command)
}

type usageServiceApplication struct {
	ledger *ledgerbindings.SQLStore
	clock  handlers.Clock
}

func (application usageServiceApplication) Admit(
	ctx context.Context,
	principal domain.ServicePrincipal,
	request domain.AdmissionRequest,
) (domain.AdmissionSnapshot, bool, error) {
	return handlers.Admit(ctx, application.ledger, application.clock, principal, request)
}

func (application usageServiceApplication) Settle(
	ctx context.Context,
	principal domain.ServicePrincipal,
	evidence domain.InvocationEvidence,
) (domain.Settlement, bool, error) {
	return handlers.Settle(ctx, application.ledger, application.clock, principal, evidence)
}

type systemClock struct{}

func (systemClock) Now() time.Time { return time.Now().UTC() }

func (runtime *Runtime) Close() error {
	if runtime == nil {
		return nil
	}
	var identityErr error
	if runtime.identity != nil {
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		identityErr = runtime.identity.Close(ctx)
		cancel()
	}
	var hostErr error
	if runtime.host != nil {
		hostErr = runtime.host.Close()
	}
	return errors.Join(identityErr, hostErr)
}

func BindHost() string {
	return environment("PRAXIS_LLM_USAGE_BIND_HOST", "0.0.0.0")
}

func environment(name, fallback string) string {
	value := strings.TrimSpace(os.Getenv(name))
	if value == "" {
		return fallback
	}
	return value
}

func booleanEnvironment(name string) (bool, error) {
	value := strings.TrimSpace(os.Getenv(name))
	if value == "" || value == "false" {
		return false, nil
	}
	if value == "true" {
		return true, nil
	}
	return false, errors.New(name + " must be true or false")
}

func managementAllowedOrigins() []string {
	value := strings.TrimSpace(os.Getenv("PRAXIS_LLM_USAGE_MANAGEMENT_ALLOWED_ORIGINS"))
	if value == "" {
		return nil
	}
	parts := strings.Split(value, ",")
	for index := range parts {
		parts[index] = strings.TrimSpace(parts[index])
	}
	return parts
}

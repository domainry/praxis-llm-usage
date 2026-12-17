package composition

import (
	"context"
	"errors"
	"net/http"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identitybrowser "github.com/domainry/domainry-identity-sdk/browsergateway"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	"github.com/domainry/praxis-llm-usage/internal/composition/databasehost"
	"github.com/domainry/praxis-llm-usage/internal/composition/identityclient"
	"github.com/domainry/praxis-llm-usage/internal/composition/serviceprincipal"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
	httpapi "github.com/domainry/praxis-llm-usage/internal/httpapi"
	browseridentity "github.com/domainry/praxis-llm-usage/internal/httpapi/browseridentity"
	frontendhttp "github.com/domainry/praxis-llm-usage/internal/httpapi/frontendmodule"
	httpusage "github.com/domainry/praxis-llm-usage/internal/httpapi/usage"
	monitoringhttp "github.com/domainry/praxis-llm-usage/internal/httpapi/usagemonitoring"
	ledgerbindings "github.com/domainry/praxis-llm-usage/internal/runtimebindings/usageledger"
	monitoringbindings "github.com/domainry/praxis-llm-usage/internal/runtimebindings/usagemonitoring"
)

type Runtime struct {
	stopAlerts func()
	Handler    http.Handler
	host       *databasehost.Host
	identity   *identityclient.Client
	ledger     *ledgerbindings.SQLStore
}

func Build(ctx context.Context) (*Runtime, error) {
	options, err := LoadOptions()
	if err != nil {
		return nil, err
	}
	verifier, err := serviceprincipal.Open(options.ServicePrincipal)
	if err != nil {
		return nil, err
	}
	return buildWithOptions(ctx, options, verifier, verifier)
}

func buildWithOptions(
	ctx context.Context,
	options Options,
	verifier httpusage.ServicePrincipalVerifier,
	monitoringVerifier monitoringhttp.ServicePrincipalVerifier,
) (*Runtime, error) {
	hooks, err := parseWebhooks(environment("PRAXIS_LLM_USAGE_QUOTA_WEBHOOKS", ""))
	if err != nil {
		return nil, err
	}
	host, err := databasehost.Open(ctx, options.Database)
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
	monitoringSource, err := ledgerbindings.NewSQLMonitoringSource(host.Database(), host.Renderer())
	if err != nil {
		_ = host.Close()
		return nil, err
	}
	monitoringRecorder := monitoringbindings.NewRecorder()
	monitoringProviders, err := monitoringbindings.NewProviderFactory(monitoringSource, monitoringRecorder)
	if err != nil {
		_ = host.Close()
		return nil, err
	}
	capabilities := &usageCapabilities{SQLStore: ledger, clock: systemClock{}}
	frontend, err := frontendhttp.NewRoutes()
	if err != nil {
		_ = host.Close()
		return nil, err
	}
	routerDependencies := httpapi.RouterDependencies{
		Health: httpusage.NewHealth(host.Ping), FrontendModule: frontend,
	}
	if verifier != nil {
		application := observeUsageApplication(
			usageServiceApplication{capabilities: capabilities},
			monitoringRecorder,
		)
		service, serviceErr := httpusage.NewService(httpusage.ServiceDependencies{
			Verifier: verifier, Application: application,
		})
		if serviceErr != nil {
			_ = host.Close()
			return nil, serviceErr
		}
		routerDependencies.Service = service
	}
	if monitoringVerifier != nil {
		monitoring, monitoringErr := monitoringhttp.NewRoutes(monitoringVerifier, monitoringProviders)
		if monitoringErr != nil {
			_ = host.Close()
			return nil, monitoringErr
		}
		routerDependencies.Monitoring = monitoring
	}
	var identity *identityclient.Client
	if options.ManagementEnabled {
		if options.Identity == nil {
			_ = host.Close()
			return nil, errors.New("usage management Identity configuration is required")
		}
		identityConfig := *options.Identity
		identity, err = identityclient.Open(ctx, identityConfig)
		if err != nil {
			_ = host.Close()
			return nil, err
		}
		serviceIdentity, serviceIdentityErr := serviceidentity.NewClient(serviceidentity.ClientConfig{
			Endpoint: identityConfig.Endpoint, ApplicationKey: domain.UsageAudience,
			KeyID:           options.WorkloadKeyID,
			PrivateKeyFile:  options.WorkloadPrivateKeyFile,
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
			WebhookConfigured: hooks.configured, Authenticator: identity.Authenticator(), Authorization: identity.Authorization(),
			Application: usageManagementApplication{ledger: ledger, capabilities: capabilities},
			Clock:       systemClock{}, RateLimiter: ledger, Auditor: ledger,
			AllowedOrigins: options.ManagementOrigins, Development: identityConfig.Development,
		})
		if managementErr != nil {
			_ = identity.Close(context.Background())
			_ = host.Close()
			return nil, managementErr
		}
		routerDependencies.Management = management
		topupStore, topupStoreErr := ledgerbindings.NewSQLTopupStore(host.Database(), host.Driver())
		if topupStoreErr != nil {
			_ = identity.Close(context.Background())
			_ = host.Close()
			return nil, topupStoreErr
		}
		topupHandler, topupHandlerErr := httpusage.NewTopupHandler(identity.Authenticator(), topupStore, usageManagementApplication{ledger: ledger, capabilities: capabilities})
		if topupHandlerErr != nil {
			_ = identity.Close(context.Background())
			_ = host.Close()
			return nil, topupHandlerErr
		}
		routerDependencies.Topup = topupHandler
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
		routerDependencies.BrowserIdentity = browserRoutes
		if provider, ok := monitoringVerifier.(interface {
			IdentityVerifier() *serviceidentity.Verifier
		}); ok && provider.IdentityVerifier() != nil {
			usageRoutes, usageErr := httpusage.NewPermissionUsageRoutes(provider.IdentityVerifier(), identityConfig.CatalogTenantID)
			if usageErr != nil {
				_ = identity.Close(context.Background())
				_ = host.Close()
				return nil, usageErr
			}
			routerDependencies.PermissionUsages = usageRoutes
		}
	}
	router, err := httpapi.NewRouter(routerDependencies)
	if err != nil {
		if identity != nil {
			_ = identity.Close(context.Background())
		}
		_ = host.Close()
		return nil, err
	}
	rt := &Runtime{Handler: router, host: host, identity: identity, ledger: ledger}
	rt.startAlerts(ctx, hooks)
	return rt, nil
}

type usageManagementApplication struct {
	ledger       *ledgerbindings.SQLStore
	capabilities *usageCapabilities
}

func (application usageManagementApplication) ReadPolicies(ctx context.Context, principal domain.ManagementPrincipal, page domain.PolicyPage) (domain.PolicyList, error) {
	return handlers.ReadTenantPolicies(ctx, application.ledger, principal, page)
}

func (application usageManagementApplication) ReadOverview(ctx context.Context, principal domain.ManagementPrincipal, scope domain.DataScopeKind, value domain.TimeRange) (domain.UsageOverview, error) {
	if scope == domain.DataScopeOwn {
		return handlers.ReadOwnOverview(ctx, application.ledger, principal, value)
	}
	return handlers.ReadTenantOverview(ctx, application.ledger, principal, value)
}

func (application usageManagementApplication) ReadInvocations(ctx context.Context, principal domain.ManagementPrincipal, scope domain.DataScopeKind, value domain.TimeRange, page domain.Page) (domain.InvocationList, error) {
	if scope == domain.DataScopeOwn {
		return handlers.ReadOwnInvocations(ctx, application.ledger, principal, value, page)
	}
	return handlers.ReadTenantInvocations(ctx, application.ledger, principal, value, page)
}

func (application usageManagementApplication) ReadLedger(ctx context.Context, principal domain.ManagementPrincipal, scope domain.DataScopeKind, value domain.TimeRange, page domain.Page) (domain.LedgerList, error) {
	if scope == domain.DataScopeOwn {
		return handlers.ReadOwnLedger(ctx, application.ledger, principal, value, page)
	}
	return handlers.ReadTenantLedger(ctx, application.ledger, principal, value, page)
}

func (application usageManagementApplication) CreatePolicy(ctx context.Context, principal domain.ManagementPrincipal, command domain.CreatePolicyCommand) (domain.Policy, bool, error) {
	return handlers.CreatePolicy(ctx, application.capabilities, principal, command)
}

func (application usageManagementApplication) UpdatePolicy(ctx context.Context, principal domain.ManagementPrincipal, command domain.UpdatePolicyCommand) (domain.Policy, bool, error) {
	return handlers.UpdatePolicy(ctx, application.capabilities, principal, command)
}

func (application usageManagementApplication) AdjustCredits(ctx context.Context, principal domain.ManagementPrincipal, command domain.AdjustCreditsCommand) (domain.CreditAdjustment, bool, error) {
	return handlers.AdjustCredits(ctx, application.capabilities, principal, command)
}

type usageServiceApplication struct {
	capabilities *usageCapabilities
}

func (application usageServiceApplication) Admit(
	ctx context.Context,
	principal domain.ServicePrincipal,
	request domain.AdmissionRequest,
) (domain.AdmissionSnapshot, bool, error) {
	return handlers.Admit(ctx, application.capabilities, principal, request)
}

func (application usageServiceApplication) Settle(
	ctx context.Context,
	principal domain.ServicePrincipal,
	evidence domain.InvocationEvidence,
) (domain.Settlement, bool, error) {
	return handlers.Settle(ctx, application.capabilities, principal, evidence)
}

func (application usageServiceApplication) ObserveExternalAgent(
	ctx context.Context,
	principal domain.ServicePrincipal,
	observation domain.ExternalAgentUsageObservation,
) (domain.ExternalAgentUsageRecord, bool, error) {
	return handlers.ObserveExternalAgent(ctx, application.capabilities, principal, observation)
}

type usageCapabilities struct {
	*ledgerbindings.SQLStore
	clock systemClock
}

func (capabilities *usageCapabilities) Now() time.Time { return capabilities.clock.Now() }

type systemClock struct{}

func (systemClock) Now() time.Time { return time.Now().UTC() }

func (runtime *Runtime) Close() error {
	if runtime == nil {
		return nil
	}
	if runtime.stopAlerts != nil {
		runtime.stopAlerts()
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

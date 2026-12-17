package httpapi

import (
	"errors"
	"net/http"

	monitoringsdk "github.com/domainry/domainry-monitoring-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	"github.com/domainry/praxis-llm-usage/internal/httpapi/browseridentity"
	"github.com/domainry/praxis-llm-usage/internal/httpapi/frontendmodule"
	"github.com/domainry/praxis-llm-usage/internal/httpapi/tracecontext"
	"github.com/domainry/praxis-llm-usage/internal/httpapi/usage"
	"github.com/domainry/praxis-llm-usage/internal/httpapi/usagemonitoring"
)

type RouterDependencies struct {
	Health           http.Handler
	FrontendModule   http.Handler
	Service          http.Handler
	Monitoring       http.Handler
	Management       http.Handler
	Topup            http.Handler
	BrowserIdentity  http.Handler
	PermissionUsages http.Handler
}

func NewRouter(dependencies RouterDependencies) (http.Handler, error) {
	if dependencies.Health == nil || dependencies.FrontendModule == nil {
		return nil, errors.New("usage HTTP router dependencies are required")
	}
	router := http.NewServeMux()
	router.Handle("/live", dependencies.Health)
	router.Handle("/ready", dependencies.Health)
	router.Handle(frontendmodule.ModuleBasePath+"/", dependencies.FrontendModule)
	if dependencies.Service != nil {
		router.Handle(usage.ServiceAdmissionPath, dependencies.Service)
		router.Handle(usage.ServiceSettlementPath, dependencies.Service)
		router.Handle(usage.ServiceExternalAgentObservationPath, dependencies.Service)
	}
	if dependencies.Monitoring != nil {
		router.Handle(usagemonitoring.MetricsPath, dependencies.Monitoring)
		router.Handle(monitoringsdk.InternalDescriptorPath, dependencies.Monitoring)
		router.Handle(monitoringsdk.InternalSnapshotPath, dependencies.Monitoring)
	}
	if dependencies.PermissionUsages != nil {
		router.Handle(serviceidentity.PermissionUsagePath, dependencies.PermissionUsages)
	}
	if dependencies.Management != nil || dependencies.BrowserIdentity != nil {
		if dependencies.Management == nil || dependencies.BrowserIdentity == nil {
			return nil, errors.New("usage management HTTP dependencies are incomplete")
		}
		router.Handle(usage.ManagementBasePath+"/", dependencies.Management)
		if dependencies.Topup != nil {
			router.Handle("/internal/workflow/v1", dependencies.Topup)
			router.Handle(usage.ManagementTopupBasePath, dependencies.Topup)
			router.Handle(usage.ManagementTopupBasePath+"/", dependencies.Topup)
			router.Handle(usage.ManagementZeroUsageBasePath, dependencies.Topup)
		}
		router.Handle(browseridentity.BasePath+"/", dependencies.BrowserIdentity)
	}
	return tracecontext.WrapW3CTraceparent(router), nil
}

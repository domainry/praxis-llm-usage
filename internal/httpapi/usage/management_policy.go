package usage

import (
	"errors"
	"net/http"
	"slices"
	"strings"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
)

const ManagementBasePath = "/api/usage-management/v1"

type ManagementEndpointPolicy struct {
	ID              string
	Method          string
	Path            string
	Capability      string
	Scope           handlers.DataScopeKind
	Resource        string
	Write           bool
	BodyLimit       int64
	MaximumRequests int64
	WindowSeconds   int64
	AccessObject    string
	AccessAction    string
}

var managementEndpointPolicies = []ManagementEndpointPolicy{
	{ID: "usage.own.overview", Method: http.MethodGet, Path: ManagementBasePath + "/me/overview", Capability: domain.CapabilityOwnRead, Scope: handlers.DataScopeOwn, Resource: "overview", MaximumRequests: 120, WindowSeconds: 60},
	{ID: "usage.own.invocations", Method: http.MethodGet, Path: ManagementBasePath + "/me/invocations", Capability: domain.CapabilityOwnRead, Scope: handlers.DataScopeOwn, Resource: "invocations", MaximumRequests: 120, WindowSeconds: 60},
	{ID: "usage.own.ledger", Method: http.MethodGet, Path: ManagementBasePath + "/me/ledger", Capability: domain.CapabilityOwnRead, Scope: handlers.DataScopeOwn, Resource: "ledger", MaximumRequests: 120, WindowSeconds: 60},
	{ID: "usage.tenant.overview", Method: http.MethodGet, Path: ManagementBasePath + "/tenant/overview", Capability: domain.CapabilityTenantRead, Scope: handlers.DataScopeTenant, Resource: "overview", MaximumRequests: 120, WindowSeconds: 60},
	{ID: "usage.tenant.invocations", Method: http.MethodGet, Path: ManagementBasePath + "/tenant/invocations", Capability: domain.CapabilityTenantRead, Scope: handlers.DataScopeTenant, Resource: "invocations", MaximumRequests: 120, WindowSeconds: 60},
	{ID: "usage.tenant.ledger", Method: http.MethodGet, Path: ManagementBasePath + "/tenant/ledger", Capability: domain.CapabilityTenantRead, Scope: handlers.DataScopeTenant, Resource: "ledger", MaximumRequests: 120, WindowSeconds: 60},
	{ID: "usage.policy.list", Method: http.MethodGet, Path: ManagementBasePath + "/tenant/policies", Capability: domain.CapabilityPolicyManage, Scope: handlers.DataScopeTenant, Resource: "policies", MaximumRequests: 120, WindowSeconds: 60},
	{ID: "usage.policy.create", Method: http.MethodPost, Path: ManagementBasePath + "/tenant/policies/create", Capability: domain.CapabilityPolicyManage, Scope: handlers.DataScopeTenant, Resource: "policy_create", Write: true, BodyLimit: 4 << 10, MaximumRequests: 30, WindowSeconds: 60, AccessObject: "usage.policy", AccessAction: "manage"},
	{ID: "usage.policy.update", Method: http.MethodPost, Path: ManagementBasePath + "/tenant/policies/update", Capability: domain.CapabilityPolicyManage, Scope: handlers.DataScopeTenant, Resource: "policy_update", Write: true, BodyLimit: 4 << 10, MaximumRequests: 30, WindowSeconds: 60, AccessObject: "usage.policy", AccessAction: "manage"},
	{ID: "usage.credit.adjust", Method: http.MethodPost, Path: ManagementBasePath + "/tenant/credit-adjustments", Capability: domain.CapabilityCreditAdjust, Scope: handlers.DataScopeTenant, Resource: "credit_adjust", Write: true, BodyLimit: 4 << 10, MaximumRequests: 30, WindowSeconds: 60, AccessObject: "usage.credit", AccessAction: "adjust"},
}

func ManagementEndpointPolicies() []ManagementEndpointPolicy {
	return slices.Clone(managementEndpointPolicies)
}

func validateManagementEndpointPolicies(values []ManagementEndpointPolicy) error {
	if len(values) == 0 {
		return errors.New("usage management endpoint policies are required")
	}
	ids, routes := map[string]struct{}{}, map[string]struct{}{}
	for _, value := range values {
		key := value.Method + " " + value.Path
		rateLimit := domain.ManagementRateLimitRequest{
			TenantID: "tenant", UserID: "user", EndpointPolicy: value.ID,
			Scope:           domain.ManagementRateLimitScopeTenantUserEndpoint,
			MaximumRequests: value.MaximumRequests, WindowSeconds: value.WindowSeconds,
		}
		if !domain.ValidIdentity(value.ID) ||
			!strings.HasPrefix(value.Path, ManagementBasePath+"/") ||
			(value.Scope != handlers.DataScopeOwn && value.Scope != handlers.DataScopeTenant) ||
			rateLimit.Validate() != nil ||
			!validManagementEndpointContract(value) {
			return errors.New("usage management endpoint policy is invalid")
		}
		if _, duplicate := ids[value.ID]; duplicate {
			return errors.New("usage management endpoint policy ID is duplicated")
		}
		if _, duplicate := routes[key]; duplicate {
			return errors.New("usage management endpoint route is duplicated")
		}
		ids[value.ID], routes[key] = struct{}{}, struct{}{}
	}
	return nil
}

func validManagementEndpointContract(value ManagementEndpointPolicy) bool {
	if !value.Write {
		return value.Method == http.MethodGet && value.BodyLimit == 0 && value.AccessObject == "" && value.AccessAction == "" &&
			(value.Scope != handlers.DataScopeOwn || value.Capability == domain.CapabilityOwnRead) &&
			(value.Scope != handlers.DataScopeTenant || value.Capability == domain.CapabilityTenantRead ||
				value.Resource == "policies" && value.Capability == domain.CapabilityPolicyManage) &&
			(value.Resource == "overview" || value.Resource == "invocations" || value.Resource == "ledger" || value.Resource == "policies")
	}
	if value.Method != http.MethodPost || value.Scope != handlers.DataScopeTenant || value.BodyLimit < 1 ||
		!domain.ValidIdentity(value.AccessObject) || !domain.ValidIdentity(value.AccessAction) {
		return false
	}
	switch value.Resource {
	case "policy_create", "policy_update":
		return value.Capability == domain.CapabilityPolicyManage && value.AccessObject == "usage.policy" && value.AccessAction == "manage"
	case "credit_adjust":
		return value.Capability == domain.CapabilityCreditAdjust && value.AccessObject == "usage.credit" && value.AccessAction == "adjust"
	default:
		return false
	}
}

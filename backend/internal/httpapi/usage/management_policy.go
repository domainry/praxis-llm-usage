package usage

import (
	"errors"
	"net/http"
	"strings"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	protocol "github.com/domainry/praxis-protocol/go/v9"
)

const (
	ManagementBasePath   = "/api/usage-management/v1"
	managementMinimumACR = "identity.authenticated"
)

type ManagementEndpointPolicy struct {
	protocol.ManagementEndpointSecurityPolicy
	Capability     string
	Scope          domain.DataScopeKind
	Resource       string
	RateLimitScope string
}

var managementEndpointPolicyTemplates = []ManagementEndpointPolicy{
	managementPolicy("usage.own.overview", http.MethodGet, ManagementBasePath+"/me/overview", domain.CapabilityOwnRead, domain.DataScopeOwn, "overview", 0),
	managementPolicy("usage.own.invocations", http.MethodGet, ManagementBasePath+"/me/invocations", domain.CapabilityOwnRead, domain.DataScopeOwn, "invocations", 0),
	managementPolicy("usage.own.ledger", http.MethodGet, ManagementBasePath+"/me/ledger", domain.CapabilityOwnRead, domain.DataScopeOwn, "ledger", 0),
	managementPolicy("usage.tenant.overview", http.MethodGet, ManagementBasePath+"/tenant/overview", domain.CapabilityTenantRead, domain.DataScopeTenant, "overview", 0),
	managementPolicy("usage.tenant.invocations", http.MethodGet, ManagementBasePath+"/tenant/invocations", domain.CapabilityTenantRead, domain.DataScopeTenant, "invocations", 0),
	managementPolicy("usage.tenant.ledger", http.MethodGet, ManagementBasePath+"/tenant/ledger", domain.CapabilityTenantRead, domain.DataScopeTenant, "ledger", 0),
	managementPolicy("usage.policy.list", http.MethodGet, ManagementBasePath+"/tenant/policies", domain.CapabilityPolicyManage, domain.DataScopeTenant, "policies", 0),
	managementPolicy("usage.policy.create", http.MethodPost, ManagementBasePath+"/tenant/policies/create", domain.CapabilityPolicyManage, domain.DataScopeTenant, "policy_create", 4<<10),
	managementPolicy("usage.policy.update", http.MethodPost, ManagementBasePath+"/tenant/policies/update", domain.CapabilityPolicyManage, domain.DataScopeTenant, "policy_update", 4<<10),
	managementPolicy("usage.credit.adjust", http.MethodPost, ManagementBasePath+"/tenant/credit-adjustments", domain.CapabilityCreditAdjust, domain.DataScopeTenant, "credit_adjust", 4<<10),
}

func managementPolicy(
	id, method, path, capability string,
	scope domain.DataScopeKind,
	resource string,
	bodyLimit int64,
) ManagementEndpointPolicy {
	separator := strings.LastIndexByte(capability, '.')
	write := method == http.MethodPost
	protocolMethod := protocol.ManagementMethodGet
	kind := protocol.ManagementEndpointRead
	idempotency := protocol.ManagementIdempotencyNotApplicable
	maximumRequests := uint64(120)
	body := protocol.ManagementBodyPolicy{DTOPolicyID: id + ".v1"}
	if write {
		protocolMethod = protocol.ManagementMethodPost
		kind = protocol.ManagementEndpointWrite
		idempotency = protocol.ManagementIdempotencyRequired
		maximumRequests = 30
		contentType := "application/json"
		body = protocol.ManagementBodyPolicy{
			MaximumBytes: uint64(bodyLimit), ContentType: &contentType, StrictJSON: true,
			DTOPolicyID: id + ".v1", Fields: managementFields(id),
		}
	}
	return ManagementEndpointPolicy{
		ManagementEndpointSecurityPolicy: protocol.ManagementEndpointSecurityPolicy{
			ContractVersion: protocol.ManagementEndpointSecurityContractVersion,
			ID:              id, Kind: kind, Method: protocolMethod, PathPattern: path, Audience: domain.UsageAudience,
			ExactPermission: protocol.ManagementPermission{Resource: capability[:separator], Action: capability[separator+1:]},
			Assurance: protocol.ManagementAssurancePolicy{
				MinimumACR: managementMinimumACR, ReauthorizationRequired: write,
			},
			CredentialMode:          protocol.ManagementCredentialBearerOnly,
			CORS:                    protocol.ManagementCORSPolicy{Mode: protocol.ManagementCORSExactOrigins, RequireOrigin: write},
			CSRF:                    protocol.ManagementCSRFNotApplicableBearerOnly,
			AllowedQueryParameters:  managementQueryParameters(resource),
			Body:                    body,
			Idempotency:             idempotency,
			ExpectedVersionRequired: id == "usage.policy.update",
			RateLimit:               protocol.ManagementRateLimitPolicy{MaximumRequests: maximumRequests, WindowSeconds: 60},
			Audit:                   protocol.ManagementAuditPolicy{SuccessEvent: id + ".succeeded", RejectionEvent: "usage.management.rejected"},
		},
		Capability: capability, Scope: scope, Resource: resource,
		RateLimitScope: domain.ManagementRateLimitScopeTenantUserEndpoint,
	}
}

func managementQueryParameters(resource string) []string {
	switch resource {
	case "overview":
		return []string{"from_ms", "to_ms"}
	case "invocations", "ledger":
		return []string{"cursor", "from_ms", "limit", "to_ms"}
	case "policies":
		return []string{"cursor", "limit"}
	default:
		return []string{}
	}
}

func managementFields(id string) []protocol.ManagementFieldPolicy {
	field := func(pointer string, kind protocol.ManagementContentKind, required bool, maximum uint64) protocol.ManagementFieldPolicy {
		minimum := uint64(0)
		if required {
			minimum = 1
		}
		return protocol.ManagementFieldPolicy{
			JSONPointer: pointer, Kind: kind, Required: required, MinimumBytes: minimum, MaximumBytes: maximum,
		}
	}
	enumeration := func(pointer string, values ...string) protocol.ManagementFieldPolicy {
		value := field(pointer, protocol.ManagementContentEnum, true, 64)
		value.AllowedValues = append([]string(nil), values...)
		return value
	}
	switch id {
	case "usage.policy.create":
		return []protocol.ManagementFieldPolicy{
			field("/policy_id", protocol.ManagementContentOpaqueID, true, 191),
			field("/alert_thresholds", protocol.ManagementContentPlainText, false, 32),
			enumeration("/scope_type", string(domain.ScopeTenant), string(domain.ScopeOrganization), string(domain.ScopeRole), string(domain.ScopeUser)),
			field("/subject_id", protocol.ManagementContentOpaqueID, false, 191),
			enumeration("/period", "daily", "monthly"),
		}
	case "usage.policy.update":
		return []protocol.ManagementFieldPolicy{
			field("/policy_id", protocol.ManagementContentOpaqueID, true, 191),
			field("/alert_thresholds", protocol.ManagementContentPlainText, false, 32),
			enumeration("/status", "active", "disabled"),
		}
	case "usage.credit.adjust":
		return []protocol.ManagementFieldPolicy{
			field("/adjustment_id", protocol.ManagementContentOpaqueID, true, 191),
			field("/policy_id", protocol.ManagementContentOpaqueID, true, 191),
			field("/reason", protocol.ManagementContentPlainText, true, 256),
		}
	default:
		return []protocol.ManagementFieldPolicy{}
	}
}

func buildManagementEndpointPolicies(origins []string) ([]ManagementEndpointPolicy, error) {
	values := cloneManagementEndpointPolicies(managementEndpointPolicyTemplates)
	securityPolicies := make([]protocol.ManagementEndpointSecurityPolicy, len(values))
	for index := range values {
		values[index].CORS.AllowedOrigins = append([]string(nil), origins...)
		securityPolicies[index] = values[index].ManagementEndpointSecurityPolicy
	}
	if err := (protocol.ManagementSecurityAPISchema{Policies: securityPolicies}).Validate(); err != nil {
		return nil, errors.New("usage management endpoint security policies are invalid")
	}
	if err := validateManagementEndpointPolicies(values); err != nil {
		return nil, err
	}
	return values, nil
}

func validateManagementEndpointPolicies(values []ManagementEndpointPolicy) error {
	if len(values) != len(managementEndpointPolicyTemplates) {
		return errors.New("usage management endpoint policies are incomplete")
	}
	for _, value := range values {
		permission := value.ExactPermission.Resource + "." + value.ExactPermission.Action
		rateLimit := domain.ManagementRateLimitRequest{
			TenantID: "tenant", UserID: "user", EndpointPolicy: value.ID,
			Scope: value.RateLimitScope, MaximumRequests: int64(value.RateLimit.MaximumRequests),
			WindowSeconds: int64(value.RateLimit.WindowSeconds),
		}
		if value.Capability == "" || permission != value.Capability || value.Audience != domain.UsageAudience ||
			(value.Scope != domain.DataScopeOwn && value.Scope != domain.DataScopeTenant) ||
			rateLimit.Validate() != nil || !validManagementEndpointContract(value) {
			return errors.New("usage management endpoint policy is invalid")
		}
	}
	return nil
}

func validManagementEndpointContract(value ManagementEndpointPolicy) bool {
	if value.Kind == protocol.ManagementEndpointRead {
		return (value.Scope != domain.DataScopeOwn || value.Capability == domain.CapabilityOwnRead) &&
			(value.Scope != domain.DataScopeTenant || value.Capability == domain.CapabilityTenantRead ||
				value.Resource == "policies" && value.Capability == domain.CapabilityPolicyManage) &&
			(value.Resource == "overview" || value.Resource == "invocations" || value.Resource == "ledger" || value.Resource == "policies")
	}
	if value.Kind != protocol.ManagementEndpointWrite || value.Scope != domain.DataScopeTenant {
		return false
	}
	switch value.Resource {
	case "policy_create", "policy_update":
		return value.Capability == domain.CapabilityPolicyManage
	case "credit_adjust":
		return value.Capability == domain.CapabilityCreditAdjust
	default:
		return false
	}
}

func cloneManagementEndpointPolicies(source []ManagementEndpointPolicy) []ManagementEndpointPolicy {
	result := make([]ManagementEndpointPolicy, len(source))
	for index, policy := range source {
		policy.CORS.AllowedOrigins = append([]string(nil), policy.CORS.AllowedOrigins...)
		policy.AllowedQueryParameters = append([]string(nil), policy.AllowedQueryParameters...)
		policy.Body.Fields = append([]protocol.ManagementFieldPolicy(nil), policy.Body.Fields...)
		for fieldIndex := range policy.Body.Fields {
			field := &policy.Body.Fields[fieldIndex]
			field.AllowedValues = append([]string(nil), field.AllowedValues...)
		}
		result[index] = policy
	}
	return result
}

package usage

import (
	"errors"
	"net/http"
	"strings"

	"github.com/domainry/domainry-foundation/action"
	identitysdk "github.com/domainry/domainry-identity-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

const PermissionSourceOwner = "service:" + domain.UsageAudience

func PermissionDefinitions() []identitysdk.PermissionDefinition {
	return []identitysdk.PermissionDefinition{
		permissionDefinition(domain.CapabilityOwnRead, "View personal usage", "查看个人用量", "個人の使用量を表示"),
		permissionDefinition(domain.CapabilityTenantRead, "View organization usage", "查看组织用量", "組織の使用量を表示"),
		permissionDefinition(domain.CapabilityPolicyManage, "Manage usage policies", "管理用量策略", "使用量ポリシーを管理"),
		permissionDefinition(domain.CapabilityCreditAdjust, "Adjust usage credits", "调整用量额度", "使用量クレジットを調整"),
	}
}

func permissionDefinition(capability, english, chinese, japanese string) identitysdk.PermissionDefinition {
	separator := strings.LastIndexByte(capability, '.')
	resource, operation := capability[:separator], capability[separator+1:]
	return identitysdk.PermissionDefinition{
		PermissionKey: capability, ModuleKey: "usage", GroupKey: resource,
		ResourceKey: resource, OperationKey: operation, Label: english,
		Description: english, Category: "Usage Management", SourceKind: "module_http",
		GrantMode: "direct", ScopeKind: "none", DefaultLocale: "en",
		I18n: identitysdk.PermissionLocalizedText{
			"en":    {ModuleLabel: "Usage", GroupLabel: "Usage management", ResourceLabel: english, OperationLabel: operation, Label: english, Description: english},
			"zh-CN": {ModuleLabel: "用量", GroupLabel: "用量管理", ResourceLabel: chinese, OperationLabel: operation, Label: chinese, Description: chinese},
			"ja":    {ModuleLabel: "使用量", GroupLabel: "使用量管理", ResourceLabel: japanese, OperationLabel: operation, Label: japanese, Description: japanese},
		},
	}
}

func NewPermissionUsageRoutes(verifier *serviceidentity.Verifier, catalogTenant string) (http.Handler, error) {
	registry := action.NewRegistry()
	definitions := PermissionDefinitions()
	for _, definition := range definitions {
		for _, policy := range managementEndpointPolicyTemplates {
			if policy.Capability != definition.PermissionKey {
				continue
			}
			usage := serviceidentity.PermissionAction(PermissionSourceOwner, definition, string(policy.Method), policy.PathPattern, string(policy.Method) != http.MethodGet)
			if err := registry.Register(usage); err != nil {
				return nil, err
			}
			break
		}
	}
	if err := registry.Freeze(); err != nil {
		return nil, err
	}
	if len(registry.Definitions()) != len(definitions) {
		return nil, errors.New("Usage permission has no executable usage")
	}
	return serviceidentity.NewPermissionUsageHandler(verifier, registry, domain.UsageAudience, catalogTenant)
}

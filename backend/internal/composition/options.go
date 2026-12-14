package composition

import (
	"errors"
	"os"
	"strings"

	"github.com/domainry/praxis-llm-usage/internal/composition/databasehost"
	"github.com/domainry/praxis-llm-usage/internal/composition/identityclient"
	"github.com/domainry/praxis-llm-usage/internal/composition/serviceprincipal"
)

type Options struct {
	Database               databasehost.Config
	ServicePrincipal       serviceprincipal.Config
	Identity               *identityclient.Config
	BindHost               string
	ManagementEnabled      bool
	ManagementOrigins      []string
	WorkloadKeyID          string
	WorkloadPrivateKeyFile string
}

func LoadOptions() (Options, error) {
	options, err := loadRuntimeOptions()
	if err != nil {
		return Options{}, err
	}
	options.ServicePrincipal, err = serviceprincipal.ConfigFromEnvironment()
	if err != nil {
		return Options{}, err
	}
	return options, nil
}

func loadRuntimeOptions() (Options, error) {
	database, err := databasehost.ConfigFromEnvironment()
	if err != nil {
		return Options{}, err
	}
	managementEnabled, err := booleanEnvironment("PRAXIS_LLM_USAGE_MANAGEMENT_ENABLED")
	if err != nil {
		return Options{}, err
	}
	options := Options{
		Database: database, BindHost: environment("PRAXIS_LLM_USAGE_BIND_HOST", "0.0.0.0"),
		ManagementEnabled: managementEnabled, ManagementOrigins: managementAllowedOrigins(),
		WorkloadKeyID:          strings.TrimSpace(os.Getenv("PRAXIS_LLM_USAGE_WORKLOAD_KEY_ID")),
		WorkloadPrivateKeyFile: strings.TrimSpace(os.Getenv("PRAXIS_LLM_USAGE_WORKLOAD_PRIVATE_KEY_FILE")),
	}
	if managementEnabled {
		identity, configErr := identityclient.ConfigFromEnvironment()
		if configErr != nil {
			return Options{}, configErr
		}
		options.Identity = &identity
	}
	return options, nil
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

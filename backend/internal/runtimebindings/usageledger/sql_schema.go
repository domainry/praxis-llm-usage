package usageledger

import (
	"context"
	"database/sql"
	"errors"

	ormdriver "github.com/domainry/domainry-orm/driver"
	"github.com/domainry/domainry-orm/schema"
)

const (
	policyTable              = "usage_policies"
	policyChangeTable        = "usage_policy_changes"
	accountTable             = "usage_accounts"
	admissionTable           = "usage_admissions"
	invocationTable          = "usage_invocations"
	externalObservationTable = "usage_external_agent_observations"
	adjustmentTable          = "usage_credit_adjustments"
	ledgerTable              = "usage_ledger_entries"
	managementRateLimitTable = "usage_management_rate_limit_buckets"
	managementSecurityTable  = "usage_management_security_events"
	baselineChecksum         = "sha256:9f2b4e7c8a1d3f506b2e4c7a9d1e3f507a9c1e3f5b7d9a1c3e5f7092b4d6f8a1"
)

type MigrationApplier interface {
	ApplyOwnedMigration(context.Context, string, uint, string, string, func(context.Context) error) error
}

type migrationStepError string

func (failure migrationStepError) Error() string {
	return "usage migration step failed"
}

func (failure migrationStepError) SafeMigrationCode() string {
	return string(failure)
}

func ApplyMigrations(ctx context.Context, applier MigrationApplier, database *sql.DB, profile ormdriver.Profile, renderer schema.Renderer) error {
	if ctx == nil || applier == nil || database == nil || profile == nil || renderer == nil {
		return errors.New("usage migration dependencies are required")
	}
	return applier.ApplyOwnedMigration(ctx, "usageledger", 1, "baseline", baselineChecksum, func(ctx context.Context) error {
		tables := []struct {
			name    string
			builder *schema.TableBuilder
		}{
			{name: alertTable, builder: schema.NewTable(renderer, alertTable).IfNotExists().Columns(
				schema.Column("event_id", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("payload_json", schema.JSONText()).NotNull(),
				schema.Column("next_ms", schema.BigInt()).NotNull(),
				schema.Column("attempts", schema.BigInt()).NotNull(),
			).PrimaryKey("event_id")},
			{name: policyTable, builder: schema.NewTable(renderer, policyTable).IfNotExists().Columns(
				schema.Column("policy_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("scope_type", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("subject_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("period", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("alert_thresholds", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("base_credit_units", schema.BigInt()).NotNull(),
				schema.Column("status", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("revision", schema.BigInt()).NotNull(),
				schema.Column("created_at_ms", schema.BigInt()).NotNull(),
				schema.Column("updated_at_ms", schema.BigInt()).NotNull(),
			).PrimaryKey("tenant_id", "policy_id").Unique("tenant_id", "scope_type", "subject_id", "period")},
			{name: policyChangeTable, builder: schema.NewTable(renderer, policyChangeTable).IfNotExists().Columns(
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("change_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("policy_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("operation", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("actor_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("authorization_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("command_digest", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("change_digest", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("scope_type", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("subject_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("period", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("alert_thresholds", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("base_credit_units", schema.BigInt()).NotNull(),
				schema.Column("status", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("previous_revision", schema.BigInt()).NotNull(),
				schema.Column("policy_revision", schema.BigInt()).NotNull(),
				schema.Column("occurred_at_ms", schema.BigInt()).NotNull(),
			).PrimaryKey("tenant_id", "change_id").Unique("tenant_id", "policy_id", "policy_revision")},
			{name: accountTable, builder: schema.NewTable(renderer, accountTable).IfNotExists().Columns(
				schema.Column("account_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("policy_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("scope_type", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("subject_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("period_start_ms", schema.BigInt()).NotNull(),
				schema.Column("period_end_ms", schema.BigInt()).NotNull(),
				schema.Column("base_credit_units", schema.BigInt()).NotNull(),
				schema.Column("adjusted_credit_units", schema.BigInt()).NotNull(),
				schema.Column("consumed_credit_units", schema.BigInt()).NotNull(),
				schema.Column("revision", schema.BigInt()).NotNull(),
				schema.Column("created_at_ms", schema.BigInt()).NotNull(),
				schema.Column("updated_at_ms", schema.BigInt()).NotNull(),
			).PrimaryKey("account_id").Unique("tenant_id", "policy_id", "scope_type", "subject_id", "period_start_ms")},
			{name: admissionTable, builder: schema.NewTable(renderer, admissionTable).IfNotExists().Columns(
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("request_id", schema.TextKey(256)).NotNull().ASCIIKey(),
				schema.Column("application_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("authorization_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("user_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("runtime_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("route_key", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("route_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("connection_key", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("connection_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("pricing_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("allowed", schema.Boolean()).NotNull(),
				schema.Column("reason", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("admission_digest", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("request_json", schema.JSONText()).NotNull(),
				schema.Column("snapshot_json", schema.JSONText()).NotNull(),
				schema.Column("traceparent", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("created_at_ms", schema.BigInt()).NotNull(),
			).PrimaryKey("tenant_id", "request_id")},
			{name: invocationTable, builder: schema.NewTable(renderer, invocationTable).IfNotExists().Columns(
				schema.Column("organization_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("billing_day", schema.TextKey(10)).NotNull().ASCIIKey(),
				schema.Column("currency", schema.TextKey(3)).NotNull().ASCIIKey(),
				schema.Column("invocation_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("request_id", schema.TextKey(256)).NotNull().ASCIIKey(),
				schema.Column("user_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("runtime_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("route_key", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("route_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("connection_key", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("connection_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("pricing_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("protocol", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("provider", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("provider_model", schema.TextKey(256)).NotNull(),
				schema.Column("outcome", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("reached_provider", schema.Boolean()).NotNull(),
				schema.Column("usage_source", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("usage_trusted", schema.Boolean()).NotNull(),
				schema.Column("input_tokens", schema.BigInt()).NotNull(),
				schema.Column("output_tokens", schema.BigInt()).NotNull(),
				schema.Column("cache_read_tokens", schema.BigInt()).NotNull(),
				schema.Column("cache_write_tokens", schema.BigInt()).NotNull(),
				schema.Column("provider_cost_micros", schema.BigInt()).NotNull(),
				schema.Column("charged_credit_units", schema.BigInt()).NotNull(),
				schema.Column("http_status", schema.BigInt()).NotNull(),
				schema.Column("error_class", schema.TextKey(128)).NotNull().ASCIIKey(),
				schema.Column("provider_reference", schema.TextKey(256)).NotNull().ASCIIKey(),
				schema.Column("occurred_at_ms", schema.BigInt()).NotNull(),
				schema.Column("recorded_at_ms", schema.BigInt()).NotNull(),
				schema.Column("settlement_application_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("settlement_authorization_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("evidence_digest", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("traceparent", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("attempt", schema.BigInt()).NotNull(),
				schema.Column("queue_wait_ms", schema.BigInt()).NotNull(),
				schema.Column("payload_json", schema.JSONText()).NotNull(),
			).PrimaryKey("invocation_id").Unique("tenant_id", "request_id")},
			{name: externalObservationTable, builder: schema.NewTable(renderer, externalObservationTable).IfNotExists().Columns(
				schema.Column("observation_id", schema.TextKey(256)).NotNull().ASCIIKey(),
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("user_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("runtime_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("workspace_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("session_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("run_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("message_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("agent_provider", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("provider_model", schema.TextKey(256)).NotNull(),
				schema.Column("input_tokens", schema.BigInt()).NotNull(),
				schema.Column("output_tokens", schema.BigInt()).NotNull(),
				schema.Column("cache_read_tokens", schema.BigInt()).NotNull(),
				schema.Column("cache_write_tokens", schema.BigInt()).NotNull(),
				schema.Column("source_event_sequence", schema.BigInt()).NotNull(),
				schema.Column("usage_source", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("usage_trusted", schema.Boolean()).NotNull(),
				schema.Column("observed_at_ms", schema.BigInt()).NotNull(),
				schema.Column("recorded_at_ms", schema.BigInt()).NotNull(),
				schema.Column("observer_application_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("authorization_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("observation_digest", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("traceparent", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("attempt", schema.BigInt()).NotNull(),
				schema.Column("queue_wait_ms", schema.BigInt()).NotNull(),
				schema.Column("payload_json", schema.JSONText()).NotNull(),
			).PrimaryKey("tenant_id", "observation_id").Unique("tenant_id", "runtime_id", "workspace_id", "source_event_sequence")},
			{name: adjustmentTable, builder: schema.NewTable(renderer, adjustmentTable).IfNotExists().Columns(
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("adjustment_id", schema.TextKey(256)).NotNull().ASCIIKey(),
				schema.Column("account_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("policy_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("actor_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("authorization_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("credit_delta_units", schema.BigInt()).NotNull(),
				schema.Column("command_digest", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("adjustment_digest", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("payload_json", schema.JSONText()).NotNull(),
				schema.Column("created_at_ms", schema.BigInt()).NotNull(),
			).PrimaryKey("tenant_id", "adjustment_id")},
			{name: ledgerTable, builder: schema.NewTable(renderer, ledgerTable).IfNotExists().Columns(
				schema.Column("entry_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("account_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("reference_id", schema.TextKey(256)).NotNull().ASCIIKey(),
				schema.Column("entry_type", schema.TextKey(32)).NotNull().ASCIIKey(),
				schema.Column("credit_delta_units", schema.BigInt()).NotNull(),
				schema.Column("consumed_after_units", schema.BigInt()).NotNull(),
				schema.Column("remaining_after_units", schema.BigInt()).NotNull(),
				schema.Column("payload_json", schema.JSONText()).NotNull(),
				schema.Column("created_at_ms", schema.BigInt()).NotNull(),
			).PrimaryKey("entry_id").Unique("tenant_id", "account_id", "reference_id", "entry_type")},
			{name: managementRateLimitTable, builder: schema.NewTable(renderer, managementRateLimitTable).IfNotExists().Columns(
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("user_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("endpoint_policy", schema.TextKey(128)).NotNull().ASCIIKey(),
				schema.Column("window_started_at_ms", schema.BigInt()).NotNull(),
				schema.Column("request_count", schema.BigInt()).NotNull(),
				schema.Column("revision", schema.BigInt()).NotNull(),
				schema.Column("updated_at_ms", schema.BigInt()).NotNull(),
			).PrimaryKey("tenant_id", "user_id", "endpoint_policy")},
			{name: managementSecurityTable, builder: schema.NewTable(renderer, managementSecurityTable).IfNotExists().Columns(
				schema.Column("event_id", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("event", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("tenant_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("user_id", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("authorization_revision", schema.TextKey(200)).NotNull().ASCIIKey(),
				schema.Column("endpoint_policy", schema.TextKey(128)).NotNull().ASCIIKey(),
				schema.Column("method", schema.TextKey(16)).NotNull().ASCIIKey(),
				schema.Column("reason", schema.TextKey(128)).NotNull().ASCIIKey(),
				schema.Column("origin_digest", schema.TextKey(64)).NotNull().ASCIIKey(),
				schema.Column("occurred_at_ms", schema.BigInt()).NotNull(),
			).PrimaryKey("event_id")},
		}
		for _, table := range tables {
			statement, arguments, err := table.builder.Build()
			if err != nil {
				return migrationStepError("build_table." + table.name)
			}
			if _, err := database.ExecContext(ctx, statement, arguments...); err != nil {
				return migrationStepError("create_table." + table.name)
			}
		}
		indexes := []struct {
			name    string
			builder *schema.IndexBuilder
		}{
			{name: "idx_usage_alert_due", builder: schema.NewIndex(renderer, "idx_usage_alert_due", alertTable).Columns("next_ms", "event_id")},
			{name: "idx_usage_policy_scope", builder: schema.NewIndex(renderer, "idx_usage_policy_scope", policyTable).Columns("tenant_id", "status", "scope_type", "subject_id")},
			{name: "idx_usage_policy_change_actor", builder: schema.NewIndex(renderer, "idx_usage_policy_change_actor", policyChangeTable).Columns("tenant_id", "actor_id", "occurred_at_ms")},
			{name: "idx_usage_account_tenant", builder: schema.NewIndex(renderer, "idx_usage_account_tenant", accountTable).Columns("tenant_id", "period_end_ms")},
			{name: "idx_usage_invocation_time", builder: schema.NewIndex(renderer, "idx_usage_invocation_time", invocationTable).Columns("tenant_id", "recorded_at_ms", "request_id")},
			{name: "idx_usage_external_observation_time", builder: schema.NewIndex(renderer, "idx_usage_external_observation_time", externalObservationTable).Columns("tenant_id", "recorded_at_ms", "observation_id")},
			{name: "idx_usage_adjustment_account", builder: schema.NewIndex(renderer, "idx_usage_adjustment_account", adjustmentTable).Columns("tenant_id", "account_id", "created_at_ms")},
			{name: "idx_usage_ledger_account", builder: schema.NewIndex(renderer, "idx_usage_ledger_account", ledgerTable).Columns("tenant_id", "account_id", "created_at_ms")},
			{name: "idx_usage_management_limit_updated", builder: schema.NewIndex(renderer, "idx_usage_management_limit_updated", managementRateLimitTable).Columns("updated_at_ms")},
			{name: "idx_usage_management_security_scope", builder: schema.NewIndex(renderer, "idx_usage_management_security_scope", managementSecurityTable).Columns("tenant_id", "user_id", "endpoint_policy", "occurred_at_ms")},
		}
		for _, index := range indexes {
			builder := profile.ApplyCreateIndex(index.builder)
			statement, arguments, err := builder.Build()
			if err != nil {
				return migrationStepError("build_index." + index.name)
			}
			if _, err := database.ExecContext(ctx, statement, arguments...); err != nil && !profile.IsCreateIndexAlreadyExists(err) {
				return migrationStepError("create_index." + index.name)
			}
		}
		return nil
	})
}

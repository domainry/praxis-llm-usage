package usageledger

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"net/http"
	"reflect"
	"strings"
	"time"

	"github.com/domainry/domainry-foundation/telemetry"
	ormdriver "github.com/domainry/domainry-orm/driver"
	"github.com/domainry/domainry-orm/query"
	"github.com/domainry/domainry-orm/sqlhost"
	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	handlers "github.com/domainry/praxis-llm-usage/internal/handlers/usageledger"
)

type SQLStore struct {
	database *sql.DB
	profile  ormdriver.Profile
	renderer query.Renderer
	driver   string
	clock    func() time.Time
}

func NewSQLStore(database *sql.DB, profile ormdriver.Profile, renderer query.Renderer, driver string) (*SQLStore, error) {
	driver = strings.ToLower(strings.TrimSpace(driver))
	if database == nil || profile == nil || renderer == nil ||
		driver != "sqlite" && driver != "postgres" && driver != "mysql" && driver != "tidb" {
		return nil, errors.New("usage SQL store dependencies are required")
	}
	return &SQLStore{database: database, profile: profile, renderer: renderer, driver: driver, clock: func() time.Time { return time.Now().UTC() }}, nil
}

func (store *SQLStore) WithinAdmit(ctx context.Context, operation func(context.Context, handlers.AdmitTransactionCapabilities) error) error {
	if operation == nil {
		return domain.ErrInvalid
	}
	return store.withinWrite(ctx, func(ctx context.Context, transaction *sqlTransaction) error {
		return operation(ctx, transaction)
	})
}

func (store *SQLStore) WithinSettlement(ctx context.Context, operation func(context.Context, handlers.SettlementTransactionCapabilities) error) error {
	if operation == nil {
		return domain.ErrInvalid
	}
	var err error
	for range 3 {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		err = store.withinWrite(ctx, func(ctx context.Context, transaction *sqlTransaction) error {
			return operation(ctx, transaction)
		})
		if !errors.Is(err, domain.ErrConflict) {
			return err
		}
	}
	return err
}

func (store *SQLStore) WithinExternalAgentObservation(ctx context.Context, operation func(context.Context, handlers.ExternalAgentObservationTransactionCapabilities) error) error {
	if operation == nil {
		return domain.ErrInvalid
	}
	return store.withinWrite(ctx, func(ctx context.Context, transaction *sqlTransaction) error {
		return operation(ctx, transaction)
	})
}

func (store *SQLStore) WithinPolicyCreation(ctx context.Context, operation func(context.Context, handlers.CreatePolicyTransactionCapabilities) error) error {
	if operation == nil {
		return domain.ErrInvalid
	}
	return store.withinWrite(ctx, func(ctx context.Context, transaction *sqlTransaction) error {
		return operation(ctx, transaction)
	})
}

func (store *SQLStore) WithinPolicyUpdate(ctx context.Context, operation func(context.Context, handlers.UpdatePolicyTransactionCapabilities) error) error {
	if operation == nil {
		return domain.ErrInvalid
	}
	return store.withinWrite(ctx, func(ctx context.Context, transaction *sqlTransaction) error {
		return operation(ctx, transaction)
	})
}

func (store *SQLStore) WithinCreditAdjustment(ctx context.Context, operation func(context.Context, handlers.CreditAdjustmentTransactionCapabilities) error) error {
	if operation == nil {
		return domain.ErrInvalid
	}
	return store.withinWrite(ctx, func(ctx context.Context, transaction *sqlTransaction) error {
		return operation(ctx, transaction)
	})
}

func (store *SQLStore) withinWrite(ctx context.Context, operation func(context.Context, *sqlTransaction) error) error {
	if ctx == nil || operation == nil {
		return domain.ErrInvalid
	}
	transaction, err := store.profile.BeginWrite(ctx, store.database)
	if err != nil {
		return err
	}
	defer transaction.Rollback(ctx)
	adapter := &sqlTransaction{database: transaction, profile: store.profile, renderer: store.renderer, clock: store.clock}
	if err := operation(ctx, adapter); err != nil {
		return err
	}
	return classify(store.profile, transaction.Commit(ctx))
}

type sqlTransaction struct {
	database sqlhost.DBTX
	profile  ormdriver.Profile
	renderer query.Renderer
	clock    func() time.Time
}

func (transaction *sqlTransaction) ExternalAgentObservation(ctx context.Context, tenantID, observationID string) (domain.ExternalAgentUsageRecord, error) {
	statement, arguments, err := query.NewSelectBuilder(transaction.renderer, externalObservationTable).
		Columns("payload_json").
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("observation_id", observationID))).
		Build()
	if err != nil {
		return domain.ExternalAgentUsageRecord{}, err
	}
	var payload string
	err = transaction.database.QueryRowContext(ctx, statement, arguments...).Scan(&payload)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.ExternalAgentUsageRecord{}, domain.ErrNotFound
	}
	if err != nil {
		return domain.ExternalAgentUsageRecord{}, err
	}
	var record domain.ExternalAgentUsageRecord
	if json.Unmarshal([]byte(payload), &record) != nil || record.Validate() != nil ||
		record.TenantID != tenantID || record.ObservationID != observationID {
		return domain.ExternalAgentUsageRecord{}, domain.ErrConflict
	}
	return record, nil
}

func (transaction *sqlTransaction) SaveExternalAgentObservation(ctx context.Context, record domain.ExternalAgentUsageRecord) error {
	if record.Validate() != nil {
		return domain.ErrInvalid
	}
	payload, err := json.Marshal(record)
	if err != nil {
		return err
	}
	queueWaitMs := max(int64(0), record.RecordedAt.UTC().UnixMilli()-record.ObservedAt.UTC().UnixMilli())
	statement, arguments, err := query.NewInsertBuilder(transaction.renderer, externalObservationTable).
		Columns(
			"observation_id", "tenant_id", "user_id", "runtime_id", "workspace_id", "session_id", "run_id",
			"message_id", "agent_provider", "provider_model", "input_tokens", "output_tokens", "cache_read_tokens",
			"cache_write_tokens", "source_event_sequence", "usage_source", "usage_trusted", "observed_at_ms",
			"recorded_at_ms", "observer_application_id", "authorization_revision", "observation_digest",
			"traceparent", "attempt", "queue_wait_ms", "payload_json",
		).
		Values(
			record.ObservationID, record.TenantID, record.UserID, record.RuntimeID, record.WorkspaceID,
			record.SessionID, record.RunID, record.MessageID, record.AgentProvider, record.ProviderModel,
			record.Tokens.Input, record.Tokens.Output, record.Tokens.CacheRead, record.Tokens.CacheWrite,
			record.SourceEventSequence, record.UsageSource, record.UsageTrusted, record.ObservedAt.UTC().UnixMilli(),
			record.RecordedAt.UTC().UnixMilli(), record.ObserverApplicationID, record.AuthorizationRevision,
			record.ObservationDigest, extractValidatedTraceparent(ctx), int64(1), queueWaitMs, string(payload),
		).
		Build()
	if err != nil {
		return err
	}
	if _, err := transaction.database.ExecContext(ctx, statement, arguments...); err != nil {
		return classify(transaction.profile, err)
	}
	return nil
}

func (transaction *sqlTransaction) PolicyForUpdate(ctx context.Context, tenantID, policyID string) (domain.Policy, error) {
	selectPolicy := query.NewSelectBuilder(transaction.renderer, policyTable).
		Columns("policy_id", "tenant_id", "scope_type", "subject_id", "period", "alert_thresholds", "base_credit_units", "status", "revision").
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("policy_id", policyID)))
	locked, err := transaction.profile.ApplyClaimLock(selectPolicy, false)
	if err != nil {
		return domain.Policy{}, err
	}
	statement, arguments, err := locked.Build()
	if err != nil {
		return domain.Policy{}, err
	}
	var policy domain.Policy
	var scopeType string
	err = transaction.database.QueryRowContext(ctx, statement, arguments...).Scan(
		&policy.PolicyID, &policy.TenantID, &scopeType, &policy.SubjectID, &policy.Period,
		&policy.AlertThresholds, &policy.BaseCreditUnits, &policy.Status, &policy.Revision,
	)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.Policy{}, domain.ErrNotFound
	}
	if err != nil {
		return domain.Policy{}, err
	}
	policy.ScopeType = domain.ScopeType(scopeType)
	if policy.Validate() != nil || policy.TenantID != tenantID || policy.PolicyID != policyID {
		return domain.Policy{}, domain.ErrConflict
	}
	return policy, nil
}

func (transaction *sqlTransaction) PolicyChangeForRevision(
	ctx context.Context,
	tenantID string,
	policyID string,
	policyRevision int64,
) (domain.PolicyChange, error) {
	statement, arguments, err := query.NewSelectBuilder(transaction.renderer, policyChangeTable).
		Columns(
			"change_id", "command_digest", "change_digest", "operation", "scope_type", "subject_id", "period",
			"alert_thresholds", "base_credit_units", "status", "previous_revision", "actor_id", "authorization_revision", "occurred_at_ms",
		).
		Where(query.And(
			query.Equal("tenant_id", tenantID), query.Equal("policy_id", policyID),
			query.Equal("policy_revision", policyRevision),
		)).
		Build()
	if err != nil {
		return domain.PolicyChange{}, err
	}
	var change domain.PolicyChange
	var scopeType string
	var occurredAtMillis int64
	err = transaction.database.QueryRowContext(ctx, statement, arguments...).Scan(
		&change.ChangeID, &change.CommandDigest, &change.ChangeDigest, &change.Operation, &scopeType,
		&change.SubjectID, &change.Period, &change.AlertThresholds, &change.BaseCreditUnits, &change.Status, &change.PreviousRevision,
		&change.ActorID, &change.AuthorizationRevision, &occurredAtMillis,
	)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.PolicyChange{}, domain.ErrNotFound
	}
	if err != nil {
		return domain.PolicyChange{}, err
	}
	change.TenantID = tenantID
	change.PolicyID = policyID
	change.PolicyRevision = policyRevision
	change.ScopeType = domain.ScopeType(scopeType)
	change.OccurredAt = time.UnixMilli(occurredAtMillis).UTC()
	if change.Validate() != nil {
		return domain.PolicyChange{}, domain.ErrConflict
	}
	return change, nil
}

func (transaction *sqlTransaction) InsertPolicy(ctx context.Context, policy domain.Policy, change domain.PolicyChange) error {
	if policy.Validate() != nil || !change.Binds(policy) || change.Operation != domain.PolicyCreated {
		return domain.ErrInvalid
	}
	statement, arguments, err := query.NewInsertBuilder(transaction.renderer, policyTable).
		Columns("policy_id", "tenant_id", "scope_type", "subject_id", "period", "alert_thresholds", "base_credit_units", "status", "revision", "created_at_ms", "updated_at_ms").
		Values(
			policy.PolicyID, policy.TenantID, string(policy.ScopeType), policy.SubjectID, policy.Period,
			policy.AlertThresholds, policy.BaseCreditUnits, policy.Status, policy.Revision, change.OccurredAt.UTC().UnixMilli(),
			change.OccurredAt.UTC().UnixMilli(),
		).
		Build()
	if err != nil {
		return err
	}
	if _, err := transaction.database.ExecContext(ctx, statement, arguments...); err != nil {
		return classify(transaction.profile, err)
	}
	return transaction.insertPolicyChange(ctx, change)
}

func (transaction *sqlTransaction) SavePolicy(
	ctx context.Context,
	policy domain.Policy,
	expectedRevision int64,
	change domain.PolicyChange,
) error {
	if policy.Validate() != nil || expectedRevision < 1 || policy.Revision != expectedRevision+1 ||
		!change.Binds(policy) || change.Operation != domain.PolicyUpdated || change.PreviousRevision != expectedRevision {
		return domain.ErrInvalid
	}
	statement, arguments, err := query.NewUpdateBuilder(transaction.renderer, policyTable).
		Set("alert_thresholds", policy.AlertThresholds).Set("base_credit_units", policy.BaseCreditUnits).
		Set("status", policy.Status).
		Set("revision", policy.Revision).
		Set("updated_at_ms", change.OccurredAt.UTC().UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", policy.TenantID), query.Equal("policy_id", policy.PolicyID),
			query.Equal("revision", expectedRevision),
		)).
		Build()
	if err != nil {
		return err
	}
	result, err := transaction.database.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return classify(transaction.profile, err)
	}
	changed, err := result.RowsAffected()
	if err != nil || changed != 1 {
		return domain.ErrConflict
	}
	return transaction.insertPolicyChange(ctx, change)
}

func (transaction *sqlTransaction) insertPolicyChange(ctx context.Context, change domain.PolicyChange) error {
	if change.Validate() != nil {
		return domain.ErrInvalid
	}
	statement, arguments, err := query.NewInsertBuilder(transaction.renderer, policyChangeTable).
		Columns(
			"tenant_id", "change_id", "policy_id", "operation", "actor_id", "authorization_revision",
			"command_digest", "change_digest", "scope_type", "subject_id", "period", "alert_thresholds", "base_credit_units",
			"status", "previous_revision", "policy_revision", "occurred_at_ms",
		).
		Values(
			change.TenantID, change.ChangeID, change.PolicyID, change.Operation, change.ActorID,
			change.AuthorizationRevision, change.CommandDigest, change.ChangeDigest, string(change.ScopeType),
			change.SubjectID, change.Period, change.AlertThresholds, change.BaseCreditUnits, change.Status, change.PreviousRevision,
			change.PolicyRevision, change.OccurredAt.UTC().UnixMilli(),
		).
		Build()
	if err != nil {
		return err
	}
	if _, err := transaction.database.ExecContext(ctx, statement, arguments...); err != nil {
		return classify(transaction.profile, err)
	}
	return nil
}

func (transaction *sqlTransaction) Admission(ctx context.Context, tenantID, requestID string) (domain.AdmissionRecord, error) {
	return transaction.loadAdmission(ctx, query.NewSelectBuilder(transaction.renderer, admissionTable).
		Columns("application_id", "authorization_revision", "request_json", "snapshot_json").
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("request_id", requestID))), tenantID, requestID)
}

func (transaction *sqlTransaction) AdmissionForSettlement(ctx context.Context, tenantID, requestID string) (domain.AdmissionRecord, error) {
	builder, err := transaction.profile.ApplyClaimLock(query.NewSelectBuilder(transaction.renderer, admissionTable).
		Columns("application_id", "authorization_revision", "request_json", "snapshot_json").
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("request_id", requestID))), false)
	if err != nil {
		return domain.AdmissionRecord{}, err
	}
	return transaction.loadAdmission(ctx, builder, tenantID, requestID)
}

func (transaction *sqlTransaction) loadAdmission(ctx context.Context, builder *query.SelectBuilder, tenantID, requestID string) (domain.AdmissionRecord, error) {
	statement, arguments, err := builder.Build()
	if err != nil {
		return domain.AdmissionRecord{}, err
	}
	var applicationID, authorizationRevision, requestJSON, snapshotJSON string
	err = transaction.database.QueryRowContext(ctx, statement, arguments...).Scan(&applicationID, &authorizationRevision, &requestJSON, &snapshotJSON)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.AdmissionRecord{}, domain.ErrNotFound
	}
	if err != nil {
		return domain.AdmissionRecord{}, err
	}
	record := domain.AdmissionRecord{TenantID: tenantID, ApplicationID: applicationID, AuthorizationRevision: authorizationRevision}
	if json.Unmarshal([]byte(requestJSON), &record.Request) != nil || json.Unmarshal([]byte(snapshotJSON), &record.Snapshot) != nil ||
		record.Validate() != nil || record.Snapshot.RequestID != requestID {
		return domain.AdmissionRecord{}, domain.ErrConflict
	}
	return record, nil
}

func (transaction *sqlTransaction) ActivePolicies(ctx context.Context, tenantID, userID string) ([]domain.Policy, error) {
	statement, arguments, err := query.NewSelectBuilder(transaction.renderer, policyTable).
		Columns("policy_id", "tenant_id", "scope_type", "subject_id", "period", "alert_thresholds", "base_credit_units", "status", "revision").
		Where(query.And(
			query.Equal("tenant_id", tenantID),
			query.Equal("status", "active"),
			query.Or(
				query.Equal("scope_type", string(domain.ScopeTenant)),
				query.Equal("scope_type", string(domain.ScopeOrganization)),
				query.Equal("scope_type", string(domain.ScopeRole)),
				query.And(query.Equal("scope_type", string(domain.ScopeUser)), query.Equal("subject_id", userID)),
			),
		)).
		OrderBy(query.Ascending("policy_id")).
		Build()
	if err != nil {
		return nil, err
	}
	rows, err := transaction.database.QueryContext(ctx, statement, arguments...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	policies := []domain.Policy{}
	for rows.Next() {
		var policy domain.Policy
		var scopeType string
		if err := rows.Scan(&policy.PolicyID, &policy.TenantID, &scopeType, &policy.SubjectID, &policy.Period, &policy.AlertThresholds, &policy.BaseCreditUnits, &policy.Status, &policy.Revision); err != nil {
			return nil, err
		}
		policy.ScopeType = domain.ScopeType(scopeType)
		if policy.Validate() != nil || policy.TenantID != tenantID {
			return nil, domain.ErrConflict
		}
		policies = append(policies, policy)
	}
	return policies, rows.Err()
}

func (transaction *sqlTransaction) AccountForUpdate(ctx context.Context, desired domain.Account) (domain.Account, error) {
	if desired.Validate() != nil {
		return domain.Account{}, domain.ErrInvalid
	}
	now := transaction.clock().UTC().UnixMilli()
	insert := query.NewInsertBuilder(transaction.renderer, accountTable).
		Columns(
			"account_id", "tenant_id", "policy_id", "scope_type", "subject_id", "period_start_ms", "period_end_ms",
			"base_credit_units", "adjusted_credit_units", "consumed_credit_units", "revision", "created_at_ms", "updated_at_ms",
		).
		Values(
			desired.AccountID, desired.TenantID, desired.PolicyID, string(desired.ScopeType), desired.SubjectID,
			desired.PeriodStart.UnixMilli(), desired.PeriodEnd.UnixMilli(), desired.BaseCreditUnits,
			desired.AdjustedCreditUnits, desired.ConsumedCreditUnits, desired.Revision, now, now,
		).
		OnConflictDoNothing("account_id")
	statement, arguments, err := insert.Build()
	if err != nil {
		return domain.Account{}, err
	}
	if _, err := transaction.database.ExecContext(ctx, statement, arguments...); err != nil {
		return domain.Account{}, classify(transaction.profile, err)
	}
	account, err := transaction.accountForUpdate(ctx, desired.TenantID, desired.AccountID)
	if err != nil {
		return domain.Account{}, err
	}
	expected := desired
	expected.BaseCreditUnits = account.BaseCreditUnits
	expected.AdjustedCreditUnits = account.AdjustedCreditUnits
	expected.ConsumedCreditUnits = account.ConsumedCreditUnits
	expected.Revision = account.Revision
	if !reflect.DeepEqual(account, expected) {
		return domain.Account{}, domain.ErrConflict
	}
	return account, nil
}

func (transaction *sqlTransaction) SaveAdmission(ctx context.Context, record domain.AdmissionRecord) error {
	if record.Validate() != nil {
		return domain.ErrInvalid
	}
	requestJSON, err := json.Marshal(record.Request)
	if err != nil {
		return err
	}
	snapshotJSON, err := json.Marshal(record.Snapshot)
	if err != nil {
		return err
	}
	statement, arguments, err := query.NewInsertBuilder(transaction.renderer, admissionTable).
		Columns(
			"tenant_id", "request_id", "application_id", "authorization_revision", "user_id", "runtime_id", "route_key",
			"route_revision", "connection_key", "connection_revision", "pricing_revision", "allowed", "reason",
			"admission_digest", "request_json", "snapshot_json", "traceparent", "created_at_ms",
		).
		Values(
			record.TenantID, record.Request.RequestID, record.ApplicationID, record.AuthorizationRevision,
			record.Request.UserID, record.Request.RuntimeID, record.Request.RouteKey, record.Request.RouteRevision,
			record.Request.ConnectionKey, record.Request.ConnectionRevision, record.Request.Pricing.PricingRevision,
			record.Snapshot.Allowed, record.Snapshot.Reason, record.Snapshot.AdmissionDigest,
			string(requestJSON), string(snapshotJSON), extractValidatedTraceparent(ctx), record.Snapshot.CreatedAt.UTC().UnixMilli(),
		).
		Build()
	if err != nil {
		return err
	}
	if _, err := transaction.database.ExecContext(ctx, statement, arguments...); err != nil {
		return classify(transaction.profile, err)
	}
	return nil
}

func (transaction *sqlTransaction) Settlement(ctx context.Context, tenantID, requestID string) (domain.Settlement, error) {
	statement, arguments, err := query.NewSelectBuilder(transaction.renderer, invocationTable).
		Columns("payload_json").
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("request_id", requestID))).
		Build()
	if err != nil {
		return domain.Settlement{}, err
	}
	var invocationJSON string
	err = transaction.database.QueryRowContext(ctx, statement, arguments...).Scan(&invocationJSON)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.Settlement{}, domain.ErrNotFound
	}
	if err != nil {
		return domain.Settlement{}, err
	}
	var invocation domain.Invocation
	if json.Unmarshal([]byte(invocationJSON), &invocation) != nil || invocation.TenantID != tenantID || invocation.RequestID != requestID {
		return domain.Settlement{}, domain.ErrConflict
	}
	statement, arguments, err = query.NewSelectBuilder(transaction.renderer, ledgerTable).
		Columns("payload_json").
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("reference_id", requestID))).
		OrderBy(query.Ascending("entry_id")).
		Build()
	if err != nil {
		return domain.Settlement{}, err
	}
	rows, err := transaction.database.QueryContext(ctx, statement, arguments...)
	if err != nil {
		return domain.Settlement{}, err
	}
	defer rows.Close()
	entries := []domain.LedgerEntry{}
	for rows.Next() {
		var payload string
		if err := rows.Scan(&payload); err != nil {
			return domain.Settlement{}, err
		}
		var entry domain.LedgerEntry
		if json.Unmarshal([]byte(payload), &entry) != nil || entry.TenantID != tenantID || entry.ReferenceID != requestID {
			return domain.Settlement{}, domain.ErrConflict
		}
		entries = append(entries, entry)
	}
	if err := rows.Err(); err != nil {
		return domain.Settlement{}, err
	}
	return domain.Settlement{Invocation: invocation, Entries: entries}, nil
}

func (transaction *sqlTransaction) AccountByIDForUpdate(ctx context.Context, tenantID, accountID string) (domain.Account, error) {
	return transaction.accountForUpdate(ctx, tenantID, accountID)
}

func (transaction *sqlTransaction) accountForUpdate(ctx context.Context, tenantID, accountID string) (domain.Account, error) {
	selectAccount := query.NewSelectBuilder(transaction.renderer, accountTable).
		Columns(
			"account_id", "tenant_id", "policy_id", "scope_type", "subject_id", "period_start_ms", "period_end_ms",
			"base_credit_units", "adjusted_credit_units", "consumed_credit_units", "revision",
		).
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("account_id", accountID)))
	locked, err := transaction.profile.ApplyClaimLock(selectAccount, false)
	if err != nil {
		return domain.Account{}, err
	}
	statement, arguments, err := locked.Build()
	if err != nil {
		return domain.Account{}, err
	}
	var account domain.Account
	var scopeType string
	var periodStart, periodEnd int64
	err = transaction.database.QueryRowContext(ctx, statement, arguments...).Scan(
		&account.AccountID, &account.TenantID, &account.PolicyID, &scopeType, &account.SubjectID,
		&periodStart, &periodEnd, &account.BaseCreditUnits, &account.AdjustedCreditUnits,
		&account.ConsumedCreditUnits, &account.Revision,
	)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.Account{}, domain.ErrNotFound
	}
	if err != nil {
		return domain.Account{}, err
	}
	account.ScopeType = domain.ScopeType(scopeType)
	account.PeriodStart = time.UnixMilli(periodStart).UTC()
	account.PeriodEnd = time.UnixMilli(periodEnd).UTC()
	if account.Validate() != nil || account.TenantID != tenantID {
		return domain.Account{}, domain.ErrConflict
	}
	return account, nil
}

func (transaction *sqlTransaction) CreditAdjustment(ctx context.Context, tenantID, adjustmentID string) (domain.CreditAdjustment, error) {
	statement, arguments, err := query.NewSelectBuilder(transaction.renderer, adjustmentTable).
		Columns(
			"account_id", "policy_id", "actor_id", "authorization_revision", "credit_delta_units",
			"command_digest", "adjustment_digest", "created_at_ms", "payload_json",
		).
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("adjustment_id", adjustmentID))).
		Build()
	if err != nil {
		return domain.CreditAdjustment{}, err
	}
	var accountID, policyID, actorID, authorizationRevision, commandDigest, adjustmentDigest, payload string
	var creditDeltaUnits, createdAtMillis int64
	err = transaction.database.QueryRowContext(ctx, statement, arguments...).Scan(
		&accountID, &policyID, &actorID, &authorizationRevision, &creditDeltaUnits,
		&commandDigest, &adjustmentDigest, &createdAtMillis, &payload,
	)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.CreditAdjustment{}, domain.ErrNotFound
	}
	if err != nil {
		return domain.CreditAdjustment{}, err
	}
	var adjustment domain.CreditAdjustment
	if json.Unmarshal([]byte(payload), &adjustment) != nil || adjustment.Validate() != nil ||
		adjustment.TenantID != tenantID || adjustment.AdjustmentID != adjustmentID ||
		adjustment.AccountID != accountID || adjustment.PolicyID != policyID || adjustment.ActorID != actorID ||
		adjustment.AuthorizationRevision != authorizationRevision || adjustment.CreditDeltaUnits != creditDeltaUnits ||
		adjustment.CommandDigest != commandDigest || adjustment.AdjustmentDigest != adjustmentDigest ||
		adjustment.CreatedAt.UnixMilli() != createdAtMillis {
		return domain.CreditAdjustment{}, domain.ErrConflict
	}
	return adjustment, nil
}

func (transaction *sqlTransaction) SaveCreditAdjustment(
	ctx context.Context,
	account domain.Account,
	adjustment domain.CreditAdjustment,
	entry domain.LedgerEntry,
) error {
	available, err := account.AvailableCreditUnits()
	if err != nil || account.Validate() != nil || account.Revision < 2 || adjustment.Validate() != nil ||
		adjustment.TenantID != account.TenantID || adjustment.AccountID != account.AccountID ||
		adjustment.PolicyID != account.PolicyID || adjustment.ScopeType != account.ScopeType ||
		adjustment.SubjectID != account.SubjectID || adjustment.PeriodStart != account.PeriodStart ||
		adjustment.PeriodEnd != account.PeriodEnd || adjustment.AdjustedCreditUnits != account.AdjustedCreditUnits ||
		adjustment.ConsumedCreditUnits != account.ConsumedCreditUnits ||
		adjustment.RemainingCreditUnits != available-account.ConsumedCreditUnits ||
		entry.EntryID == "" || entry.TenantID != account.TenantID || entry.AccountID != account.AccountID ||
		entry.ReferenceID != adjustment.AdjustmentID || entry.EntryType != "adjustment" ||
		entry.CreditDeltaUnits != adjustment.CreditDeltaUnits ||
		entry.ConsumedAfterUnits != account.ConsumedCreditUnits ||
		entry.RemainingAfterUnits != adjustment.RemainingCreditUnits || entry.CreatedAt != adjustment.CreatedAt {
		return domain.ErrInvalid
	}
	update := query.NewUpdateBuilder(transaction.renderer, accountTable).
		Set("adjusted_credit_units", account.AdjustedCreditUnits).
		Set("revision", account.Revision).
		Set("updated_at_ms", adjustment.CreatedAt.UTC().UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", account.TenantID), query.Equal("account_id", account.AccountID),
			query.Equal("revision", account.Revision-1),
		))
	statement, arguments, err := update.Build()
	if err != nil {
		return err
	}
	result, err := transaction.database.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return classify(transaction.profile, err)
	}
	changed, err := result.RowsAffected()
	if err != nil || changed != 1 {
		return domain.ErrConflict
	}
	adjustmentPayload, err := json.Marshal(adjustment)
	if err != nil {
		return err
	}
	statement, arguments, err = query.NewInsertBuilder(transaction.renderer, adjustmentTable).
		Columns(
			"tenant_id", "adjustment_id", "account_id", "policy_id", "actor_id", "authorization_revision",
			"credit_delta_units", "command_digest", "adjustment_digest", "payload_json", "created_at_ms",
		).
		Values(
			adjustment.TenantID, adjustment.AdjustmentID, adjustment.AccountID, adjustment.PolicyID,
			adjustment.ActorID, adjustment.AuthorizationRevision, adjustment.CreditDeltaUnits,
			adjustment.CommandDigest, adjustment.AdjustmentDigest, string(adjustmentPayload), adjustment.CreatedAt.UTC().UnixMilli(),
		).
		Build()
	if err != nil {
		return err
	}
	if _, err := transaction.database.ExecContext(ctx, statement, arguments...); err != nil {
		return classify(transaction.profile, err)
	}
	return transaction.insertLedgerEntry(ctx, entry)
}

func (transaction *sqlTransaction) insertLedgerEntry(ctx context.Context, entry domain.LedgerEntry) error {
	if !domain.ValidIdentity(entry.EntryID) || !domain.ValidIdentity(entry.TenantID) ||
		!domain.ValidIdentity(entry.AccountID) || !domain.ValidIdentity(entry.ReferenceID) ||
		(entry.EntryType != "usage" && entry.EntryType != "adjustment") || entry.CreditDeltaUnits == 0 || entry.CreatedAt.IsZero() {
		return domain.ErrInvalid
	}
	payload, err := json.Marshal(entry)
	if err != nil {
		return err
	}
	statement, arguments, err := query.NewInsertBuilder(transaction.renderer, ledgerTable).
		Columns(
			"entry_id", "tenant_id", "account_id", "reference_id", "entry_type", "credit_delta_units",
			"consumed_after_units", "remaining_after_units", "payload_json", "created_at_ms",
		).
		Values(
			entry.EntryID, entry.TenantID, entry.AccountID, entry.ReferenceID, entry.EntryType, entry.CreditDeltaUnits,
			entry.ConsumedAfterUnits, entry.RemainingAfterUnits, string(payload), entry.CreatedAt.UTC().UnixMilli(),
		).
		Build()
	if err != nil {
		return err
	}
	if _, err := transaction.database.ExecContext(ctx, statement, arguments...); err != nil {
		return classify(transaction.profile, err)
	}
	return nil
}

func (transaction *sqlTransaction) SaveSettlement(ctx context.Context, invocation domain.Invocation, accounts []domain.Account, entries []domain.LedgerEntry) error {
	if invocation.InvocationID == "" || invocation.EvidenceDigest == "" || invocation.TenantID == "" || invocation.RequestID == "" || invocation.RecordedAt.IsZero() ||
		invocation.SettlementApplicationID != "praxis-llm-gateway" || !domain.ValidIdentity(invocation.SettlementAuthorizationRevision) {
		return domain.ErrInvalid
	}
	for _, account := range accounts {
		if account.Validate() != nil || account.TenantID != invocation.TenantID || account.Revision < 2 {
			return domain.ErrInvalid
		}
		update := query.NewUpdateBuilder(transaction.renderer, accountTable).
			Set("consumed_credit_units", account.ConsumedCreditUnits).
			Set("revision", account.Revision).
			Set("updated_at_ms", invocation.RecordedAt.UTC().UnixMilli()).
			Where(query.And(
				query.Equal("tenant_id", account.TenantID), query.Equal("account_id", account.AccountID),
				query.Equal("revision", account.Revision-1),
			))
		statement, arguments, err := update.Build()
		if err != nil {
			return err
		}
		result, err := transaction.database.ExecContext(ctx, statement, arguments...)
		if err != nil {
			return classify(transaction.profile, err)
		}
		changed, err := result.RowsAffected()
		if err != nil || changed != 1 {
			return domain.ErrConflict
		}
		if err := transaction.enqueueAlerts(ctx, account, invocation.RecordedAt); err != nil {
			return err
		}
	}
	for _, entry := range entries {
		if entry.EntryID == "" || entry.TenantID != invocation.TenantID || entry.ReferenceID != invocation.RequestID || entry.EntryType != "usage" || entry.CreditDeltaUnits >= 0 || entry.CreatedAt.IsZero() {
			return domain.ErrInvalid
		}
		if err := transaction.insertLedgerEntry(ctx, entry); err != nil {
			return err
		}
	}
	payload, err := json.Marshal(invocation)
	if err != nil {
		return err
	}
	queueWaitMs := max(int64(0), invocation.RecordedAt.UTC().UnixMilli()-invocation.OccurredAt.UTC().UnixMilli())
	statement, arguments, err := query.NewInsertBuilder(transaction.renderer, invocationTable).
		Columns("organization_id", "billing_day", "currency",
			"invocation_id", "tenant_id", "request_id", "user_id", "runtime_id", "route_key", "route_revision",
			"connection_key", "connection_revision", "pricing_revision", "protocol", "provider", "provider_model",
			"outcome", "reached_provider", "usage_source", "usage_trusted", "input_tokens", "output_tokens",
			"cache_read_tokens", "cache_write_tokens", "provider_cost_micros", "charged_credit_units", "http_status",
			"error_class", "provider_reference", "occurred_at_ms", "recorded_at_ms", "settlement_application_id",
			"settlement_authorization_revision", "evidence_digest", "traceparent", "attempt", "queue_wait_ms", "payload_json",
		).
		Values(
			invocation.OrganizationID, invocation.RecordedAt.UTC().Format(time.DateOnly), invocation.Pricing.Currency, invocation.InvocationID, invocation.TenantID, invocation.RequestID, invocation.UserID, invocation.RuntimeID,
			invocation.RouteKey, invocation.RouteRevision, invocation.ConnectionKey, invocation.ConnectionRevision,
			invocation.Pricing.PricingRevision, invocation.Protocol, invocation.Provider, invocation.ProviderModel,
			invocation.Outcome, invocation.ReachedProvider, invocation.UsageSource, invocation.UsageTrusted,
			invocation.Tokens.Input, invocation.Tokens.Output, invocation.Tokens.CacheRead, invocation.Tokens.CacheWrite,
			invocation.Charge.ProviderCostMicros, invocation.Charge.ChargedCreditUnits, invocation.HTTPStatus,
			invocation.ErrorClass, invocation.ProviderReference, invocation.OccurredAt.UTC().UnixMilli(),
			invocation.RecordedAt.UTC().UnixMilli(), invocation.SettlementApplicationID,
			invocation.SettlementAuthorizationRevision, invocation.EvidenceDigest,
			extractValidatedTraceparent(ctx), int64(1), queueWaitMs, string(payload),
		).
		Build()
	if err != nil {
		return err
	}
	if _, err := transaction.database.ExecContext(ctx, statement, arguments...); err != nil {
		return classify(transaction.profile, err)
	}
	return nil
}

func extractValidatedTraceparent(ctx context.Context) string {
	if value := domain.TraceparentFromContext(ctx); value != "" {
		return value
	}
	header := http.Header{}
	telemetry.InjectHTTPContext(ctx, header)
	return domain.NormalizeTraceparent(header.Get("Traceparent"))
}

func classify(profile ormdriver.Profile, err error) error {
	if err == nil {
		return nil
	}
	switch profile.ClassifyError(err) {
	case ormdriver.ErrorConflict, ormdriver.ErrorConstraintViolation, ormdriver.ErrorSerialization, ormdriver.ErrorDeadlock:
		return domain.ErrConflict
	default:
		return err
	}
}

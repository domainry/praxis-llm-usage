package usageledger

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"log/slog"
	"math"
	"reflect"
	"sort"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	"github.com/domainry/praxis-llm-usage/internal/observability"
)

type AdmitCapabilities interface {
	WithinAdmit(context.Context, func(context.Context, AdmitTransactionCapabilities) error) error
	Now() time.Time
}

type AdmitTransactionCapabilities interface {
	Admission(context.Context, string, string) (domain.AdmissionRecord, error)
	ActivePolicies(context.Context, string, string) ([]domain.Policy, error)
	AccountForUpdate(context.Context, domain.Account) (domain.Account, error)
	SaveAdmission(context.Context, domain.AdmissionRecord) error
}

type SettleCapabilities interface {
	WithinSettlement(context.Context, func(context.Context, SettlementTransactionCapabilities) error) error
	Now() time.Time
}

type ObserveExternalAgentCapabilities interface {
	WithinExternalAgentObservation(context.Context, func(context.Context, ExternalAgentObservationTransactionCapabilities) error) error
	Now() time.Time
}

type ExternalAgentObservationTransactionCapabilities interface {
	ExternalAgentObservation(context.Context, string, string) (domain.ExternalAgentUsageRecord, error)
	SaveExternalAgentObservation(context.Context, domain.ExternalAgentUsageRecord) error
}

type SettlementTransactionCapabilities interface {
	Settlement(context.Context, string, string) (domain.Settlement, error)
	AdmissionForSettlement(context.Context, string, string) (domain.AdmissionRecord, error)
	AccountByIDForUpdate(context.Context, string, string) (domain.Account, error)
	SaveSettlement(context.Context, domain.Invocation, []domain.Account, []domain.LedgerEntry) error
}

func ObserveExternalAgent(
	ctx context.Context,
	capabilities ObserveExternalAgentCapabilities,
	principal domain.ServicePrincipal,
	observation domain.ExternalAgentUsageObservation,
) (domain.ExternalAgentUsageRecord, bool, error) {
	observation = observation.Normalize()
	if ctx == nil || capabilities == nil ||
		principal.Validate(domain.CapabilityObserveAgent) != nil {
		return domain.ExternalAgentUsageRecord{}, false, domain.ErrForbidden
	}
	now := capabilities.Now().UTC()
	if now.IsZero() || observation.Validate(now) != nil {
		return domain.ExternalAgentUsageRecord{}, false, domain.ErrForbidden
	}
	record := domain.ExternalAgentUsageRecord{
		ExternalAgentUsageObservation: observation,
		TenantID:                      principal.TenantID, ObserverApplicationID: principal.ApplicationID,
		AuthorizationRevision: principal.AuthorizationRevision,
		UsageSource:           "external_agent_reported", UsageTrusted: false, RecordedAt: now,
	}
	record.ObservationDigest = record.ExpectedDigest()
	var replayed bool
	err := capabilities.WithinExternalAgentObservation(ctx, func(ctx context.Context, transaction ExternalAgentObservationTransactionCapabilities) error {
		existing, loadErr := transaction.ExternalAgentObservation(ctx, principal.TenantID, observation.ObservationID)
		if loadErr == nil {
			if existing.Validate() != nil || existing.TenantID != principal.TenantID {
				return domain.ErrConflict
			}
			if existing.ObservationDigest != record.ObservationDigest {
				return domain.ErrIdempotencyConflict
			}
			record, replayed = existing, true
			return nil
		}
		if !errors.Is(loadErr, domain.ErrNotFound) {
			return loadErr
		}
		return transaction.SaveExternalAgentObservation(ctx, record)
	})
	if err != nil {
		return domain.ExternalAgentUsageRecord{}, false, err
	}
	return record, replayed, nil
}

func Admit(
	ctx context.Context,
	capabilities AdmitCapabilities,
	principal domain.ServicePrincipal,
	request domain.AdmissionRequest,
) (domain.AdmissionSnapshot, bool, error) {
	request = request.Normalize()
	if ctx == nil || capabilities == nil || !principal.IsAuthorized(domain.CapabilityAdmit) || !request.IsValid() {
		return domain.AdmissionSnapshot{}, false, domain.ErrForbidden
	}
	now := capabilities.Now().UTC()
	if now.IsZero() {
		return domain.AdmissionSnapshot{}, false, domain.ErrForbidden
	}
	var snapshot domain.AdmissionSnapshot
	var replayed bool
	err := capabilities.WithinAdmit(ctx, func(ctx context.Context, transaction AdmitTransactionCapabilities) error {
		existing, loadErr := transaction.Admission(ctx, principal.TenantID, request.RequestID)
		if loadErr == nil {
			if existing.TenantID != principal.TenantID || !validAdmissionDigest(existing) {
				return domain.ErrConflict
			}
			if existing.ApplicationID != principal.ApplicationID || existing.AuthorizationRevision != principal.AuthorizationRevision ||
				!reflect.DeepEqual(existing.Request, request) {
				return domain.ErrIdempotencyConflict
			}
			snapshot, replayed = existing.Snapshot, true
			return nil
		}
		if !errors.Is(loadErr, domain.ErrNotFound) {
			return loadErr
		}
		policies, loadErr := transaction.ActivePolicies(ctx, principal.TenantID, request.UserID)
		if loadErr != nil {
			return loadErr
		}
		for _, policy := range policies {
			if policy.Validate() != nil || policy.TenantID != principal.TenantID || policy.ScopeType == domain.ScopeUser && policy.SubjectID != request.UserID {
				return domain.ErrConflict
			}
		}
		policies = domain.AdmissionPolicies(policies, domain.QuotaMemberContext{TenantID: principal.TenantID, UserID: request.UserID, OrgIDs: request.OrgIDs, Roles: request.RoleIDs})
		accounts := make([]domain.Account, 0, len(policies))
		bindings := make([]domain.AdmissionAccountBinding, 0, len(policies))
		for _, policy := range policies {
			desired, accountErr := domain.NewAccountForSubject(policy, request.UserID, request.OrgIDs, request.RoleIDs, now)
			if accountErr != nil {
				return accountErr
			}
			account, accountErr := transaction.AccountForUpdate(ctx, desired)
			if accountErr != nil {
				return accountErr
			}
			if !account.MatchesPolicyTarget(principal.TenantID, policy.PolicyID, desired) {
				return domain.ErrConflict
			}
			accounts = append(accounts, account)
			bindings = append(bindings, domain.AdmissionAccountBinding{
				AccountID: account.AccountID, PolicyID: policy.PolicyID, PolicyRevision: policy.Revision,
				ScopeType: account.ScopeType, SubjectID: account.SubjectID,
				PeriodStart: account.PeriodStart, PeriodEnd: account.PeriodEnd,
			})
		}
		allowed := len(accounts) > 0
		reason := "allowed"
		if len(accounts) == 0 {
			reason = "not_configured"
		}
		for _, account := range accounts {
			if !account.AllowsNextInvocation() {
				allowed, reason = false, "credit_limit_exceeded"
			}
		}
		sort.Slice(bindings, func(left, right int) bool { return bindings[left].AccountID < bindings[right].AccountID })
		admissionDigest, digestErr := calculateAdmissionDigest(
			principal.TenantID, principal.ApplicationID, principal.AuthorizationRevision, request, bindings, allowed, reason,
		)
		if digestErr != nil {
			return digestErr
		}
		snapshot = domain.AdmissionSnapshot{
			RequestID: request.RequestID, Allowed: allowed, Reason: reason, AccountBindings: bindings,
			AdmissionDigest: admissionDigest, CreatedAt: now,
		}
		return transaction.SaveAdmission(ctx, domain.AdmissionRecord{
			TenantID: principal.TenantID, ApplicationID: principal.ApplicationID,
			AuthorizationRevision: principal.AuthorizationRevision, Request: request, Snapshot: snapshot,
		})
	})
	if err != nil {
		observability.LogBizEvent(ctx, nil, slog.LevelError, "praxis-llm-usage", "usage.admit.failed", map[string]any{
			"tenant_id":  principal.TenantID,
			"request_id": request.RequestID,
			"stage":      "admit",
			"error_code": err.Error(),
			"retryable":  !errors.Is(err, domain.ErrIdempotencyConflict),
		})
		return domain.AdmissionSnapshot{}, false, err
	}
	if !snapshot.Allowed {
		observability.LogBizEvent(ctx, nil, slog.LevelWarn, "praxis-llm-usage", "usage.admit.denied", map[string]any{
			"tenant_id":  principal.TenantID,
			"request_id": request.RequestID,
			"reason":     snapshot.Reason,
			"replayed":   replayed,
		})
	}
	return snapshot, replayed, nil
}

func Settle(
	ctx context.Context,
	capabilities SettleCapabilities,
	principal domain.ServicePrincipal,
	evidence domain.InvocationEvidence,
) (domain.Settlement, bool, error) {
	evidence = evidence.Normalize()
	if ctx == nil || capabilities == nil || principal.Validate(domain.CapabilitySettle) != nil {
		return domain.Settlement{}, false, domain.ErrForbidden
	}
	now := capabilities.Now().UTC()
	if now.IsZero() || evidence.Validate(now) != nil {
		return domain.Settlement{}, false, domain.ErrForbidden
	}
	evidenceDigest, err := digest(evidence)
	if err != nil {
		return domain.Settlement{}, false, domain.ErrInvalid
	}
	var settlement domain.Settlement
	var replayed bool
	err = capabilities.WithinSettlement(ctx, func(ctx context.Context, transaction SettlementTransactionCapabilities) error {
		admission, loadErr := transaction.AdmissionForSettlement(ctx, principal.TenantID, evidence.RequestID)
		if loadErr != nil {
			return loadErr
		}
		existing, loadErr := transaction.Settlement(ctx, principal.TenantID, evidence.RequestID)
		if loadErr == nil {
			if existing.Invocation.EvidenceDigest != evidenceDigest {
				return domain.ErrIdempotencyConflict
			}
			settlement, replayed = existing, true
			return nil
		}
		if !errors.Is(loadErr, domain.ErrNotFound) {
			return loadErr
		}
		if !validAdmissionDigest(admission) {
			return domain.ErrConflict
		}
		if admission.ApplicationID != principal.ApplicationID || !admission.Snapshot.Allowed {
			return domain.ErrForbidden
		}
		bound, bindErr := evidence.Bind(admission)
		if bindErr != nil {
			return bindErr
		}
		charge, chargeErr := admission.Request.Pricing.Price(bound.Tokens)
		if chargeErr != nil {
			return chargeErr
		}
		accounts := make([]domain.Account, 0, len(admission.Snapshot.AccountBindings))
		entries := make([]domain.LedgerEntry, 0, len(admission.Snapshot.AccountBindings))
		for _, binding := range admission.Snapshot.AccountBindings {
			account, accountErr := transaction.AccountByIDForUpdate(ctx, principal.TenantID, binding.AccountID)
			if accountErr != nil || !account.MatchesBinding(principal.TenantID, binding) {
				return domain.ErrConflict
			}
			if charge.ChargedCreditUnits > math.MaxInt64-account.ConsumedCreditUnits {
				return domain.ErrInvalid
			}
			if charge.ChargedCreditUnits > 0 {
				account.ConsumedCreditUnits += charge.ChargedCreditUnits
				account.Revision++
				accounts = append(accounts, account)
				available, availableErr := account.AvailableCreditUnits()
				if availableErr != nil {
					return availableErr
				}
				entries = append(entries, domain.LedgerEntry{
					EntryID:  "ledger_" + domain.Fingerprint(principal.TenantID, evidence.RequestID, account.AccountID)[:32],
					TenantID: principal.TenantID, AccountID: account.AccountID, ReferenceID: evidence.RequestID,
					EntryType: "usage", CreditDeltaUnits: -charge.ChargedCreditUnits,
					ConsumedAfterUnits: account.ConsumedCreditUnits, RemainingAfterUnits: available - account.ConsumedCreditUnits, CreatedAt: now,
				})
			}
		}
		invocation := domain.Invocation{
			OrganizationID: admission.Request.PrimaryOrganization(),
			InvocationID:   "inv_" + domain.Fingerprint(principal.TenantID, evidence.RequestID)[:32], EvidenceDigest: evidenceDigest,
			TenantID: principal.TenantID, UserID: admission.Request.UserID, RuntimeID: admission.Request.RuntimeID,
			RequestID: evidence.RequestID, RouteKey: bound.RouteKey, RouteRevision: bound.RouteRevision,
			ConnectionKey: bound.ConnectionKey, ConnectionRevision: bound.ConnectionRevision,
			Pricing: admission.Request.Pricing, Protocol: bound.Protocol, Provider: bound.Provider, ProviderModel: bound.ProviderModel,
			Outcome: bound.Outcome, ReachedProvider: bound.ReachedProvider, UsageSource: bound.UsageSource,
			UsageTrusted: bound.UsageTrusted, Tokens: bound.Tokens, Charge: charge, HTTPStatus: bound.HTTPStatus,
			ErrorClass: bound.ErrorClass, ProviderReference: bound.ProviderReference, FirstTokenMillis: bound.FirstTokenMillis,
			DurationMillis: bound.DurationMillis, OccurredAt: bound.OccurredAt, RecordedAt: now,
			SettlementApplicationID:         principal.ApplicationID,
			SettlementAuthorizationRevision: principal.AuthorizationRevision,
		}
		if saveErr := transaction.SaveSettlement(ctx, invocation, accounts, entries); saveErr != nil {
			return saveErr
		}
		settlement = domain.Settlement{Invocation: invocation, Entries: entries}
		return nil
	})
	if err != nil {
		observability.LogBizEvent(ctx, nil, slog.LevelError, "praxis-llm-usage", "usage.settle.failed", map[string]any{
			"tenant_id":  principal.TenantID,
			"request_id": evidence.RequestID,
			"stage":      "settle",
			"error_code": err.Error(),
			"retryable":  !errors.Is(err, domain.ErrIdempotencyConflict) && !errors.Is(err, domain.ErrForbidden),
		})
		return domain.Settlement{}, false, err
	}
	if replayed {
		observability.LogBizEvent(ctx, nil, slog.LevelWarn, "praxis-llm-usage", "usage.settle.replayed", map[string]any{
			"tenant_id":  principal.TenantID,
			"request_id": evidence.RequestID,
		})
	} else {
		observability.LogBizEvent(ctx, nil, slog.LevelInfo, "praxis-llm-usage", "usage.settle.completed", map[string]any{
			"tenant_id":     principal.TenantID,
			"request_id":    evidence.RequestID,
			"route_key":     settlement.Invocation.RouteKey,
			"charged_units": settlement.Invocation.Charge.ChargedCreditUnits,
		})
	}
	return settlement, replayed, nil
}

func digest(value any) (string, error) {
	content, err := json.Marshal(value)
	if err != nil {
		return "", err
	}
	digest := sha256.Sum256(content)
	return hex.EncodeToString(digest[:]), nil
}

func calculateAdmissionDigest(
	tenantID string,
	applicationID string,
	authorizationRevision string,
	request domain.AdmissionRequest,
	bindings []domain.AdmissionAccountBinding,
	allowed bool,
	reason string,
) (string, error) {
	requestDigest, err := digest(request)
	if err != nil {
		return "", err
	}
	bindingDigest, err := digest(bindings)
	if err != nil {
		return "", err
	}
	return domain.Fingerprint(
		tenantID, applicationID, authorizationRevision, requestDigest, bindingDigest, boolValue(allowed), reason,
	), nil
}

func validAdmissionDigest(record domain.AdmissionRecord) bool {
	if record.Validate() != nil {
		return false
	}
	expected, err := calculateAdmissionDigest(
		record.TenantID, record.ApplicationID, record.AuthorizationRevision, record.Request,
		record.Snapshot.AccountBindings, record.Snapshot.Allowed, record.Snapshot.Reason,
	)
	return err == nil && expected == record.Snapshot.AdmissionDigest
}

func boolValue(value bool) string {
	if value {
		return "true"
	}
	return "false"
}

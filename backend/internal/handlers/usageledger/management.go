package usageledger

import (
	"context"
	"errors"
	"strconv"
	"strings"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

type CreatePolicyCapabilities interface {
	WithinPolicyCreation(context.Context, func(context.Context, CreatePolicyTransactionCapabilities) error) error
	Now() time.Time
}

type CreatePolicyTransactionCapabilities interface {
	PolicyForUpdate(context.Context, string, string) (domain.Policy, error)
	PolicyChangeForRevision(context.Context, string, string, int64) (domain.PolicyChange, error)
	InsertPolicy(context.Context, domain.Policy, domain.PolicyChange) error
}

type UpdatePolicyCapabilities interface {
	WithinPolicyUpdate(context.Context, func(context.Context, UpdatePolicyTransactionCapabilities) error) error
	Now() time.Time
}

type UpdatePolicyTransactionCapabilities interface {
	PolicyForUpdate(context.Context, string, string) (domain.Policy, error)
	PolicyChangeForRevision(context.Context, string, string, int64) (domain.PolicyChange, error)
	SavePolicy(context.Context, domain.Policy, int64, domain.PolicyChange) error
}

type AdjustCreditsCapabilities interface {
	WithinCreditAdjustment(context.Context, func(context.Context, CreditAdjustmentTransactionCapabilities) error) error
	Now() time.Time
}

type CreditAdjustmentTransactionCapabilities interface {
	CreditAdjustment(context.Context, string, string) (domain.CreditAdjustment, error)
	PolicyForUpdate(context.Context, string, string) (domain.Policy, error)
	AccountForUpdate(context.Context, domain.Account) (domain.Account, error)
	SaveCreditAdjustment(context.Context, domain.Account, domain.CreditAdjustment, domain.LedgerEntry) error
}

type CreatePolicyCommand = domain.CreatePolicyCommand

func normalizeCreatePolicyCommand(command CreatePolicyCommand) CreatePolicyCommand {
	command.PolicyID = strings.TrimSpace(command.PolicyID)
	command.SubjectID = strings.TrimSpace(command.SubjectID)
	command.Period = strings.TrimSpace(command.Period)
	return command
}

func CreatePolicy(
	ctx context.Context,
	capabilities CreatePolicyCapabilities,
	principal domain.ManagementPrincipal,
	command CreatePolicyCommand,
) (domain.Policy, bool, error) {
	command = normalizeCreatePolicyCommand(command)
	policy := domain.Policy{
		PolicyID: command.PolicyID, TenantID: principal.TenantID, ScopeType: command.ScopeType,
		SubjectID: command.SubjectID, Period: command.Period, BaseCreditUnits: command.BaseCreditUnits, AlertThresholds: command.AlertThresholds,
		Status: "active", Revision: 1,
	}
	if ctx == nil || capabilities == nil ||
		!principal.IsAuthorized(domain.CapabilityPolicyManage) || !policy.IsValid() {
		return domain.Policy{}, false, domain.ErrForbidden
	}
	now := capabilities.Now().UTC().Truncate(time.Millisecond)
	if now.IsZero() {
		return domain.Policy{}, false, domain.ErrForbidden
	}
	commandDigest := domain.Fingerprint(
		domain.PolicyCreated, principal.TenantID, principal.SubjectID, principal.AuthorizationRevision,
		policy.PolicyID, string(policy.ScopeType), policy.SubjectID, policy.Period,
		strconv.FormatInt(policy.BaseCreditUnits, 10), policy.AlertThresholds, policy.Status,
	)
	change := newPolicyChange(domain.PolicyCreated, principal, policy, 0, commandDigest, now)
	var replayed bool
	err := capabilities.WithinPolicyCreation(ctx, func(ctx context.Context, transaction CreatePolicyTransactionCapabilities) error {
		existing, loadErr := transaction.PolicyForUpdate(ctx, principal.TenantID, policy.PolicyID)
		if loadErr == nil {
			if existing != policy {
				return domain.ErrConflict
			}
			existingChange, changeErr := transaction.PolicyChangeForRevision(ctx, principal.TenantID, policy.PolicyID, policy.Revision)
			if changeErr != nil || !existingChange.Binds(existing) || existingChange.CommandDigest != commandDigest {
				return domain.ErrConflict
			}
			replayed = true
			return nil
		}
		if !errors.Is(loadErr, domain.ErrNotFound) {
			return loadErr
		}
		return transaction.InsertPolicy(ctx, policy, change)
	})
	if err != nil {
		return domain.Policy{}, false, err
	}
	return policy, replayed, nil
}

type UpdatePolicyCommand = domain.UpdatePolicyCommand

func normalizeUpdatePolicyCommand(command UpdatePolicyCommand) UpdatePolicyCommand {
	command.PolicyID = strings.TrimSpace(command.PolicyID)
	command.Status = strings.TrimSpace(command.Status)
	return command
}

func UpdatePolicy(
	ctx context.Context,
	capabilities UpdatePolicyCapabilities,
	principal domain.ManagementPrincipal,
	command UpdatePolicyCommand,
) (domain.Policy, bool, error) {
	command = normalizeUpdatePolicyCommand(command)
	if ctx == nil || capabilities == nil || !principal.IsAuthorized(domain.CapabilityPolicyManage) || !command.IsValid() {
		return domain.Policy{}, false, domain.ErrForbidden
	}
	now := capabilities.Now().UTC().Truncate(time.Millisecond)
	if now.IsZero() {
		return domain.Policy{}, false, domain.ErrForbidden
	}
	commandDigest := domain.Fingerprint(
		domain.PolicyUpdated, principal.TenantID, principal.SubjectID, principal.AuthorizationRevision,
		command.PolicyID, strconv.FormatInt(command.ExpectedRevision, 10),
		strconv.FormatInt(command.BaseCreditUnits, 10), command.AlertThresholds, command.Status,
	)
	var updated domain.Policy
	var replayed bool
	err := capabilities.WithinPolicyUpdate(ctx, func(ctx context.Context, transaction UpdatePolicyTransactionCapabilities) error {
		current, loadErr := transaction.PolicyForUpdate(ctx, principal.TenantID, command.PolicyID)
		if loadErr != nil {
			return loadErr
		}
		if current.TenantID != principal.TenantID || current.Validate() != nil {
			return domain.ErrConflict
		}
		if current.Revision == command.ExpectedRevision+1 && current.BaseCreditUnits == command.BaseCreditUnits && current.AlertThresholds == command.AlertThresholds && current.Status == command.Status {
			change, changeErr := transaction.PolicyChangeForRevision(ctx, principal.TenantID, current.PolicyID, current.Revision)
			if changeErr != nil || !change.Binds(current) || change.CommandDigest != commandDigest {
				return domain.ErrConflict
			}
			updated, replayed = current, true
			return nil
		}
		if current.Revision != command.ExpectedRevision {
			return domain.ErrConflict
		}
		updated = current
		updated.AlertThresholds = command.AlertThresholds
		updated.BaseCreditUnits = command.BaseCreditUnits
		updated.Status = command.Status
		updated.Revision++
		if updated.Validate() != nil {
			return domain.ErrInvalid
		}
		change := newPolicyChange(domain.PolicyUpdated, principal, updated, command.ExpectedRevision, commandDigest, now)
		return transaction.SavePolicy(ctx, updated, command.ExpectedRevision, change)
	})
	if err != nil {
		return domain.Policy{}, false, err
	}
	return updated, replayed, nil
}

func newPolicyChange(
	operation string,
	principal domain.ManagementPrincipal,
	policy domain.Policy,
	previousRevision int64,
	commandDigest string,
	now time.Time,
) domain.PolicyChange {
	change := domain.PolicyChange{
		ChangeID: "policy_change_" + domain.Fingerprint(
			principal.TenantID, policy.PolicyID, strconv.FormatInt(policy.Revision, 10),
		)[:32],
		CommandDigest: commandDigest, Operation: operation, TenantID: principal.TenantID,
		PolicyID: policy.PolicyID, ScopeType: policy.ScopeType, SubjectID: policy.SubjectID,
		Period: policy.Period, BaseCreditUnits: policy.BaseCreditUnits, AlertThresholds: policy.AlertThresholds, Status: policy.Status,
		PreviousRevision: previousRevision, PolicyRevision: policy.Revision,
		ActorID: principal.SubjectID, AuthorizationRevision: principal.AuthorizationRevision, OccurredAt: now,
	}
	change.ChangeDigest = change.ExpectedDigest()
	return change
}

type AdjustCreditsCommand = domain.AdjustCreditsCommand

func normalizeAdjustCreditsCommand(command AdjustCreditsCommand) AdjustCreditsCommand {
	command.AdjustmentID = strings.TrimSpace(command.AdjustmentID)
	command.PolicyID = strings.TrimSpace(command.PolicyID)
	command.Reason = strings.TrimSpace(command.Reason)
	return command
}

func AdjustCredits(
	ctx context.Context,
	capabilities AdjustCreditsCapabilities,
	principal domain.ManagementPrincipal,
	command AdjustCreditsCommand,
) (domain.CreditAdjustment, bool, error) {
	command = normalizeAdjustCreditsCommand(command)
	if ctx == nil || capabilities == nil || !principal.IsAuthorized(domain.CapabilityCreditAdjust) || !command.IsValid() {
		return domain.CreditAdjustment{}, false, domain.ErrForbidden
	}
	now := capabilities.Now().UTC()
	if now.IsZero() {
		return domain.CreditAdjustment{}, false, domain.ErrForbidden
	}
	commandDigest := domain.Fingerprint(
		principal.TenantID, principal.SubjectID, principal.AuthorizationRevision, command.AdjustmentID,
		command.PolicyID, strconv.FormatInt(command.CreditDeltaUnits, 10), command.Reason,
	)
	var adjustment domain.CreditAdjustment
	var replayed bool
	err := capabilities.WithinCreditAdjustment(ctx, func(ctx context.Context, transaction CreditAdjustmentTransactionCapabilities) error {
		existing, loadErr := transaction.CreditAdjustment(ctx, principal.TenantID, command.AdjustmentID)
		if loadErr == nil {
			if existing.Validate() != nil || existing.TenantID != principal.TenantID || existing.CommandDigest != commandDigest {
				return domain.ErrConflict
			}
			adjustment, replayed = existing, true
			return nil
		}
		if !errors.Is(loadErr, domain.ErrNotFound) {
			return loadErr
		}
		policy, loadErr := transaction.PolicyForUpdate(ctx, principal.TenantID, command.PolicyID)
		if loadErr != nil {
			return loadErr
		}
		if policy.Validate() != nil || policy.TenantID != principal.TenantID || policy.Status != "active" {
			return domain.ErrConflict
		}
		userID := principal.SubjectID
		if policy.ScopeType == domain.ScopeUser {
			userID = policy.SubjectID
		}
		desired, accountErr := domain.NewAccount(policy, userID, now)
		if accountErr != nil {
			return accountErr
		}
		current, accountErr := transaction.AccountForUpdate(ctx, desired)
		if accountErr != nil {
			return accountErr
		}
		if !current.MatchesPolicyTarget(principal.TenantID, policy.PolicyID, desired) {
			return domain.ErrConflict
		}
		updated, accountErr := current.AdjustCreditUnits(command.CreditDeltaUnits)
		if accountErr != nil {
			return accountErr
		}
		available, accountErr := updated.AvailableCreditUnits()
		if accountErr != nil {
			return accountErr
		}
		adjustment = domain.CreditAdjustment{
			AdjustmentID: command.AdjustmentID, CommandDigest: commandDigest, TenantID: principal.TenantID,
			AccountID: updated.AccountID, PolicyID: policy.PolicyID, PolicyRevision: policy.Revision,
			ScopeType: updated.ScopeType, SubjectID: updated.SubjectID, PeriodStart: updated.PeriodStart,
			PeriodEnd: updated.PeriodEnd, CreditDeltaUnits: command.CreditDeltaUnits,
			AdjustedCreditUnits: updated.AdjustedCreditUnits, ConsumedCreditUnits: updated.ConsumedCreditUnits,
			RemainingCreditUnits: available - updated.ConsumedCreditUnits, Reason: command.Reason,
			ActorID: principal.SubjectID, AuthorizationRevision: principal.AuthorizationRevision, CreatedAt: now,
		}
		adjustment.AdjustmentDigest = adjustment.ExpectedDigest()
		if adjustment.Validate() != nil {
			return domain.ErrInvalid
		}
		entry := domain.LedgerEntry{
			EntryID:  "ledger_" + domain.Fingerprint(principal.TenantID, "adjustment", command.AdjustmentID, updated.AccountID)[:32],
			TenantID: principal.TenantID, AccountID: updated.AccountID, ReferenceID: command.AdjustmentID,
			EntryType: "adjustment", CreditDeltaUnits: command.CreditDeltaUnits,
			ConsumedAfterUnits: updated.ConsumedCreditUnits, RemainingAfterUnits: available - updated.ConsumedCreditUnits,
			CreatedAt: now,
		}
		return transaction.SaveCreditAdjustment(ctx, updated, adjustment, entry)
	})
	if err != nil {
		return domain.CreditAdjustment{}, false, err
	}
	return adjustment, replayed, nil
}

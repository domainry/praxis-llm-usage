package usageledger

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"math"
	"sort"
	"strconv"
	"strings"
	"time"
)

var (
	ErrInvalid             = errors.New("usage request is invalid")
	ErrForbidden           = errors.New("usage request is forbidden")
	ErrConflict            = errors.New("usage request conflicts with existing state")
	ErrIdempotencyConflict = fmt.Errorf("usage idempotency conflict: %w", ErrConflict)
	ErrNotFound            = errors.New("usage record was not found")
	ErrNotConfigured       = errors.New("usage policy is not configured")
)

const (
	UsageAudience          = "praxis-llm-usage"
	GatewayApplication     = "praxis-llm-gateway"
	ControlApplication     = "praxis-control"
	CapabilityAdmit        = "usage.admit"
	CapabilitySettle       = "usage.settle"
	CapabilityObserveAgent = "usage.external.observe"
	CapabilityPolicyManage = "usage.policy.manage"
	CapabilityCreditAdjust = "usage.credit.adjust"
	CapabilityOwnRead      = "usage.own.read"
	CapabilityTenantRead   = "usage.tenant.read"
)

type ServicePrincipal struct {
	TenantID              string
	ApplicationID         string
	AuthorizationRevision string
	Capabilities          map[string]struct{}
}

func (principal ServicePrincipal) Allows(capability string) bool {
	_, ok := principal.Capabilities[capability]
	return ok
}

func (principal ServicePrincipal) Validate(capability string) error {
	if !ValidIdentity(principal.TenantID) || !ValidIdentity(principal.AuthorizationRevision) ||
		!principal.Allows(capability) {
		return ErrForbidden
	}
	switch capability {
	case CapabilityAdmit, CapabilitySettle:
		if principal.ApplicationID != GatewayApplication {
			return ErrForbidden
		}
	case CapabilityObserveAgent:
		if principal.ApplicationID != ControlApplication {
			return ErrForbidden
		}
	default:
		return ErrForbidden
	}
	return nil
}

func (principal ServicePrincipal) IsAuthorized(capability string) bool {
	return principal.Validate(capability) == nil
}

type ManagementPrincipal struct {
	TenantID              string
	SubjectID             string
	AuthorizationRevision string
	Capabilities          map[string]struct{}
}

func (principal ManagementPrincipal) Allows(capability string) bool {
	_, ok := principal.Capabilities[capability]
	return ok
}

func (principal ManagementPrincipal) Validate(capability string) error {
	if !ValidIdentity(principal.TenantID) || !ValidIdentity(principal.SubjectID) ||
		!ValidIdentity(principal.AuthorizationRevision) || !principal.Allows(capability) {
		return ErrForbidden
	}
	return nil
}

func (principal ManagementPrincipal) IsAuthorized(capability string) bool {
	return principal.Validate(capability) == nil
}

type ScopeType string

const (
	ScopeTenant       ScopeType = "tenant"
	ScopeOrganization ScopeType = "organization"
	ScopeRole         ScopeType = "role"
	ScopeUser         ScopeType = "user"
)

func (scope ScopeType) IsValid() bool {
	return scope == ScopeTenant || scope == ScopeOrganization || scope == ScopeRole || scope == ScopeUser
}

type Policy struct {
	PolicyID        string
	TenantID        string
	ScopeType       ScopeType
	SubjectID       string
	Period          string
	AlertThresholds string
	BaseCreditUnits int64
	Status          string
	Revision        int64
}

const (
	PolicyCreated = "policy.created"
	PolicyUpdated = "policy.updated"
)

type PolicyChange struct {
	ChangeID              string
	CommandDigest         string
	ChangeDigest          string
	Operation             string
	TenantID              string
	PolicyID              string
	ScopeType             ScopeType
	SubjectID             string
	Period                string
	AlertThresholds       string
	BaseCreditUnits       int64
	Status                string
	PreviousRevision      int64
	PolicyRevision        int64
	ActorID               string
	AuthorizationRevision string
	OccurredAt            time.Time
}

func (change PolicyChange) hasValidDigests() bool {
	return ValidIdentity(change.ChangeID) && len(change.CommandDigest) == 64 && len(change.ChangeDigest) == 64
}

func (change PolicyChange) hasValidActor() bool {
	return ValidIdentity(change.ActorID) && ValidIdentity(change.AuthorizationRevision) && !change.OccurredAt.IsZero()
}

func (change PolicyChange) Validate() error {
	policy := change.Policy()
	if !change.hasValidDigests() || !change.hasValidActor() || !policy.IsValid() {
		return ErrInvalid
	}
	switch change.Operation {
	case PolicyCreated:
		if change.PreviousRevision != 0 || change.PolicyRevision != 1 {
			return ErrInvalid
		}
	case PolicyUpdated:
		if change.PreviousRevision < 1 || change.PolicyRevision != change.PreviousRevision+1 {
			return ErrInvalid
		}
	default:
		return ErrInvalid
	}
	if change.ChangeDigest != change.ExpectedDigest() {
		return ErrInvalid
	}
	return nil
}

func (change PolicyChange) Policy() Policy {
	return Policy{
		PolicyID: change.PolicyID, TenantID: change.TenantID, ScopeType: change.ScopeType,
		SubjectID: change.SubjectID, Period: change.Period, BaseCreditUnits: change.BaseCreditUnits, AlertThresholds: change.AlertThresholds,
		Status: change.Status, Revision: change.PolicyRevision,
	}
}

func (change PolicyChange) Binds(policy Policy) bool {
	return change.Validate() == nil && policy.Validate() == nil && change.Policy() == policy
}

func (change PolicyChange) ExpectedDigest() string {
	return Fingerprint(
		change.ChangeID, change.CommandDigest, change.Operation, change.TenantID, change.PolicyID,
		string(change.ScopeType), change.SubjectID, change.Period, strconv.FormatInt(change.BaseCreditUnits, 10),
		change.AlertThresholds, change.Status, strconv.FormatInt(change.PreviousRevision, 10), strconv.FormatInt(change.PolicyRevision, 10),
		change.ActorID, change.AuthorizationRevision, change.OccurredAt.UTC().Format(time.RFC3339Nano),
	)
}

func (policy Policy) hasValidIdentity() bool {
	return ValidIdentity(policy.PolicyID) && ValidIdentity(policy.TenantID)
}

func (policy Policy) hasValidCreditLimit() bool {
	return ValidThresholds(policy.AlertThresholds) && policy.BaseCreditUnits >= 1 && policy.Revision >= 1
}

func (policy Policy) hasSupportedStatus() bool {
	return policy.Status == "active" || policy.Status == "disabled"
}

func (policy Policy) hasSupportedPeriod() bool {
	return policy.Period == "daily" || policy.Period == "monthly"
}

func (policy Policy) Validate() error {
	if !policy.hasValidIdentity() || !policy.hasValidCreditLimit() ||
		!policy.hasSupportedStatus() || !policy.hasSupportedPeriod() {
		return ErrInvalid
	}
	switch policy.ScopeType {
	case ScopeTenant:
		if policy.SubjectID != "" {
			return ErrInvalid
		}
	case ScopeOrganization, ScopeRole, ScopeUser:
		if !ValidIdentity(policy.SubjectID) {
			return ErrInvalid
		}
	default:
		return ErrInvalid
	}
	return nil
}

func (policy Policy) IsValid() bool {
	return policy.Validate() == nil
}

func (policy Policy) isActive() bool {
	return policy.Status == "active"
}

func (policy Policy) matchesSubject(userID string) bool {
	return policy.ScopeType == ScopeTenant || (policy.ScopeType == ScopeUser && policy.SubjectID == userID)
}

func (policy Policy) Applies(userID string) bool {
	return policy.isActive() && policy.matchesSubject(userID)
}

func (policy Policy) AppliesToSubject(userID string, orgIDs, roleIDs []string) bool {
	if !policy.isActive() {
		return false
	}
	switch policy.ScopeType {
	case ScopeTenant:
		return true
	case ScopeUser:
		return policy.SubjectID == userID
	case ScopeOrganization:
		for _, id := range orgIDs {
			if id == policy.SubjectID {
				return true
			}
		}
		return false
	case ScopeRole:
		for _, id := range roleIDs {
			if id == policy.SubjectID {
				return true
			}
		}
		return false
	default:
		return false
	}
}

func (policy Policy) PeriodRange(now time.Time) (time.Time, time.Time, error) {
	now = now.UTC()
	switch policy.Period {
	case "daily":
		start := time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, time.UTC)
		return start, start.AddDate(0, 0, 1), nil
	case "monthly":
		start := time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, time.UTC)
		return start, start.AddDate(0, 1, 0), nil
	default:
		return time.Time{}, time.Time{}, ErrInvalid
	}
}

type Account struct {
	AccountID           string
	TenantID            string
	PolicyID            string
	ScopeType           ScopeType
	SubjectID           string
	PeriodStart         time.Time
	PeriodEnd           time.Time
	BaseCreditUnits     int64
	AdjustedCreditUnits int64
	ConsumedCreditUnits int64
	Revision            int64
}

func NewAccount(policy Policy, userID string, now time.Time) (Account, error) {
	return NewAccountForSubject(policy, userID, nil, nil, now)
}

func NewAccountForSubject(policy Policy, userID string, orgIDs, roleIDs []string, now time.Time) (Account, error) {
	if policy.Validate() != nil || !policy.AppliesToSubject(userID, orgIDs, roleIDs) {
		return Account{}, ErrInvalid
	}
	start, end, err := policy.PeriodRange(now)
	if err != nil {
		return Account{}, err
	}
	subjectID := policy.SubjectID
	if policy.ScopeType == ScopeTenant {
		subjectID = policy.TenantID
	}
	digest := sha256.Sum256([]byte(strings.Join([]string{policy.TenantID, policy.PolicyID, string(policy.ScopeType), subjectID, start.Format(time.RFC3339Nano)}, "\x00")))
	return Account{
		AccountID: "account_" + hex.EncodeToString(digest[:16]), TenantID: policy.TenantID, PolicyID: policy.PolicyID,
		ScopeType: policy.ScopeType, SubjectID: subjectID, PeriodStart: start, PeriodEnd: end,
		BaseCreditUnits: policy.BaseCreditUnits, Revision: 1,
	}, nil
}

func (account Account) hasValidIdentity() bool {
	return ValidIdentity(account.AccountID) && ValidIdentity(account.TenantID) && ValidIdentity(account.PolicyID)
}

func (account Account) hasValidScope() bool {
	return account.ScopeType.IsValid() && ValidIdentity(account.SubjectID)
}

func (account Account) hasValidPeriod() bool {
	return !account.PeriodStart.IsZero() && account.PeriodEnd.After(account.PeriodStart)
}

func (account Account) hasValidBalances() bool {
	return account.BaseCreditUnits >= 1 && account.ConsumedCreditUnits >= 0 && account.Revision >= 1
}

func (account Account) Validate() error {
	if !account.hasValidIdentity() || !account.hasValidScope() ||
		!account.hasValidPeriod() || !account.hasValidBalances() {
		return ErrInvalid
	}
	if _, err := account.AvailableCreditUnits(); err != nil {
		return err
	}
	return nil
}

func (account Account) IsValid() bool {
	return account.Validate() == nil
}

func (account Account) hasPolicyOwner(tenantID, policyID string) bool {
	return account.TenantID == tenantID && account.PolicyID == policyID
}

func (account Account) hasScopeTarget(scopeType ScopeType, subjectID string) bool {
	return account.ScopeType == scopeType && account.SubjectID == subjectID
}

func (account Account) hasPeriodWindow(start, end time.Time) bool {
	return account.PeriodStart == start && account.PeriodEnd == end
}

func (account Account) MatchesPolicyTarget(tenantID, policyID string, expected Account) bool {
	return account.IsValid() &&
		account.hasPolicyOwner(tenantID, policyID) &&
		account.hasScopeTarget(expected.ScopeType, expected.SubjectID) &&
		account.hasPeriodWindow(expected.PeriodStart, expected.PeriodEnd)
}

func (account Account) MatchesBinding(tenantID string, binding AdmissionAccountBinding) bool {
	return account.IsValid() &&
		account.hasPolicyOwner(tenantID, binding.PolicyID) &&
		account.hasScopeTarget(binding.ScopeType, binding.SubjectID) &&
		account.hasPeriodWindow(binding.PeriodStart, binding.PeriodEnd)
}

func (account Account) AvailableCreditUnits() (int64, error) {
	if account.BaseCreditUnits < 1 || account.AdjustedCreditUnits < -account.BaseCreditUnits ||
		account.AdjustedCreditUnits > math.MaxInt64-account.BaseCreditUnits {
		return 0, ErrInvalid
	}
	return account.BaseCreditUnits + account.AdjustedCreditUnits, nil
}

func (account Account) AllowsNextInvocation() bool {
	available, err := account.AvailableCreditUnits()
	return err == nil && account.ConsumedCreditUnits < available
}

func (account Account) exceedsMaxAdjustment(delta int64) bool {
	return delta > 0 && account.AdjustedCreditUnits > math.MaxInt64-delta
}

func (account Account) belowMinAdjustment(delta int64) bool {
	return delta < 0 && account.AdjustedCreditUnits < math.MinInt64-delta
}

func (account Account) canAdvanceRevision() bool {
	return account.Revision < math.MaxInt64
}

func (account Account) AdjustCreditUnits(delta int64) (Account, error) {
	if !account.IsValid() || delta == 0 ||
		account.exceedsMaxAdjustment(delta) || account.belowMinAdjustment(delta) ||
		!account.canAdvanceRevision() {
		return Account{}, ErrInvalid
	}
	account.AdjustedCreditUnits += delta
	account.Revision++
	if account.Validate() != nil {
		return Account{}, ErrInvalid
	}
	return account, nil
}

type PricingSnapshot struct {
	PricingRevision                    string
	Currency                           string
	InputProviderMicrosPerMillion      int64
	OutputProviderMicrosPerMillion     int64
	CacheReadProviderMicrosPerMillion  int64
	CacheWriteProviderMicrosPerMillion int64
	InputCreditUnitsPerMillion         int64
	OutputCreditUnitsPerMillion        int64
	CacheReadCreditUnitsPerMillion     int64
	CacheWriteCreditUnitsPerMillion    int64
}

func (pricing PricingSnapshot) Normalize() PricingSnapshot {
	pricing.PricingRevision = strings.TrimSpace(pricing.PricingRevision)
	pricing.Currency = strings.ToUpper(strings.TrimSpace(pricing.Currency))
	return pricing
}

func (pricing PricingSnapshot) Validate() error {
	if !ValidIdentity(pricing.PricingRevision) || pricing.Currency != "USD" && pricing.Currency != "CNY" {
		return ErrInvalid
	}
	for _, value := range []int64{
		pricing.InputProviderMicrosPerMillion, pricing.OutputProviderMicrosPerMillion,
		pricing.CacheReadProviderMicrosPerMillion, pricing.CacheWriteProviderMicrosPerMillion,
		pricing.InputCreditUnitsPerMillion, pricing.OutputCreditUnitsPerMillion,
		pricing.CacheReadCreditUnitsPerMillion, pricing.CacheWriteCreditUnitsPerMillion,
	} {
		if value < 0 {
			return ErrInvalid
		}
	}
	if pricing.OutputCreditUnitsPerMillion == 0 {
		return ErrInvalid
	}
	return nil
}

func (pricing PricingSnapshot) IsValid() bool {
	return pricing.Validate() == nil
}

type TokenUsage struct {
	Input      int64
	Output     int64
	CacheRead  int64
	CacheWrite int64
}

type ExternalAgentUsageObservation struct {
	ObservationID       string
	UserID              string
	RuntimeID           string
	WorkspaceID         string
	SessionID           string
	RunID               string
	MessageID           string
	AgentProvider       string
	ProviderModel       string
	Tokens              TokenUsage
	SourceEventSequence int64
	ObservedAt          time.Time
}

func (observation ExternalAgentUsageObservation) Normalize() ExternalAgentUsageObservation {
	observation.ObservationID = strings.TrimSpace(observation.ObservationID)
	observation.UserID = strings.TrimSpace(observation.UserID)
	observation.RuntimeID = strings.TrimSpace(observation.RuntimeID)
	observation.WorkspaceID = strings.TrimSpace(observation.WorkspaceID)
	observation.SessionID = strings.TrimSpace(observation.SessionID)
	observation.RunID = strings.TrimSpace(observation.RunID)
	observation.MessageID = strings.TrimSpace(observation.MessageID)
	observation.AgentProvider = strings.TrimSpace(observation.AgentProvider)
	observation.ProviderModel = strings.TrimSpace(observation.ProviderModel)
	observation.ObservedAt = observation.ObservedAt.UTC()
	return observation
}

func (observation ExternalAgentUsageObservation) hasValidObservedAt(now time.Time) bool {
	return !observation.ObservedAt.IsZero() && !observation.ObservedAt.After(now.UTC().Add(5*time.Minute))
}

func (observation ExternalAgentUsageObservation) Validate(now time.Time) error {
	for _, value := range []string{
		observation.ObservationID, observation.UserID, observation.RuntimeID, observation.WorkspaceID,
		observation.SessionID, observation.RunID, observation.AgentProvider,
		observation.ProviderModel,
	} {
		if !ValidIdentity(value) {
			return ErrInvalid
		}
	}
	if observation.MessageID != "" && !ValidIdentity(observation.MessageID) {
		return ErrInvalid
	}
	total, err := observation.Tokens.Total()
	if err != nil || total == 0 || observation.SourceEventSequence < 1 || !observation.hasValidObservedAt(now) {
		return ErrInvalid
	}
	return nil
}

type ExternalAgentUsageRecord struct {
	ExternalAgentUsageObservation
	TenantID              string
	ObserverApplicationID string
	AuthorizationRevision string
	UsageSource           string
	UsageTrusted          bool
	ObservationDigest     string
	RecordedAt            time.Time
}

func (record ExternalAgentUsageRecord) hasValidObservation() bool {
	return !record.RecordedAt.IsZero() && record.ExternalAgentUsageObservation.Validate(record.RecordedAt) == nil
}

func (record ExternalAgentUsageRecord) hasValidObserver() bool {
	return ValidIdentity(record.TenantID) && record.ObserverApplicationID == ControlApplication && ValidIdentity(record.AuthorizationRevision)
}

func (record ExternalAgentUsageRecord) hasUntrustedExternalSource() bool {
	return record.UsageSource == "external_agent_reported" && !record.UsageTrusted
}

func (record ExternalAgentUsageRecord) hasValidDigest() bool {
	return len(record.ObservationDigest) == 64 && record.ObservationDigest == record.ExpectedDigest()
}

func (record ExternalAgentUsageRecord) Validate() error {
	if !record.hasValidObservation() || !record.hasValidObserver() ||
		!record.hasUntrustedExternalSource() || !record.hasValidDigest() {
		return ErrInvalid
	}
	return nil
}

func (record ExternalAgentUsageRecord) ExpectedDigest() string {
	return Fingerprint(
		record.TenantID, record.ObserverApplicationID,
		record.ObservationID, record.UserID, record.RuntimeID, record.WorkspaceID, record.SessionID,
		record.RunID, record.MessageID, record.AgentProvider, record.ProviderModel,
		strconv.FormatInt(record.Tokens.Input, 10), strconv.FormatInt(record.Tokens.Output, 10),
		strconv.FormatInt(record.Tokens.CacheRead, 10), strconv.FormatInt(record.Tokens.CacheWrite, 10),
		strconv.FormatInt(record.SourceEventSequence, 10), record.ObservedAt.UTC().Format(time.RFC3339Nano),
		record.UsageSource, strconv.FormatBool(record.UsageTrusted),
	)
}

func (tokens TokenUsage) hasNonNegativePrimaryTokens() bool {
	return tokens.Input >= 0 && tokens.Output >= 0
}

func (tokens TokenUsage) hasNonNegativeCacheTokens() bool {
	return tokens.CacheRead >= 0 && tokens.CacheWrite >= 0
}

func (tokens TokenUsage) Validate() error {
	if !tokens.hasNonNegativePrimaryTokens() || !tokens.hasNonNegativeCacheTokens() {
		return ErrInvalid
	}
	return nil
}

func (tokens TokenUsage) IsValid() bool {
	return tokens.Validate() == nil
}

func (tokens TokenUsage) Total() (int64, error) {
	var total int64
	for _, value := range []int64{tokens.Input, tokens.Output, tokens.CacheRead, tokens.CacheWrite} {
		if value > math.MaxInt64-total {
			return 0, ErrInvalid
		}
		total += value
	}
	return total, nil
}

type Charge struct {
	InputCreditUnits      int64
	OutputCreditUnits     int64
	CacheReadCreditUnits  int64
	CacheWriteCreditUnits int64
	ChargedCreditUnits    int64
	ProviderCostMicros    int64
}

func (pricing PricingSnapshot) Price(tokens TokenUsage) (Charge, error) {
	if pricing.Validate() != nil || tokens.Validate() != nil {
		return Charge{}, ErrInvalid
	}
	inputCredits, err := priceOne(tokens.Input, pricing.InputCreditUnitsPerMillion)
	if err != nil {
		return Charge{}, err
	}
	outputCredits, err := priceOne(tokens.Output, pricing.OutputCreditUnitsPerMillion)
	if err != nil {
		return Charge{}, err
	}
	cacheReadCredits, err := priceOne(tokens.CacheRead, pricing.CacheReadCreditUnitsPerMillion)
	if err != nil {
		return Charge{}, err
	}
	cacheWriteCredits, err := priceOne(tokens.CacheWrite, pricing.CacheWriteCreditUnitsPerMillion)
	if err != nil {
		return Charge{}, err
	}
	providerCost, err := priceMany(
		tokens.Input, pricing.InputProviderMicrosPerMillion,
		tokens.Output, pricing.OutputProviderMicrosPerMillion,
		tokens.CacheRead, pricing.CacheReadProviderMicrosPerMillion,
		tokens.CacheWrite, pricing.CacheWriteProviderMicrosPerMillion,
	)
	if err != nil {
		return Charge{}, err
	}
	total, err := addExact(inputCredits, outputCredits, cacheReadCredits, cacheWriteCredits)
	if err != nil {
		return Charge{}, err
	}
	return Charge{
		InputCreditUnits: inputCredits, OutputCreditUnits: outputCredits,
		CacheReadCreditUnits: cacheReadCredits, CacheWriteCreditUnits: cacheWriteCredits,
		ChargedCreditUnits: total, ProviderCostMicros: providerCost,
	}, nil
}

type AdmissionRequest struct {
	RequestID          string
	UserID             string
	OrgIDs             []string
	RoleIDs            []string
	RuntimeID          string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	Protocol           string
	Provider           string
	ProviderModel      string
	MaxOutputTokens    int64
	Pricing            PricingSnapshot
}

func (request AdmissionRequest) Normalize() AdmissionRequest {
	request.RequestID = strings.TrimSpace(request.RequestID)
	request.UserID = strings.TrimSpace(request.UserID)
	request.RuntimeID = strings.TrimSpace(request.RuntimeID)
	request.RouteKey = strings.TrimSpace(request.RouteKey)
	request.RouteRevision = strings.TrimSpace(request.RouteRevision)
	request.ConnectionKey = strings.TrimSpace(request.ConnectionKey)
	request.ConnectionRevision = strings.TrimSpace(request.ConnectionRevision)
	request.Protocol = strings.TrimSpace(request.Protocol)
	request.Provider = strings.TrimSpace(request.Provider)
	request.ProviderModel = strings.TrimSpace(request.ProviderModel)
	request.Pricing = request.Pricing.Normalize()
	return request
}

func (request AdmissionRequest) hasSupportedProtocol() bool {
	return ValidProtocol(request.Protocol)
}

// Gateway places the direct organization before its inherited scope.
func (request AdmissionRequest) PrimaryOrganization() string {
	if len(request.OrgIDs) == 0 {
		return ""
	}
	return request.OrgIDs[0]
}
func (request AdmissionRequest) Validate() error {
	for _, org := range request.OrgIDs {
		if !ValidIdentity(org) || len(org) > 200 {
			return ErrInvalid
		}
	}
	for _, value := range []string{request.RequestID, request.UserID, request.RuntimeID, request.RouteKey, request.RouteRevision, request.ConnectionKey, request.ConnectionRevision, request.Provider, request.ProviderModel} {
		if !ValidIdentity(value) {
			return ErrInvalid
		}
	}
	if !request.hasSupportedProtocol() || request.MaxOutputTokens < 1 || !request.Pricing.IsValid() {
		return ErrInvalid
	}
	return nil
}

func (request AdmissionRequest) IsValid() bool {
	return request.Validate() == nil
}

type AdmissionAccountBinding struct {
	AccountID      string
	PolicyID       string
	PolicyRevision int64
	ScopeType      ScopeType
	SubjectID      string
	PeriodStart    time.Time
	PeriodEnd      time.Time
}

func (binding AdmissionAccountBinding) hasValidIdentity() bool {
	return ValidIdentity(binding.AccountID) && ValidIdentity(binding.PolicyID) && binding.PolicyRevision >= 1
}

func (binding AdmissionAccountBinding) hasValidScope() bool {
	return binding.ScopeType.IsValid() && ValidIdentity(binding.SubjectID)
}

func (binding AdmissionAccountBinding) hasValidPeriod() bool {
	return !binding.PeriodStart.IsZero() && binding.PeriodEnd.After(binding.PeriodStart)
}

func (binding AdmissionAccountBinding) Validate() error {
	if !binding.hasValidIdentity() || !binding.hasValidScope() || !binding.hasValidPeriod() {
		return ErrInvalid
	}
	return nil
}

type AdmissionSnapshot struct {
	RequestID       string
	Allowed         bool
	Reason          string
	AccountBindings []AdmissionAccountBinding
	AdmissionDigest string
	CreatedAt       time.Time
}

func (snapshot AdmissionSnapshot) Validate() error {
	if !ValidIdentity(snapshot.RequestID) || len(snapshot.AdmissionDigest) != 64 || snapshot.CreatedAt.IsZero() {
		return ErrInvalid
	}
	switch {
	case snapshot.Allowed && snapshot.Reason != "allowed":
		return ErrInvalid
	case !snapshot.Allowed && snapshot.Reason != "not_configured" && snapshot.Reason != "credit_limit_exceeded":
		return ErrInvalid
	case snapshot.Reason == "not_configured" && len(snapshot.AccountBindings) != 0:
		return ErrInvalid
	case snapshot.Reason != "not_configured" && len(snapshot.AccountBindings) == 0:
		return ErrInvalid
	}
	previous := ""
	for _, binding := range snapshot.AccountBindings {
		if binding.Validate() != nil || previous != "" && binding.AccountID <= previous {
			return ErrInvalid
		}
		previous = binding.AccountID
	}
	return nil
}

func (snapshot AdmissionSnapshot) IsValid() bool {
	return snapshot.Validate() == nil
}

type AdmissionRecord struct {
	TenantID              string
	ApplicationID         string
	AuthorizationRevision string
	Request               AdmissionRequest
	Snapshot              AdmissionSnapshot
}

func (record AdmissionRecord) hasValidCaller() bool {
	return ValidIdentity(record.TenantID) && record.ApplicationID == GatewayApplication && ValidIdentity(record.AuthorizationRevision)
}

func (record AdmissionRecord) matchesRequestSnapshot() bool {
	return record.Request.IsValid() && record.Snapshot.IsValid() && record.Snapshot.RequestID == record.Request.RequestID
}

func (record AdmissionRecord) Validate() error {
	if !record.hasValidCaller() || !record.matchesRequestSnapshot() {
		return ErrInvalid
	}
	return nil
}

type InvocationEvidence struct {
	RequestID          string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	PricingRevision    string
	Protocol           string
	Provider           string
	ProviderModel      string
	Outcome            string
	ReachedProvider    bool
	UsageSource        string
	UsageTrusted       bool
	Tokens             TokenUsage
	HTTPStatus         int
	ErrorClass         string
	ProviderReference  string
	FirstTokenMillis   int64
	DurationMillis     int64
	OccurredAt         time.Time
}

func (evidence InvocationEvidence) Normalize() InvocationEvidence {
	evidence.RequestID = strings.TrimSpace(evidence.RequestID)
	evidence.RouteKey = strings.TrimSpace(evidence.RouteKey)
	evidence.RouteRevision = strings.TrimSpace(evidence.RouteRevision)
	evidence.ConnectionKey = strings.TrimSpace(evidence.ConnectionKey)
	evidence.ConnectionRevision = strings.TrimSpace(evidence.ConnectionRevision)
	evidence.PricingRevision = strings.TrimSpace(evidence.PricingRevision)
	evidence.Protocol = strings.TrimSpace(evidence.Protocol)
	evidence.Provider = strings.TrimSpace(evidence.Provider)
	evidence.ProviderModel = strings.TrimSpace(evidence.ProviderModel)
	evidence.Outcome = strings.TrimSpace(evidence.Outcome)
	evidence.UsageSource = strings.TrimSpace(evidence.UsageSource)
	evidence.ErrorClass = strings.TrimSpace(evidence.ErrorClass)
	evidence.ProviderReference = strings.TrimSpace(evidence.ProviderReference)
	evidence.OccurredAt = evidence.OccurredAt.UTC()
	return evidence
}

func (evidence InvocationEvidence) hasSupportedProtocol() bool {
	return ValidProtocol(evidence.Protocol)
}

func (evidence InvocationEvidence) hasValidHTTPStatus() bool {
	return evidence.HTTPStatus >= 0 && evidence.HTTPStatus <= 599
}

func (evidence InvocationEvidence) hasValidOccurredAt(now time.Time) bool {
	return !evidence.OccurredAt.IsZero() && !evidence.OccurredAt.After(now.UTC().Add(5*time.Minute))
}

func (evidence InvocationEvidence) hasValidTiming(now time.Time) bool {
	return evidence.FirstTokenMillis >= 0 && evidence.DurationMillis >= 0 && evidence.hasValidOccurredAt(now)
}

func (evidence InvocationEvidence) hasValidOptionalMetadata() bool {
	return safeOptional(evidence.ErrorClass, 128) && safeOptional(evidence.ProviderReference, 256)
}

func (evidence InvocationEvidence) hasEmptyUnreachedUsage() bool {
	total, _ := evidence.Tokens.Total()
	return !evidence.UsageTrusted && evidence.UsageSource == "not_reached" && total == 0
}

func (evidence InvocationEvidence) Validate(now time.Time) error {
	for _, value := range []string{evidence.RequestID, evidence.RouteKey, evidence.RouteRevision, evidence.ConnectionKey, evidence.ConnectionRevision, evidence.PricingRevision, evidence.Provider, evidence.ProviderModel, evidence.Outcome} {
		if !ValidIdentity(value) {
			return ErrInvalid
		}
	}
	if !evidence.hasSupportedProtocol() || !evidence.Tokens.IsValid() || !evidence.hasValidHTTPStatus() ||
		!evidence.hasValidTiming(now) || !evidence.hasValidOptionalMetadata() {
		return ErrInvalid
	}
	if !evidence.ReachedProvider {
		if !evidence.hasEmptyUnreachedUsage() || evidence.ProviderReference != "" {
			return ErrInvalid
		}
		return nil
	}
	if evidence.UsageTrusted {
		if evidence.UsageSource != "provider_response" && evidence.UsageSource != "provider_headers" {
			return ErrInvalid
		}
		return nil
	}
	if evidence.UsageSource != "unavailable" && evidence.UsageSource != "estimated" {
		return ErrInvalid
	}
	return nil
}

func (evidence InvocationEvidence) matchesRoute(request AdmissionRequest) bool {
	return evidence.RequestID == request.RequestID && evidence.RouteKey == request.RouteKey && evidence.RouteRevision == request.RouteRevision
}

func (evidence InvocationEvidence) matchesConnection(request AdmissionRequest) bool {
	return evidence.ConnectionKey == request.ConnectionKey && evidence.ConnectionRevision == request.ConnectionRevision && evidence.PricingRevision == request.Pricing.PricingRevision
}

func (evidence InvocationEvidence) matchesProviderModel(request AdmissionRequest) bool {
	return evidence.Protocol == request.Protocol && evidence.Provider == request.Provider && evidence.ProviderModel == request.ProviderModel
}

func (evidence InvocationEvidence) Bind(record AdmissionRecord) (InvocationEvidence, error) {
	request := record.Request
	if !evidence.matchesRoute(request) || !evidence.matchesConnection(request) || !evidence.matchesProviderModel(request) {
		return InvocationEvidence{}, ErrConflict
	}
	if evidence.ReachedProvider && !evidence.UsageTrusted {
		evidence.Tokens = TokenUsage{Output: request.MaxOutputTokens}
		evidence.UsageSource = "request_limit"
	}
	return evidence, nil
}

type Invocation struct {
	OrganizationID                  string
	InvocationID                    string
	EvidenceDigest                  string
	TenantID                        string
	UserID                          string
	RuntimeID                       string
	RequestID                       string
	RouteKey                        string
	RouteRevision                   string
	ConnectionKey                   string
	ConnectionRevision              string
	Pricing                         PricingSnapshot
	Protocol                        string
	Provider                        string
	ProviderModel                   string
	Outcome                         string
	ReachedProvider                 bool
	UsageSource                     string
	UsageTrusted                    bool
	Tokens                          TokenUsage
	Charge                          Charge
	HTTPStatus                      int
	ErrorClass                      string
	ProviderReference               string
	FirstTokenMillis                int64
	DurationMillis                  int64
	OccurredAt                      time.Time
	RecordedAt                      time.Time
	SettlementApplicationID         string
	SettlementAuthorizationRevision string
}

type LedgerEntry struct {
	EntryID             string
	TenantID            string
	AccountID           string
	ReferenceID         string
	EntryType           string
	CreditDeltaUnits    int64
	ConsumedAfterUnits  int64
	RemainingAfterUnits int64
	CreatedAt           time.Time
}

type CreditAdjustment struct {
	AdjustmentID          string
	CommandDigest         string
	AdjustmentDigest      string
	TenantID              string
	AccountID             string
	PolicyID              string
	PolicyRevision        int64
	ScopeType             ScopeType
	SubjectID             string
	PeriodStart           time.Time
	PeriodEnd             time.Time
	CreditDeltaUnits      int64
	AdjustedCreditUnits   int64
	ConsumedCreditUnits   int64
	RemainingCreditUnits  int64
	Reason                string
	ActorID               string
	AuthorizationRevision string
	CreatedAt             time.Time
}

func (adjustment CreditAdjustment) hasValidIdentity() bool {
	return ValidIdentity(adjustment.AdjustmentID) && ValidIdentity(adjustment.TenantID) && ValidIdentity(adjustment.AccountID)
}

func (adjustment CreditAdjustment) hasValidDigests() bool {
	return len(adjustment.CommandDigest) == 64 && len(adjustment.AdjustmentDigest) == 64 && adjustment.AdjustmentDigest == adjustment.ExpectedDigest()
}

func (adjustment CreditAdjustment) hasValidPolicyReference() bool {
	return ValidIdentity(adjustment.PolicyID) && adjustment.PolicyRevision >= 1
}

func (adjustment CreditAdjustment) hasValidScope() bool {
	return adjustment.ScopeType.IsValid() && ValidIdentity(adjustment.SubjectID)
}

func (adjustment CreditAdjustment) hasValidPeriod() bool {
	return !adjustment.PeriodStart.IsZero() && adjustment.PeriodEnd.After(adjustment.PeriodStart)
}

func (adjustment CreditAdjustment) hasValidChangeDetails() bool {
	return adjustment.CreditDeltaUnits != 0 && ValidReason(adjustment.Reason)
}

func (adjustment CreditAdjustment) hasValidAuditContext() bool {
	return ValidIdentity(adjustment.ActorID) && ValidIdentity(adjustment.AuthorizationRevision) && !adjustment.CreatedAt.IsZero()
}

func (adjustment CreditAdjustment) Validate() error {
	if !adjustment.hasValidIdentity() || !adjustment.hasValidDigests() ||
		!adjustment.hasValidPolicyReference() || !adjustment.hasValidScope() ||
		!adjustment.hasValidPeriod() || !adjustment.hasValidChangeDetails() ||
		!adjustment.hasValidAuditContext() {
		return ErrInvalid
	}
	return nil
}

func (adjustment CreditAdjustment) ExpectedDigest() string {
	return Fingerprint(
		adjustment.AdjustmentID, adjustment.CommandDigest, adjustment.TenantID, adjustment.AccountID,
		adjustment.PolicyID, strconv.FormatInt(adjustment.PolicyRevision, 10), string(adjustment.ScopeType),
		adjustment.SubjectID, adjustment.PeriodStart.UTC().Format(time.RFC3339Nano),
		adjustment.PeriodEnd.UTC().Format(time.RFC3339Nano), strconv.FormatInt(adjustment.CreditDeltaUnits, 10),
		strconv.FormatInt(adjustment.AdjustedCreditUnits, 10), strconv.FormatInt(adjustment.ConsumedCreditUnits, 10),
		strconv.FormatInt(adjustment.RemainingCreditUnits, 10), adjustment.Reason, adjustment.ActorID,
		adjustment.AuthorizationRevision, adjustment.CreatedAt.UTC().Format(time.RFC3339Nano),
	)
}

type Settlement struct {
	Invocation Invocation
	Entries    []LedgerEntry
}

func SortedPolicies(policies []Policy) []Policy {
	result := append([]Policy(nil), policies...)
	sort.Slice(result, func(left, right int) bool { return result[left].PolicyID < result[right].PolicyID })
	return result
}

type identityRune rune

func (character identityRune) isLowerASCII() bool {
	return character >= 'a' && character <= 'z'
}

func (character identityRune) isUpperASCII() bool {
	return character >= 'A' && character <= 'Z'
}

func (character identityRune) isDigitASCII() bool {
	return character >= '0' && character <= '9'
}

func (character identityRune) isAllowedPunctuation() bool {
	return strings.ContainsRune("_-.:/", rune(character))
}

func (character identityRune) isAllowed() bool {
	return character.isLowerASCII() || character.isUpperASCII() ||
		character.isDigitASCII() || character.isAllowedPunctuation()
}

func ValidIdentity(value string) bool {
	if value == "" || len(value) > 256 {
		return false
	}
	for _, character := range value {
		if identityRune(character).isAllowed() {
			continue
		}
		return false
	}
	return true
}

func ValidProtocol(value string) bool {
	return value == "openai_responses" || value == "openai_chat" || value == "anthropic_messages" || value == "google_generate_content"
}

type adjustmentReason string

func (value adjustmentReason) hasValidLength() bool {
	return value != "" && len(value) <= 256
}

func (value adjustmentReason) isTrimmedSafeText() bool {
	text := string(value)
	return strings.TrimSpace(text) == text && !strings.ContainsAny(text, "<>") && safeOptional(text, 256)
}

func (value adjustmentReason) isValid() bool {
	return value.hasValidLength() && value.isTrimmedSafeText()
}

func ValidReason(value string) bool {
	return adjustmentReason(value).isValid()
}

func Fingerprint(parts ...string) string {
	digest := sha256.Sum256([]byte(strings.Join(parts, "\x00")))
	return hex.EncodeToString(digest[:])
}

type tokenChargeRate struct {
	tokens int64
	rate   int64
}

func (input tokenChargeRate) hasNonNegativeInputs() bool {
	return input.tokens >= 0 && input.rate >= 0
}

func (input tokenChargeRate) overflowsProduct() bool {
	return input.tokens != 0 && input.rate > math.MaxInt64/input.tokens
}

func priceOne(tokens, rate int64) (int64, error) {
	input := tokenChargeRate{tokens: tokens, rate: rate}
	if !input.hasNonNegativeInputs() || input.overflowsProduct() {
		return 0, ErrInvalid
	}
	product := tokens * rate
	value := product / 1_000_000
	if product%1_000_000 != 0 {
		value++
	}
	return value, nil
}

func priceMany(valuesAndRates ...int64) (int64, error) {
	values := make([]int64, 0, len(valuesAndRates)/2)
	for index := 0; index < len(valuesAndRates); index += 2 {
		value, err := priceOne(valuesAndRates[index], valuesAndRates[index+1])
		if err != nil {
			return 0, err
		}
		values = append(values, value)
	}
	return addExact(values...)
}

func addExact(values ...int64) (int64, error) {
	var total int64
	for _, value := range values {
		if value < 0 || value > math.MaxInt64-total {
			return 0, ErrInvalid
		}
		total += value
	}
	return total, nil
}

func safeOptional(value string, maximum int) bool {
	if len(value) > maximum {
		return false
	}
	for _, character := range value {
		if character < 0x20 || character == 0x7f {
			return false
		}
	}
	return true
}

// Thresholds are stored in canonical order so policy replay compares the same values.
func ValidThresholds(value string) bool {
	if value == "" {
		return true
	}
	parts := strings.Split(value, ",")
	if len(parts) > 8 {
		return false
	}
	prior := 0
	for _, part := range parts {
		n, err := strconv.Atoi(part)
		if err != nil || n <= prior || n > 100 || strconv.Itoa(n) != part {
			return false
		}
		prior = n
	}
	return true
}

func (account Account) ReachedThresholds(value string) ([]int64, error) {
	limit, err := account.AvailableCreditUnits()
	if err != nil || !ValidThresholds(value) {
		return nil, ErrInvalid
	}
	if value == "" || limit == 0 {
		return nil, nil
	}
	var reached []int64
	for _, part := range strings.Split(value, ",") {
		pct, _ := strconv.ParseInt(part, 10, 64)
		// ceil(limit*pct/100) without overflowing an int64.
		if account.ConsumedCreditUnits < limit/100*pct+(limit%100*pct+99)/100 {
			break
		}
		reached = append(reached, pct)
	}
	return reached, nil
}

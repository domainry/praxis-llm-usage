package usageledger

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"math"
	"sort"
	"strconv"
	"strings"
	"time"
)

var (
	ErrInvalid       = errors.New("usage request is invalid")
	ErrForbidden     = errors.New("usage request is forbidden")
	ErrConflict      = errors.New("usage request conflicts with existing state")
	ErrNotFound      = errors.New("usage record was not found")
	ErrNotConfigured = errors.New("usage policy is not configured")
)

const (
	UsageAudience          = "praxis-llm-usage"
	CapabilityAdmit        = "usage.admit"
	CapabilitySettle       = "usage.settle"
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
	if !ValidIdentity(principal.TenantID) || principal.ApplicationID != "praxis-llm-gateway" ||
		!ValidIdentity(principal.AuthorizationRevision) || !principal.Allows(capability) {
		return ErrForbidden
	}
	return nil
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

type ScopeType string

const (
	ScopeTenant ScopeType = "tenant"
	ScopeUser   ScopeType = "user"
)

type Policy struct {
	PolicyID        string
	TenantID        string
	ScopeType       ScopeType
	SubjectID       string
	Period          string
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
	BaseCreditUnits       int64
	Status                string
	PreviousRevision      int64
	PolicyRevision        int64
	ActorID               string
	AuthorizationRevision string
	OccurredAt            time.Time
}

func (change PolicyChange) Validate() error {
	policy := change.Policy()
	if !ValidIdentity(change.ChangeID) || len(change.CommandDigest) != 64 || len(change.ChangeDigest) != 64 ||
		!ValidIdentity(change.ActorID) || !ValidIdentity(change.AuthorizationRevision) || change.OccurredAt.IsZero() ||
		policy.Validate() != nil {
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
		SubjectID: change.SubjectID, Period: change.Period, BaseCreditUnits: change.BaseCreditUnits,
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
		change.Status, strconv.FormatInt(change.PreviousRevision, 10), strconv.FormatInt(change.PolicyRevision, 10),
		change.ActorID, change.AuthorizationRevision, change.OccurredAt.UTC().Format(time.RFC3339Nano),
	)
}

func (policy Policy) Validate() error {
	if !ValidIdentity(policy.PolicyID) || !ValidIdentity(policy.TenantID) || policy.BaseCreditUnits < 1 || policy.Revision < 1 || policy.Status != "active" && policy.Status != "disabled" || policy.Period != "daily" && policy.Period != "monthly" {
		return ErrInvalid
	}
	switch policy.ScopeType {
	case ScopeTenant:
		if policy.SubjectID != "" {
			return ErrInvalid
		}
	case ScopeUser:
		if !ValidIdentity(policy.SubjectID) {
			return ErrInvalid
		}
	default:
		return ErrInvalid
	}
	return nil
}

func (policy Policy) Applies(userID string) bool {
	return policy.Status == "active" && (policy.ScopeType == ScopeTenant || policy.ScopeType == ScopeUser && policy.SubjectID == userID)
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
	if policy.Validate() != nil || !policy.Applies(userID) {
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

func (account Account) Validate() error {
	if !ValidIdentity(account.AccountID) || !ValidIdentity(account.TenantID) || !ValidIdentity(account.PolicyID) ||
		(account.ScopeType != ScopeTenant && account.ScopeType != ScopeUser) || !ValidIdentity(account.SubjectID) ||
		account.PeriodStart.IsZero() || !account.PeriodEnd.After(account.PeriodStart) || account.BaseCreditUnits < 1 ||
		account.ConsumedCreditUnits < 0 || account.Revision < 1 {
		return ErrInvalid
	}
	if _, err := account.AvailableCreditUnits(); err != nil {
		return err
	}
	return nil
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

func (account Account) AdjustCreditUnits(delta int64) (Account, error) {
	if account.Validate() != nil || delta == 0 || delta > 0 && account.AdjustedCreditUnits > math.MaxInt64-delta ||
		delta < 0 && account.AdjustedCreditUnits < math.MinInt64-delta || account.Revision == math.MaxInt64 {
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

type TokenUsage struct {
	Input      int64
	Output     int64
	CacheRead  int64
	CacheWrite int64
}

func (tokens TokenUsage) Validate() error {
	if tokens.Input < 0 || tokens.Output < 0 || tokens.CacheRead < 0 || tokens.CacheWrite < 0 {
		return ErrInvalid
	}
	return nil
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

func (request AdmissionRequest) Validate() error {
	for _, value := range []string{request.RequestID, request.UserID, request.RuntimeID, request.RouteKey, request.RouteRevision, request.ConnectionKey, request.ConnectionRevision, request.Provider, request.ProviderModel} {
		if !ValidIdentity(value) {
			return ErrInvalid
		}
	}
	if !ValidProtocol(request.Protocol) || request.MaxOutputTokens < 1 || request.Pricing.Validate() != nil {
		return ErrInvalid
	}
	return nil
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

func (binding AdmissionAccountBinding) Validate() error {
	if !ValidIdentity(binding.AccountID) || !ValidIdentity(binding.PolicyID) || binding.PolicyRevision < 1 ||
		(binding.ScopeType != ScopeTenant && binding.ScopeType != ScopeUser) || !ValidIdentity(binding.SubjectID) ||
		binding.PeriodStart.IsZero() || !binding.PeriodEnd.After(binding.PeriodStart) {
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

type AdmissionRecord struct {
	TenantID              string
	ApplicationID         string
	AuthorizationRevision string
	Request               AdmissionRequest
	Snapshot              AdmissionSnapshot
}

func (record AdmissionRecord) Validate() error {
	if !ValidIdentity(record.TenantID) || record.ApplicationID != "praxis-llm-gateway" ||
		!ValidIdentity(record.AuthorizationRevision) || record.Request.Validate() != nil ||
		record.Snapshot.Validate() != nil || record.Snapshot.RequestID != record.Request.RequestID {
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

func (evidence InvocationEvidence) Validate(now time.Time) error {
	for _, value := range []string{evidence.RequestID, evidence.RouteKey, evidence.RouteRevision, evidence.ConnectionKey, evidence.ConnectionRevision, evidence.PricingRevision, evidence.Provider, evidence.ProviderModel, evidence.Outcome} {
		if !ValidIdentity(value) {
			return ErrInvalid
		}
	}
	if !ValidProtocol(evidence.Protocol) || evidence.Tokens.Validate() != nil || evidence.HTTPStatus < 0 || evidence.HTTPStatus > 599 ||
		evidence.FirstTokenMillis < 0 || evidence.DurationMillis < 0 || evidence.OccurredAt.IsZero() || evidence.OccurredAt.After(now.UTC().Add(5*time.Minute)) ||
		!safeOptional(evidence.ErrorClass, 128) || !safeOptional(evidence.ProviderReference, 256) {
		return ErrInvalid
	}
	if !evidence.ReachedProvider {
		total, _ := evidence.Tokens.Total()
		if evidence.UsageTrusted || evidence.UsageSource != "not_reached" || total != 0 || evidence.ProviderReference != "" {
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

func (evidence InvocationEvidence) Bind(record AdmissionRecord) (InvocationEvidence, error) {
	request := record.Request
	if evidence.RequestID != request.RequestID || evidence.RouteKey != request.RouteKey || evidence.RouteRevision != request.RouteRevision ||
		evidence.ConnectionKey != request.ConnectionKey || evidence.ConnectionRevision != request.ConnectionRevision ||
		evidence.PricingRevision != request.Pricing.PricingRevision || evidence.Protocol != request.Protocol ||
		evidence.Provider != request.Provider || evidence.ProviderModel != request.ProviderModel {
		return InvocationEvidence{}, ErrConflict
	}
	if evidence.ReachedProvider && !evidence.UsageTrusted {
		evidence.Tokens = TokenUsage{Output: request.MaxOutputTokens}
		evidence.UsageSource = "request_limit"
	}
	return evidence, nil
}

type Invocation struct {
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

func (adjustment CreditAdjustment) Validate() error {
	if !ValidIdentity(adjustment.AdjustmentID) || len(adjustment.CommandDigest) != 64 || len(adjustment.AdjustmentDigest) != 64 ||
		!ValidIdentity(adjustment.TenantID) || !ValidIdentity(adjustment.AccountID) ||
		!ValidIdentity(adjustment.PolicyID) || adjustment.PolicyRevision < 1 ||
		(adjustment.ScopeType != ScopeTenant && adjustment.ScopeType != ScopeUser) ||
		!ValidIdentity(adjustment.SubjectID) || adjustment.PeriodStart.IsZero() ||
		!adjustment.PeriodEnd.After(adjustment.PeriodStart) || adjustment.CreditDeltaUnits == 0 ||
		!ValidReason(adjustment.Reason) || !ValidIdentity(adjustment.ActorID) ||
		!ValidIdentity(adjustment.AuthorizationRevision) || adjustment.CreatedAt.IsZero() {
		return ErrInvalid
	}
	if adjustment.AdjustmentDigest != adjustment.ExpectedDigest() {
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

func ValidIdentity(value string) bool {
	if value == "" || len(value) > 256 {
		return false
	}
	for _, character := range value {
		if character >= 'a' && character <= 'z' || character >= 'A' && character <= 'Z' || character >= '0' && character <= '9' || strings.ContainsRune("_-.:/", character) {
			continue
		}
		return false
	}
	return true
}

func ValidProtocol(value string) bool {
	return value == "openai_responses" || value == "openai_chat" || value == "anthropic_messages"
}

func ValidReason(value string) bool {
	return value != "" && len(value) <= 256 && strings.TrimSpace(value) == value &&
		!strings.ContainsAny(value, "<>") && safeOptional(value, 256)
}

func Fingerprint(parts ...string) string {
	digest := sha256.Sum256([]byte(strings.Join(parts, "\x00")))
	return hex.EncodeToString(digest[:])
}

func priceOne(tokens, rate int64) (int64, error) {
	if tokens < 0 || rate < 0 || tokens != 0 && rate > math.MaxInt64/tokens {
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

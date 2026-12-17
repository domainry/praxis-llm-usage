package usageledger

import (
	"errors"
	"slices"
	"strings"
	"sync"
	"time"
)

// QuotaMemberContext carries verified organization & role memberships for Q01/Q02 quota resolution.
type QuotaMemberContext struct {
	TenantID       string   `json:"tenant_id"`
	UserID         string   `json:"user_id"`
	DisplayName    string   `json:"display_name,omitempty"`
	OrgIDs         []string `json:"org_ids,omitempty"`
	AncestorOrgIDs []string `json:"ancestor_org_ids,omitempty"`
	Roles          []string `json:"roles,omitempty"`
}

// EffectiveQuotaResolution explains Q01 personal quota precedence and shared budget ceilings.
type EffectiveQuotaResolution struct {
	UserID                  string    `json:"user_id"`
	Period                  string    `json:"period"`
	MatchedScope            ScopeType `json:"matched_scope"`
	MatchedPolicyID         string    `json:"matched_policy_id"`
	MatchedSubjectID        string    `json:"matched_subject_id"`
	BaseCreditUnits         int64     `json:"base_credit_units"`
	ConflictResolution      string    `json:"conflict_resolution,omitempty"`
	OrgSharedBudgetUnits    int64     `json:"org_shared_budget_units,omitempty"`
	TenantSharedBudgetUnits int64     `json:"tenant_shared_budget_units,omitempty"`
	NextPeriodEffective     string    `json:"next_period_effective,omitempty"`
}

// ResolveEffectiveQuota implements Q01 precedence:
//
//	user -> role (highest credit wins on sibling tie) -> organization (direct, then ancestor; highest credit on tie) -> tenant default.
//
// Simultaneously resolves tenant & organization shared budget ceilings.
func ResolveEffectiveQuota(policies []Policy, member QuotaMemberContext, period string) EffectiveQuotaResolution {
	res := EffectiveQuotaResolution{
		UserID: member.UserID,
		Period: period,
	}

	var userMatch, roleMatch, orgMatch, tenantMatch *Policy
	var roleTies, orgTies int

	for i := range policies {
		p := &policies[i]
		if p.TenantID != member.TenantID || p.Status != "active" {
			continue
		}
		if period != "" && p.Period != "" && p.Period != period {
			continue
		}
		switch p.ScopeType {
		case ScopeUser:
			if p.SubjectID == member.UserID {
				userMatch = p
			}
		case ScopeRole:
			if slices.Contains(member.Roles, p.SubjectID) {
				if roleMatch == nil || p.BaseCreditUnits > roleMatch.BaseCreditUnits || (p.BaseCreditUnits == roleMatch.BaseCreditUnits && p.PolicyID < roleMatch.PolicyID) {
					roleMatch = p
				}
				roleTies++
			}
		case ScopeOrganization:
			if slices.Contains(member.OrgIDs, p.SubjectID) || slices.Contains(member.AncestorOrgIDs, p.SubjectID) {
				if orgMatch == nil || p.BaseCreditUnits > orgMatch.BaseCreditUnits {
					orgMatch = p
				}
				orgTies++
				if res.OrgSharedBudgetUnits == 0 || p.BaseCreditUnits < res.OrgSharedBudgetUnits {
					res.OrgSharedBudgetUnits = p.BaseCreditUnits
				}
			}
		case ScopeTenant:
			tenantMatch = p
			res.TenantSharedBudgetUnits = p.BaseCreditUnits
		}
	}

	switch {
	case userMatch != nil:
		res.MatchedScope = ScopeUser
		res.MatchedPolicyID = userMatch.PolicyID
		res.MatchedSubjectID = userMatch.SubjectID
		res.BaseCreditUnits = userMatch.BaseCreditUnits
	case roleMatch != nil:
		res.MatchedScope = ScopeRole
		res.MatchedPolicyID = roleMatch.PolicyID
		res.MatchedSubjectID = roleMatch.SubjectID
		res.BaseCreditUnits = roleMatch.BaseCreditUnits
		if roleTies > 1 {
			res.ConflictResolution = "highest_sibling_role_quota"
		}
	case orgMatch != nil:
		res.MatchedScope = ScopeOrganization
		res.MatchedPolicyID = orgMatch.PolicyID
		res.MatchedSubjectID = orgMatch.SubjectID
		res.BaseCreditUnits = orgMatch.BaseCreditUnits
		if orgTies > 1 {
			res.ConflictResolution = "highest_sibling_org_quota"
		}
	case tenantMatch != nil:
		res.MatchedScope = ScopeTenant
		res.MatchedPolicyID = tenantMatch.PolicyID
		res.MatchedSubjectID = tenantMatch.SubjectID
		res.BaseCreditUnits = tenantMatch.BaseCreditUnits
	}
	return res
}

// CheckSharedAndPersonalBudget enforces Q01: tenant shared budget, org shared budget, AND personal quota must ALL be satisfied simultaneously.
func CheckSharedAndPersonalBudget(res EffectiveQuotaResolution, requestedUnits, userUsed, userAdjustments, orgUsed, tenantUsed int64) (bool, string) {
	if requestedUnits < 0 {
		return false, "invalid_requested_units"
	}
	if res.TenantSharedBudgetUnits > 0 && tenantUsed+requestedUnits > res.TenantSharedBudgetUnits {
		return false, "tenant_shared_budget_exceeded"
	}
	if res.OrgSharedBudgetUnits > 0 && orgUsed+requestedUnits > res.OrgSharedBudgetUnits {
		return false, "organization_shared_budget_exceeded"
	}
	personalLimit := res.BaseCreditUnits + userAdjustments
	if personalLimit > 0 && userUsed+requestedUnits > personalLimit {
		return false, "personal_quota_exceeded"
	}
	return true, "allowed"
}

// --- Q02: Personal & Enterprise Account Quota Report (including zero-usage members) ---

type AccountUsageTotals struct {
	UsedCredits     int64
	AdjustedCredits int64
	InvocationCount int64
}

type AccountQuotaSummary struct {
	UserID           string    `json:"user_id"`
	DisplayName      string    `json:"display_name,omitempty"`
	MatchedScope     ScopeType `json:"matched_scope"`
	MatchedPolicyID  string    `json:"matched_policy_id"`
	EffectiveCredits int64     `json:"effective_credits"`
	AdjustedCredits  int64     `json:"adjusted_credits"`
	UsedCredits      int64     `json:"used_credits"`
	RemainingCredits int64     `json:"remaining_credits"`
	InvocationCount  int64     `json:"invocation_count"`
}

func BuildAccountQuotaReport(members []QuotaMemberContext, policies []Policy, period string, usage map[string]AccountUsageTotals) []AccountQuotaSummary {
	out := make([]AccountQuotaSummary, 0, len(members))
	for _, m := range members {
		res := ResolveEffectiveQuota(policies, m, period)
		u := usage[m.UserID]
		total := res.BaseCreditUnits + u.AdjustedCredits
		rem := total - u.UsedCredits
		if rem < 0 {
			rem = 0
		}
		out = append(out, AccountQuotaSummary{
			UserID:           m.UserID,
			DisplayName:      m.DisplayName,
			MatchedScope:     res.MatchedScope,
			MatchedPolicyID:  res.MatchedPolicyID,
			EffectiveCredits: total,
			AdjustedCredits:  u.AdjustedCredits,
			UsedCredits:      u.UsedCredits,
			RemainingCredits: rem,
			InvocationCount:  u.InvocationCount,
		})
	}
	return out
}

// --- Q03: Quota Top-up Request, Approval & Idempotent Ledger Credit ---

var (
	ErrSelfApprovalForbidden = errors.New("self-approval of quota top-up is forbidden")
	ErrCrossPeriodConfirmReq = errors.New("cross-period quota top-up requires explicit reconfirmation")
	ErrAlreadyReviewed       = errors.New("quota top-up request already reviewed")
	ErrRejectReasonRequired  = errors.New("rejection requires a reason")
)

type QuotaTopupRequest struct {
	ID               string    `json:"id"`
	TenantID         string    `json:"tenant_id"`
	UserID           string    `json:"user_id"`
	Period           string    `json:"period"`
	RequestedCredits int64     `json:"requested_credits"`
	Reason           string    `json:"reason"`
	Status           string    `json:"status"` // pending | approved | rejected
	ReviewedBy       string    `json:"reviewed_by,omitempty"`
	ReviewNote       string    `json:"review_note,omitempty"`
	LedgerReceiptID  string    `json:"ledger_receipt_id,omitempty"`
	CreatedAt        time.Time `json:"created_at"`
	ReviewedAt       time.Time `json:"reviewed_at,omitempty"`
	Revision         int64     `json:"revision"`
}

// QuotaTopupCoordinator coordinates Q03 request/approval/idempotent ledger credit safely under concurrency.
type QuotaTopupCoordinator struct {
	mu       sync.Mutex
	requests map[string]*QuotaTopupRequest
	credits  map[string]int64  // userID -> total credited via approved top-ups
	receipts map[string]string // requestID -> ledgerReceiptID
}

func NewQuotaTopupCoordinator() *QuotaTopupCoordinator {
	return &QuotaTopupCoordinator{
		requests: map[string]*QuotaTopupRequest{},
		credits:  map[string]int64{},
		receipts: map[string]string{},
	}
}

func (c *QuotaTopupCoordinator) Submit(req QuotaTopupRequest) (QuotaTopupRequest, error) {
	if strings.TrimSpace(req.ID) == "" || strings.TrimSpace(req.TenantID) == "" || strings.TrimSpace(req.UserID) == "" ||
		strings.TrimSpace(req.Period) == "" || req.RequestedCredits <= 0 || strings.TrimSpace(req.Reason) == "" {
		return QuotaTopupRequest{}, ErrInvalid
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if existing, ok := c.requests[req.ID]; ok {
		return *existing, nil
	}
	req.Status = "pending"
	req.Revision = 1
	if req.CreatedAt.IsZero() {
		req.CreatedAt = time.Now().UTC()
	}
	cp := req
	c.requests[req.ID] = &cp
	return cp, nil
}

func (c *QuotaTopupCoordinator) Review(tenantID, reqID, actor, decision, note, currentPeriod string, confirmCrossPeriod bool) (QuotaTopupRequest, error) {
	if decision != "approved" && decision != "rejected" {
		return QuotaTopupRequest{}, ErrInvalid
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	req, ok := c.requests[reqID]
	if !ok || req.TenantID != tenantID {
		return QuotaTopupRequest{}, ErrInvalid
	}
	if req.Status != "pending" {
		return *req, ErrAlreadyReviewed
	}
	if req.UserID == actor {
		return QuotaTopupRequest{}, ErrSelfApprovalForbidden
	}
	if decision == "rejected" && strings.TrimSpace(note) == "" {
		return QuotaTopupRequest{}, ErrRejectReasonRequired
	}
	if decision == "approved" && currentPeriod != "" && currentPeriod != req.Period && !confirmCrossPeriod {
		return QuotaTopupRequest{}, ErrCrossPeriodConfirmReq
	}

	req.Status = decision
	req.ReviewedBy = actor
	req.ReviewNote = note
	req.ReviewedAt = time.Now().UTC()
	req.Revision++

	if decision == "approved" {
		if _, alreadyCredited := c.receipts[req.ID]; !alreadyCredited {
			receipt := "rcpt_" + req.ID
			c.receipts[req.ID] = receipt
			c.credits[req.UserID] += req.RequestedCredits
			req.LedgerReceiptID = receipt
		}
	}
	return *req, nil
}

func (c *QuotaTopupCoordinator) CreditedBalance(userID string) int64 {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.credits[userID]
}

// AdmissionPolicies applies one personal/role allocation per period and all
// matching shared ceilings. Daily and monthly budgets constrain independently.
func AdmissionPolicies(policies []Policy, member QuotaMemberContext) []Policy {
	chosen := map[string]string{}
	for _, period := range []string{"daily", "monthly"} {
		chosen[period] = ResolveEffectiveQuota(policies, member, period).MatchedPolicyID
	}
	var result []Policy
	for _, p := range SortedPolicies(policies) {
		if p.TenantID != member.TenantID || !p.AppliesToSubject(member.UserID, member.OrgIDs, member.Roles) {
			continue
		}
		if p.ScopeType == ScopeTenant || p.ScopeType == ScopeOrganization || p.PolicyID == chosen[p.Period] {
			result = append(result, p)
		}
	}
	return result
}

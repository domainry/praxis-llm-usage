package usage

import "time"

const ContractVersion = "domainry-usage-v1"

type Scope struct {
	OrganizationID string `json:"organization_id,omitempty"`
	UserID         string `json:"user_id,omitempty"`
	Role           string `json:"role,omitempty"`
	WorkspaceID    string `json:"workspace_id,omitempty"`
	ModelID        string `json:"model_id,omitempty"`
}

type RuntimeGrantRequest struct {
	TenantID   string `json:"tenant_id"`
	Scope      Scope  `json:"scope"`
	Audience   string `json:"audience"`
	TTLSeconds int64  `json:"ttl_seconds"`
}

type RuntimeGrant struct {
	GrantID   string    `json:"grant_id"`
	Audience  string    `json:"audience"`
	Token     string    `json:"token"`
	ExpiresAt time.Time `json:"expires_at"`
}

type Budget struct {
	BudgetID         string    `json:"budget_id"`
	TenantID         string    `json:"tenant_id"`
	Name             string    `json:"name"`
	Scope            Scope     `json:"scope"`
	Period           string    `json:"period"`
	LimitMicros      int64     `json:"limit_micros"`
	AlertThresholdBP int       `json:"alert_threshold_basis_points"`
	HardLimit        bool      `json:"hard_limit"`
	Status           string    `json:"status"`
	Version          int64     `json:"version"`
	CreatedAt        time.Time `json:"created_at"`
	UpdatedAt        time.Time `json:"updated_at"`
}

type BudgetWriteRequest struct {
	TenantID         string `json:"tenant_id"`
	Name             string `json:"name"`
	Scope            Scope  `json:"scope"`
	Period           string `json:"period"`
	LimitMicros      int64  `json:"limit_micros"`
	AlertThresholdBP int    `json:"alert_threshold_basis_points"`
	HardLimit        bool   `json:"hard_limit"`
	ExpectedVersion  int64  `json:"expected_version,omitempty"`
}

type BudgetStatusRequest struct {
	TenantID        string `json:"tenant_id"`
	Status          string `json:"status"`
	ExpectedVersion int64  `json:"expected_version"`
}

type ReserveRequest struct {
	TenantID            string `json:"tenant_id"`
	Scope               Scope  `json:"scope"`
	SessionID           string `json:"session_id,omitempty"`
	RunID               string `json:"run_id,omitempty"`
	EstimatedCostMicros int64  `json:"estimated_cost_micros"`
	TTLSeconds          int64  `json:"ttl_seconds"`
}

type BudgetConstraint struct {
	BudgetID        string `json:"budget_id"`
	Name            string `json:"name"`
	Period          string `json:"period"`
	UsedMicros      int64  `json:"used_micros"`
	ReservedMicros  int64  `json:"reserved_micros"`
	ProjectedMicros int64  `json:"projected_micros"`
	LimitMicros     int64  `json:"limit_micros"`
	HardLimit       bool   `json:"hard_limit"`
	Exceeded        bool   `json:"exceeded"`
	Alerted         bool   `json:"alerted"`
}

type QuotaDecision struct {
	DecisionID    string             `json:"decision_id"`
	Allowed       bool               `json:"allowed"`
	Reason        string             `json:"reason"`
	ReservationID string             `json:"reservation_id,omitempty"`
	ExpiresAt     *time.Time         `json:"expires_at,omitempty"`
	Constraints   []BudgetConstraint `json:"constraints"`
	CreatedAt     time.Time          `json:"created_at"`
}

type CommitRequest struct {
	ReservationID string    `json:"reservation_id"`
	InputTokens   int64     `json:"input_tokens"`
	OutputTokens  int64     `json:"output_tokens"`
	CostMicros    int64     `json:"cost_micros"`
	OccurredAt    time.Time `json:"occurred_at"`
}

type ReleaseRequest struct {
	ReservationID string `json:"reservation_id"`
	Reason        string `json:"reason"`
}

type UsageEvent struct {
	EventID       string    `json:"event_id"`
	TenantID      string    `json:"tenant_id"`
	Scope         Scope     `json:"scope"`
	SessionID     string    `json:"session_id,omitempty"`
	RunID         string    `json:"run_id,omitempty"`
	ReservationID string    `json:"reservation_id"`
	InputTokens   int64     `json:"input_tokens"`
	OutputTokens  int64     `json:"output_tokens"`
	CostMicros    int64     `json:"cost_micros"`
	OccurredAt    time.Time `json:"occurred_at"`
	RecordedAt    time.Time `json:"recorded_at"`
}

type Reservation struct {
	ReservationID       string    `json:"reservation_id"`
	TenantID            string    `json:"tenant_id"`
	Scope               Scope     `json:"scope"`
	SessionID           string    `json:"session_id,omitempty"`
	RunID               string    `json:"run_id,omitempty"`
	EstimatedCostMicros int64     `json:"estimated_cost_micros"`
	Status              string    `json:"status"`
	ExpiresAt           time.Time `json:"expires_at"`
	SettledEventID      string    `json:"settled_event_id,omitempty"`
	CreatedAt           time.Time `json:"created_at"`
	UpdatedAt           time.Time `json:"updated_at"`
	OwnerID             string    `json:"-"`
}

type BudgetPage struct {
	Items []Budget `json:"items"`
	Total int      `json:"total"`
}

type LedgerPage struct {
	Items []UsageEvent `json:"items"`
	Total int          `json:"total"`
}

type UsageTotals struct {
	EventCount     int64 `json:"event_count"`
	InputTokens    int64 `json:"input_tokens"`
	OutputTokens   int64 `json:"output_tokens"`
	CostMicros     int64 `json:"cost_micros"`
	ReservedMicros int64 `json:"reserved_micros"`
}

type UsageDailyPoint struct {
	Date         string `json:"date"`
	EventCount   int64  `json:"event_count"`
	InputTokens  int64  `json:"input_tokens"`
	OutputTokens int64  `json:"output_tokens"`
	CostMicros   int64  `json:"cost_micros"`
}

type UsageAllocation struct {
	Dimension    string `json:"dimension"`
	Key          string `json:"key"`
	EventCount   int64  `json:"event_count"`
	InputTokens  int64  `json:"input_tokens"`
	OutputTokens int64  `json:"output_tokens"`
	CostMicros   int64  `json:"cost_micros"`
	ShareBP      int64  `json:"share_basis_points"`
}

type BudgetPosition struct {
	BudgetID              string     `json:"budget_id"`
	Name                  string     `json:"name"`
	Scope                 Scope      `json:"scope"`
	Period                string     `json:"period"`
	PeriodStart           time.Time  `json:"period_start"`
	PeriodEnd             time.Time  `json:"period_end"`
	UsedMicros            int64      `json:"used_micros"`
	ReservedMicros        int64      `json:"reserved_micros"`
	ForecastMicros        int64      `json:"forecast_micros"`
	LimitMicros           int64      `json:"limit_micros"`
	UtilizationBP         int64      `json:"utilization_basis_points"`
	ForecastUtilizationBP int64      `json:"forecast_utilization_basis_points"`
	AlertThresholdBP      int        `json:"alert_threshold_basis_points"`
	HardLimit             bool       `json:"hard_limit"`
	Status                string     `json:"status"`
	ProjectedExhaustionAt *time.Time `json:"projected_exhaustion_at,omitempty"`
}

type UsageAnomaly struct {
	Code           string `json:"code"`
	Severity       string `json:"severity"`
	Dimension      string `json:"dimension"`
	Key            string `json:"key"`
	ObservedMicros int64  `json:"observed_micros"`
	BaselineMicros int64  `json:"baseline_micros"`
	Evidence       string `json:"evidence"`
}

type UsageAnalytics struct {
	AsOf                         time.Time         `json:"as_of"`
	PeriodStart                  time.Time         `json:"period_start"`
	PeriodEnd                    time.Time         `json:"period_end"`
	Totals                       UsageTotals       `json:"totals"`
	ForecastCostMicros           int64             `json:"forecast_cost_micros"`
	PreviousComparableCostMicros int64             `json:"previous_comparable_cost_micros"`
	ComparisonAvailable          bool              `json:"comparison_available"`
	CostChangeBP                 int64             `json:"cost_change_basis_points"`
	Daily                        []UsageDailyPoint `json:"daily"`
	Budgets                      []BudgetPosition  `json:"budgets"`
	Allocations                  []UsageAllocation `json:"allocations"`
	Anomalies                    []UsageAnomaly    `json:"anomalies"`
}

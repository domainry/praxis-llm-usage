package usageledger

import (
	"errors"
	"testing"
	"time"
)

func TestPricingSeparatesProductCreditsFromProviderCostMicros(t *testing.T) {
	pricing := PricingSnapshot{
		PricingRevision:                "pricing-a",
		Currency:                       "USD",
		InputProviderMicrosPerMillion:  2_000_000,
		OutputProviderMicrosPerMillion: 3_000_000,
		InputCreditUnitsPerMillion:     5_000_000,
		OutputCreditUnitsPerMillion:    7_000_000,
	}
	charge, err := pricing.Price(TokenUsage{Input: 2, Output: 3})
	if err != nil {
		t.Fatal(err)
	}
	if charge.ProviderCostMicros != 13 || charge.InputCreditUnits != 10 || charge.OutputCreditUnits != 21 || charge.ChargedCreditUnits != 31 {
		t.Fatalf("charge=%#v", charge)
	}
	if charge.ProviderCostMicros == charge.ChargedCreditUnits {
		t.Fatal("provider cost and product credits collapsed into one unit")
	}
}

func TestAccountAdjustmentsCanIncreaseOrReduceCurrentPeriodWithoutChangingConsumption(t *testing.T) {
	account, err := NewAccount(
		Policy{PolicyID: "policy-a", TenantID: "tenant-a", ScopeType: ScopeTenant, Period: "monthly", BaseCreditUnits: 100, Status: "active", Revision: 1},
		"user-a",
		time.Date(2026, time.December, 8, 0, 0, 0, 0, time.UTC),
	)
	if err != nil {
		t.Fatal(err)
	}
	account.ConsumedCreditUnits = 80
	increased, err := account.AdjustCreditUnits(25)
	if err != nil {
		t.Fatal(err)
	}
	if available, _ := increased.AvailableCreditUnits(); available != 125 || increased.AdjustedCreditUnits != 25 || increased.ConsumedCreditUnits != 80 || increased.Revision != 2 {
		t.Fatalf("increased=%#v available=%d", increased, available)
	}
	reduced, err := increased.AdjustCreditUnits(-125)
	if err != nil {
		t.Fatal(err)
	}
	if available, _ := reduced.AvailableCreditUnits(); available != 0 || reduced.AdjustedCreditUnits != -100 || reduced.AllowsNextInvocation() {
		t.Fatalf("reduced=%#v available=%d", reduced, available)
	}
}

func TestAccountAdjustmentRejectsZeroAndCreditLimitUnderflow(t *testing.T) {
	account, err := NewAccount(
		Policy{PolicyID: "policy-a", TenantID: "tenant-a", ScopeType: ScopeTenant, Period: "monthly", BaseCreditUnits: 100, Status: "active", Revision: 1},
		"user-a",
		time.Date(2026, time.December, 8, 0, 0, 0, 0, time.UTC),
	)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := account.AdjustCreditUnits(0); !errors.Is(err, ErrInvalid) {
		t.Fatalf("zero adjustment error=%v", err)
	}
	if _, err := account.AdjustCreditUnits(-101); !errors.Is(err, ErrInvalid) {
		t.Fatalf("underflow adjustment error=%v", err)
	}
}

func TestManagementReasonIsPlainText(t *testing.T) {
	for _, value := range []string{"<script>alert(1)</script>", "approved <img src=x>", "approved\ncapacity"} {
		if ValidReason(value) {
			t.Fatalf("unsafe reason %q was accepted", value)
		}
	}
	if !ValidReason("approved R&D capacity") {
		t.Fatal("safe plain text reason was rejected")
	}
}

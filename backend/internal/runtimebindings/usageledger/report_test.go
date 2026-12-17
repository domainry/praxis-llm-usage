package usageledger

import (
	"math"
	"strconv"
	"testing"
)

func TestReportRanksAndCurrency(t *testing.T) {
	b := buckets{}
	for i := 0; i < 12; i++ {
		if err := b.add(strconv.Itoa(i), int64(i), 3, "USD"); err != nil {
			t.Fatal(err)
		}
	}
	if err := b.add("0", 11, 7, "CNY"); err != nil {
		t.Fatal(err)
	}
	p := b.ranked()
	if len(p) != 10 || p[0].Key != "0" || p[1].Key != "11" || p[9].Key != "3" || p[0].USD != 3 || p[0].CNY != 7 {
		t.Fatal(p)
	}
	if b.add("0", math.MaxInt64, 0, "USD") == nil || b.add("0", 0, 1, "unknown") == nil {
		t.Fatal("invalid total")
	}
}

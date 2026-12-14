package usageledger

import "testing"

func TestExactInt64AcceptsPortableAggregateShapesAndRejectsLoss(t *testing.T) {
	for _, test := range []struct {
		name   string
		value  any
		expect int64
	}{
		{name: "integer", value: int64(42), expect: 42},
		{name: "decimal bytes", value: []byte("42.000000000000000000"), expect: 42},
		{name: "decimal string", value: "-7.000", expect: -7},
	} {
		t.Run(test.name, func(t *testing.T) {
			var value exactInt64
			if err := value.Scan(test.value); err != nil || int64(value) != test.expect {
				t.Fatalf("value=%d error=%v", value, err)
			}
		})
	}
	for _, invalid := range []any{nil, 1.5, "1.1", "9223372036854775808", []byte("1e3")} {
		var value exactInt64
		if err := value.Scan(invalid); err == nil {
			t.Fatalf("accepted %#v", invalid)
		}
	}
}

package composition

import (
	"context"
	"fmt"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestQuotaWebhook(t *testing.T) {
	for _, v := range []string{"bad", `{"a":"http://example.com"}`, `{"a":"https://user:pass@example.com"}`} {
		if _, err := parseWebhooks(v); err == nil {
			t.Fatal("accepted invalid configuration")
		}
	}
	count := 0
	target := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		count++
		if r.Method != "POST" || r.Header.Get("Idempotency-Key") != "event" {
			t.Error("missing key")
		}
		if count == 1 {
			http.Error(w, "retry", 503)
			return
		}
		w.WriteHeader(204)
	}))
	defer target.Close()
	h, err := parseWebhooks(fmt.Sprintf(`{"tenant-a":%q}`, target.URL))
	if err != nil {
		t.Fatal(err)
	}
	send := h.deliver(target.Client())
	call := func(tenant string) bool { return send(context.Background(), tenant, "event", []byte("{}")) }
	if call("tenant-b") || call("tenant-a") || !call("tenant-a") || count != 2 {
		t.Fatal(count)
	}
}

package composition

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"net/url"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
)

type webhooks map[string]string

func parseWebhooks(value string) (webhooks, error) {
	invalid := errors.New("invalid usage quota webhook configuration")
	var hooks webhooks
	if value == "" {
		return nil, nil
	}
	if json.Unmarshal([]byte(value), &hooks) != nil || hooks == nil {
		return nil, invalid
	}
	for tenant, endpoint := range hooks {
		u, err := url.Parse(endpoint)
		if err != nil || !domain.ValidIdentity(tenant) || u.Scheme != "https" || u.Hostname() == "" || u.User != nil || u.Fragment != "" {
			return nil, invalid
		}
	}
	return hooks, nil
}

func (h webhooks) configured(tenant string) bool { return h[tenant] != "" }

func (h webhooks) deliver(client *http.Client) func(context.Context, string, string, []byte) bool {
	return func(ctx context.Context, tenant, id string, data []byte) bool {
		if !h.configured(tenant) {
			return false
		}
		req, err := http.NewRequestWithContext(ctx, http.MethodPost, h[tenant], bytes.NewReader(data))
		if err != nil {
			return false
		}
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Idempotency-Key", id)
		res, err := client.Do(req)
		if err != nil {
			return false
		}
		defer res.Body.Close()
		return res.StatusCode >= 200 && res.StatusCode < 300
	}
}

func (r *Runtime) startAlerts(parent context.Context, h webhooks) {
	if len(h) == 0 {
		return
	}
	ctx, cancel := context.WithCancel(parent)
	done := make(chan struct{})
	r.stopAlerts = func() { cancel(); <-done }
	go func() {
		defer close(done)
		client := &http.Client{Timeout: 8 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
		send := h.deliver(client)
		for ctx.Err() == nil {
			delivered, err := r.ledger.DispatchAlert(ctx, time.Now(), func(ctx context.Context, tenant, id string, data []byte) bool {
				ok := send(ctx, tenant, id, data)
				if !ok {
					log.Printf("quota webhook delivery failed, retry scheduled for event %s", id)
				}
				return ok
			})
			if err != nil && ctx.Err() == nil {
				log.Print("quota notification queue unavailable")
			}
			if !delivered || err != nil {
				select {
				case <-ctx.Done():
					return
				case <-time.After(5 * time.Second):
				}
			}
		}
	}()
}

package usage

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"
)

type Client struct {
	endpoint string
	token    string
	http     *http.Client
}

func NewClient(endpoint, token string, client *http.Client) (*Client, error) {
	parsed, err := url.Parse(strings.TrimSpace(endpoint))
	if err != nil || parsed.Scheme == "" || parsed.Host == "" || strings.TrimSpace(token) == "" {
		return nil, errors.New("usage client endpoint and token are required")
	}
	if client == nil {
		client = &http.Client{Timeout: 5 * time.Second}
	}
	return &Client{endpoint: strings.TrimRight(parsed.String(), "/"), token: token, http: client}, nil
}

func (c *Client) ListBudgets(ctx context.Context, tenantID string) (BudgetPage, error) {
	var page BudgetPage
	err := c.request(ctx, http.MethodGet, "/v1/budgets?tenant_id="+url.QueryEscape(tenantID), nil, "", &page)
	return page, err
}

func (c *Client) CreateBudget(ctx context.Context, input BudgetWriteRequest, idempotencyKey string) (Budget, error) {
	var budget Budget
	err := c.request(ctx, http.MethodPost, "/v1/budgets", input, idempotencyKey, &budget)
	return budget, err
}

func (c *Client) IssueRuntimeGrant(ctx context.Context, input RuntimeGrantRequest, idempotencyKey string) (RuntimeGrant, error) {
	var grant RuntimeGrant
	err := c.request(ctx, http.MethodPost, "/v1/runtime-grants", input, idempotencyKey, &grant)
	return grant, err
}

func (c *Client) Reserve(ctx context.Context, input ReserveRequest, idempotencyKey string) (QuotaDecision, error) {
	var decision QuotaDecision
	err := c.request(ctx, http.MethodPost, "/v1/quota-reservations", input, idempotencyKey, &decision)
	return decision, err
}

func (c *Client) Commit(ctx context.Context, input CommitRequest, idempotencyKey string) (UsageEvent, error) {
	var event UsageEvent
	err := c.request(ctx, http.MethodPost, "/v1/quota-reservations/commit", input, idempotencyKey, &event)
	return event, err
}

func (c *Client) Release(ctx context.Context, input ReleaseRequest, idempotencyKey string) (Reservation, error) {
	var reservation Reservation
	err := c.request(ctx, http.MethodPost, "/v1/quota-reservations/release", input, idempotencyKey, &reservation)
	return reservation, err
}

func (c *Client) ListLedger(ctx context.Context, tenantID string, limit int) (LedgerPage, error) {
	var page LedgerPage
	path := "/v1/usage-ledger?tenant_id=" + url.QueryEscape(tenantID) + "&limit=" + strconv.Itoa(limit)
	err := c.request(ctx, http.MethodGet, path, nil, "", &page)
	return page, err
}

func (c *Client) Analytics(ctx context.Context, tenantID string) (UsageAnalytics, error) {
	var analytics UsageAnalytics
	err := c.request(ctx, http.MethodGet, "/v1/usage-analytics?tenant_id="+url.QueryEscape(tenantID), nil, "", &analytics)
	return analytics, err
}

func (c *Client) request(ctx context.Context, method, path string, input any, idempotencyKey string, output any) error {
	var body io.Reader
	if input != nil {
		content, err := json.Marshal(input)
		if err != nil {
			return err
		}
		body = bytes.NewReader(content)
	}
	request, err := http.NewRequestWithContext(ctx, method, c.endpoint+path, body)
	if err != nil {
		return err
	}
	request.Header.Set("Authorization", "Bearer "+c.token)
	request.Header.Set("Accept", "application/json")
	if input != nil {
		request.Header.Set("Content-Type", "application/json")
	}
	if strings.TrimSpace(idempotencyKey) != "" {
		request.Header.Set("Idempotency-Key", strings.TrimSpace(idempotencyKey))
	}
	response, err := c.http.Do(request)
	if err != nil {
		return err
	}
	defer response.Body.Close()
	if response.StatusCode < 200 || response.StatusCode >= 300 {
		failure, _ := io.ReadAll(io.LimitReader(response.Body, 4096))
		return fmt.Errorf("usage service returned %d: %s", response.StatusCode, strings.TrimSpace(string(failure)))
	}
	return json.NewDecoder(io.LimitReader(response.Body, 1<<20)).Decode(output)
}

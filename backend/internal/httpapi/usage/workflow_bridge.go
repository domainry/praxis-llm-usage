package usage

import (
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	domain "github.com/domainry/praxis-llm-usage/internal/domain/usageledger"
	ledgerbindings "github.com/domainry/praxis-llm-usage/internal/runtimebindings/usageledger"
)

type workflowCommand struct {
	Tenant, Source, ID, Reviewer, Decision, Note, Nonce, Run string
	At, Revision                                             int64
	Tools                                                    []string
	Confirmed                                                bool
}
type workflowSource struct{ Key, Name, Metric, Result string }
type workflowItem struct {
	Source, ID, Applicant, ApplicantName, Manager, Title, Reason, Period string
	Created, Value, Revision                                             int64
	Details, Tools                                                       []string
	RequiresTools                                                        bool
}
type workflowBatch struct {
	Sources []workflowSource
	Items   []workflowItem
	Applied bool
}

// The private endpoint accepts only short-lived, service-specific signed
// commands. A retry is bound to the same immutable request and decision.
func workflowEndpoint(handle func(context.Context, workflowCommand) (workflowBatch, error)) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		key := os.Getenv("PRAXIS_WORKFLOW_KEY")
		raw, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
		h := hmac.New(sha256.New, []byte(key))
		h.Write(raw)
		var q workflowCommand
		now := time.Now().Unix()
		if len(key) < 32 || r.Method != "POST" || err != nil || !hmac.Equal([]byte(hex.EncodeToString(h.Sum(nil))), []byte(r.Header.Get("X-Workflow-MAC"))) || json.Unmarshal(raw, &q) != nil || q.At < now-60 || q.At > now+60 || len(q.Nonce) != 32 || q.Tenant == "" || q.ID != "" && (q.Reviewer == "" || q.Run == "" || q.Decision != "approved" && q.Decision != "rejected") {
			w.WriteHeader(403)
			return
		}
		result, err := handle(r.Context(), q)
		if err != nil {
			w.WriteHeader(409)
			return
		}
		body, err := json.Marshal(result)
		if err != nil {
			w.WriteHeader(500)
			return
		}
		h.Reset()
		h.Write([]byte(q.Nonce))
		h.Write(body)
		w.Header().Set("X-Workflow-MAC", hex.EncodeToString(h.Sum(nil)))
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		w.Write(body)
	}
}

func (h *topupHandler) workflow(ctx context.Context, q workflowCommand) (workflowBatch, error) {
	const key = "usage.topup"
	b := workflowBatch{Sources: []workflowSource{{key, "额度追加", "追加额度", "向申请对应的额度策略入账"}}}
	if q.ID == "" {
		for page := 1; ; page++ {
			list, e := h.store.List(ctx, q.Tenant, "", "pending", page, 100)
			if e != nil {
				return b, e
			}
			for _, r := range list.Items {
				b.Items = append(b.Items, workflowItem{Source: key, ID: r.RequestID, Applicant: r.RequesterID, ApplicantName: r.ApplicantName, Manager: r.Manager, Created: r.CreatedAtMs, Value: r.RequestedDeltaUnits, Period: r.TargetPeriod, Title: fmt.Sprintf("追加额度 · %d", r.RequestedDeltaUnits), Reason: r.Reason, Details: []string{r.TargetPeriod, r.ScopeType + " · " + r.SubjectID, r.PolicyID}})
			}
			if len(b.Items) >= list.Total {
				break
			}
			if len(list.Items) == 0 {
				return b, domain.ErrConflict
			}
		}
		return b, nil
	}
	if q.Source != key {
		return b, domain.ErrInvalid
	}
	principal := domain.ManagementPrincipal{TenantID: q.Tenant, SubjectID: q.Reviewer, AuthorizationRevision: "workflow:" + q.Run, Capabilities: map[string]struct{}{domain.CapabilityCreditAdjust: {}}}
	_, e := h.store.Review(ctx, ledgerbindings.ReviewTopupInput{TenantID: q.Tenant, RequestID: q.ID, ReviewerID: q.Reviewer, Decision: q.Decision, ReviewNote: q.Note, ConfirmCrossCycle: q.Confirmed,
		CreditFn: func(ctx context.Context, r ledgerbindings.TopupRequestRecord) (string, error) {
			if strings.TrimSpace(r.PolicyID) == "" {
				return "", domain.ErrNotConfigured
			}
			adj, _, err := h.adjuster.AdjustCredits(ctx, principal, domain.AdjustCreditsCommand{AdjustmentID: "topup:" + r.RequestID, PolicyID: r.PolicyID, CreditDeltaUnits: r.RequestedDeltaUnits, Reason: "审批通过 · " + r.RequestID})
			return adj.AdjustmentID, err
		}})
	b.Applied = e == nil
	return b, e
}

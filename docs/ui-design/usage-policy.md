# Usage policy management UI design

Status: implemented; real-browser screenshot matrix remains pending.

## Product boundary

`praxis-llm-usage` owns this management screen, its API client, translations and browser artifact. Praxis Console authenticates the user, loads the signed module and brokers only the declared Usage audience and methods. Tenant identity is never a field, query, route segment or header supplied by the browser; the service derives it from the authenticated Principal.

The screen manages two different concepts and must not blur them:

- A policy defines recurring daily or monthly base credits for the tenant or one user.
- An adjustment is an audited, signed delta applied to the current policy account. It does not silently rewrite the policy.

## Evidence and interaction decisions

- Use a modal form for creation and adjustment. Radix Dialog makes the background inert, traps focus, announces a required title/description, closes with Escape and restores focus to the trigger: <https://www.radix-ui.com/primitives/docs/components/dialog>.
- Keep validation inside the modal. On submit, show a concise summary and the same field-level message, then focus the summary/first invalid control. GOV.UK recommends preserving entered values and pairing the summary with field errors: <https://design-system.service.gov.uk/components/error-summary/> and <https://design-system.service.gov.uk/patterns/validation/>.
- Do not use browser-native validation bubbles. Submit deliberately, render consistent localized messages, and keep permission/service failures separate from field validation.
- A base policy and a one-time adjustment are not interchangeable. Cloud billing products similarly separate budget configuration from alerts/actions and credits; this screen makes the recurring policy the primary object and the adjustment an explicit action: <https://docs.cloud.google.com/billing/docs/how-to/budgets> and <https://docs.aws.amazon.com/cost-management/latest/userguide/pdfs/cost-management/latest/userguide/cost-management-guide.pdf#page=153>.

## Information architecture

This is one work surface, not a vertical stack of unrelated cards.

1. Compact header: title, one-sentence tenant boundary, `Create policy` primary action.
2. Filter bar: status, scope and text search. Filtering never widens the server tenant scope.
3. Dense policy table: Policy, Scope, Period, Base credits, Status, Revision, Actions.
4. Row actions: `Edit policy` and, for active policies, `Adjust credits`.
5. Right drawer only for read-only policy details/history when that contract exists; create/edit/adjust remain modal tasks.

No fake chart, forecast, approval state, alert or history is shown until an authoritative API exists.

## Modal flows

### Create policy

Fields: policy ID, scope, optional user ID, period, base credits. Changing scope to tenant clears and disables user ID. The stable policy ID is also the idempotency key. Success closes the dialog, announces a receipt and refreshes the policy table.

### Edit policy

Fields: base credits and status. Policy ID, scope, subject, period and current revision are read-only context. The idempotency key is `policy_id:revision:expected_revision`. A `409 conflict` keeps the dialog open, tells the user the policy changed, and refreshes the row before another submit.

### Adjust credits

Fields: signed credit delta and plain-text reason. Policy/account context and the fact that this changes only the current period are prominent. The client creates one stable adjustment ID for the open dialog and reuses it across retries. Markup is rejected; React renders all returned strings as text. Success presents the adjustment receipt and refreshes usage facts.

## Authorization and request behavior

- Route/navigation capability: `usage.policy.manage`.
- `Create` and `Edit` require `usage.policy.manage`; adjustment additionally requires `usage.credit.adjust` and is hidden otherwise.
- Every POST goes through the Console broker with `Accept: application/json`, `Content-Type: application/json` and `Idempotency-Key`. Browser code never reads or stores a bearer token.
- Disable only the submitting dialog, not the entire screen. A second click cannot create a second command.
- Map `401/403`, `409`, `429`, Identity unavailable and generic service unavailable to distinct localized recovery messages. Do not surface backend detail strings.

## Accessibility and responsive behavior

- Every dialog has an announced title and description, labelled controls, an error summary, inline errors and a non-destructive Cancel action.
- Initial focus goes to the first meaningful field; failed submit moves focus to the error summary; closing restores focus to the trigger.
- The table stays compact on desktop. At narrow widths it becomes horizontally scrollable without converting rows into a long stack of cards.
- English, Simplified Chinese and Japanese are separate source files with exact key parity. All numbers and dates use `Intl` with the active locale.

## Acceptance matrix

- Success, validation failure, permission denial, conflict, rate limit and dependency failure.
- Keyboard-only create/edit/adjust, Escape close, focus restoration and no double submit.
- English, Simplified Chinese and Japanese at desktop and narrow widths.
- Capability combinations: manage only, adjust only, both, neither.
- No tenant selector or tenant-shaped request field anywhere in source, built artifact or API payload.

## Implementation evidence

Verified on 2026-12-09:

- `frontend/preview.html` mounts the real Usage module inside a representative `236px` sidebar and `56px` top bar without entering the production Library Build. Query parameters select `locale=en-US|zh-CN|ja-JP`, `state=loaded|empty|loading|error|conflict`, `permission=denied` and `adjust=hidden`; the preview host never contains a Bearer token or Tenant selector and returns the same strict read/write response shapes as the production client expects.
- Source and CSS review found three defects that jsdom happy-path tests did not expose: modal content was below its overlay, form focus referenced an undefined custom property, and controlled dialogs lost the invoking button on Escape. The modal/drawer now remain above the shared overlay, every consumed `--pu-*` variable has a definition, and create/edit/adjust retain the concrete trigger for `onCloseAutoFocus` restoration.
- The frontend suite now has 16 passing tests. New gates assert modal/drawer layering, custom-property completeness, validation-summary focus and Escape focus restoration. Typecheck and the production build gate also reject preview drift such as storing write-only `replayed` fields in list projections or introducing `innerHTML`.
- The current browser inventory still reports `Local browser access is unavailable for this chat`. No screenshot or desktop/narrow/CJK visual result is claimed. Run `npm exec vite -- --host 127.0.0.1 --port 4174` from `frontend/`, then open `/preview.html` with the matrix parameters above when a real browser surface is available.

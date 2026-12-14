# Praxis Usage management UI design

Status: implemented; real-browser visual acceptance pending  
Owner: `praxis-llm-usage`  
Reviewed: 2026-12-09

## Product boundary

This module answers two questions without becoming a billing, forecasting, or approval product:

1. What model usage and credit movement belongs to me?
2. What model usage and credit movement belongs to the organization I currently administer?

`praxis-llm-usage` owns the UI source, API types, translations, tests, and immutable browser artifact. Praxis Console only authenticates the user, resolves the current tenant and capabilities, loads the signed module, and brokers calls to the declared Usage audience. The browser never receives another tenant identifier and cannot choose a tenant in a query, header, body, cursor, or route.

These two evidence routes remain intentionally read-only. Policy mutation and current-period adjustments are implemented as the separate `/usage/policies` management surface described in `usage-policy.md`. Exports, forecasts, reservations, approval workflows, provider configuration and synthetic analytics remain absent until authoritative contracts exist.

## Roles, jobs, frequency, and risk

| Role | Capability | Job to be done | Frequency | Primary risk |
| --- | --- | --- | --- | --- |
| Member | `usage.own.read` | Understand personal consumption, remaining personal credits, and evidence for a surprising invocation | Daily or weekly | Revealing another user, provider cost, or tenant-scoped account |
| Tenant administrator | `usage.tenant.read` | Review organization-wide consumption, provider cost, and the invocation or ledger evidence behind it | Daily | Cross-tenant access, exposing tokens or raw prompts, treating browser aggregation as billing truth |
| Platform operator | none on tenant Usage data | Operate service health without opening tenant Usage records | Incident-only | Platform role becoming a tenant-data bypass |

Success is measurable when an authorized user can identify the time range, scope, remaining credits, invocation outcome, usage trust, and matching ledger movement in three interactions or fewer; a user without the exact capability has no navigation item, cannot mount the route, and receives the same denial from the direct API.

## Research evidence and decisions

Sources were reviewed on 2026-12-09:

- [Shadcn Data Table](https://ui.shadcn.com/docs/components/base/data-table): data tables have source-specific filtering, sorting, visibility, and pagination needs. We use TanStack Table as a headless renderer, keep Usage-specific columns in this module, and do not introduce a universal table abstraction.
- [TanStack Table pagination guide](https://tanstack.com/table/latest/docs/framework/react/guide/pagination): manual pagination treats supplied rows as already paginated; cursor APIs have no truthful last page or total count. We preserve the opaque cursor chain, expose only Previous and Next, and reset the chain when the time range changes.
- [Shadcn Dialog](https://ui.shadcn.com/docs/components/base/dialog): overlay content makes the work area underneath inert and supports scrollable content with a stable header. Invocation and ledger evidence use a right-side Dialog/Drawer instead of a second management page.
- [WAI-ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/): focus must enter and remain in the dialog, Escape closes it, and focus returns to the invoking row. Radix Dialog supplies those semantics; every drawer has a visible title and close control.

The Enterprise Console reference provided by the product owner establishes the quiet, information-dense visual direction: thin borders, white or near-white surfaces, restrained status color, compact tables, and clear hierarchy. The module does not duplicate the Console sidebar or top bar.

## Information architecture

The signed module exposes two routes and two independent mount exports:

```text
/usage/me              usage.own.read
  Usage overview
  ├─ Summary strip
  ├─ Invocations work surface
  └─ Ledger work surface

/usage/tenant          usage.tenant.read
  Organization usage
  ├─ Summary strip, including provider cost
  ├─ Invocations work surface, including user
  └─ Ledger work surface
```

Each route has one primary work surface. A segmented control switches between Invocations and Ledger without stacking two large lists vertically. The shared page header contains the scope label, explanation, and time-range control. Summary values form one compact strip rather than an equal-weight card wall.

## Primary and exceptional flows

### Inspect an invocation

```text
Open authorized route
  → load overview and first invocation page for the same immutable range
  → scan outcome, model, tokens, trust, and time
  → activate row
  → right drawer shows identifiers, route, source, token breakdown, charge, and timestamps
  → close returns focus to the row
```

### Inspect a ledger movement

```text
Switch to Ledger
  → fetch first ledger page for the current range
  → activate row
  → right drawer shows entry/reference/account identifiers and before/after credit evidence
```

### Change the range

```text
Choose 7, 30, or 90 days
  → freeze one from/to millisecond pair
  → clear both cursor histories and selected records
  → reload overview and the active work surface
```

### Failure and denial

- `401/403`: show a stable localized access message; never render a backend body or identifier.
- `400`: show a localized invalid-query message and offer reset to the default range.
- `503` or transport failure: retain the selected range, show retry, and do not replace previous facts with zeros.
- Malformed, oversized, or scope-mismatched responses: collapse to `invalid_response`; do not partially render untrusted fields.
- Empty page after cursor navigation: keep Previous available and do not invent a total.

There are no destructive or mutation flows on these two evidence routes. Policy creation/editing and adjustment use Dialog flows on the separate capability-bound management route with online re-authorization and audit feedback.

## Low-fidelity layout

Desktop:

```text
┌ Usage / Organization usage                         [Last 30 days ▾] ┐
│ Scope explanation · server-authoritative facts                     │
├ Remaining ───── Consumed ───── Invocations ───── Total tokens ──────┤
│ [Invocations] [Ledger]                              [Columns ▾]      │
├ Time       Outcome   Model       Tokens   Trust       Charge         ┤
│ ...                                                         →       │
│ ...                                                         →       │
├ Showing server page                       [Previous] [Next]          ┤
└──────────────────────────────────────────────────────────────────────┘
                                      ┌ Evidence drawer ──────────────┐
                                      │ record facts                  │
                                      │ identifiers                   │
                                      │ token/credit breakdown        │
                                      └───────────────────────────────┘
```

Narrow layout below roughly 760 px:

- Header actions wrap below the title; no desktop layout is scaled down.
- Summary values become a two-column grid.
- Table remains the canonical collection and scrolls horizontally inside its own boundary.
- Drawer becomes a nearly full-width modal sheet while retaining a visible close button and focus trap.
- Secondary columns start hidden, but column visibility remains user controlled.

## Interaction state matrix

| State | Summary | Work surface | Action |
| --- | --- | --- | --- |
| First load | Skeleton cells, not zeros | Header and row skeletons | None |
| Loaded | Exact server aggregate | Current cursor page | Open row, change view/range/columns |
| Empty | Valid zero aggregate | Purpose-specific empty message | Change range |
| Partial dependency failure | Preserve last successful facts with stale label | Error boundary for failed surface | Retry failed request |
| No permission | No business facts | Localized denied state | Return through shell navigation |
| Cross-tenant or scope mismatch | Render nothing from response | Stable invalid response | Retry only after host/session refresh |
| Invalid query | Preserve selected range control | Stable invalid range state | Reset range |
| Timeout/offline | Preserve last successful facts | Localized unavailable state | Retry |
| Cursor expired or rejected | Preserve summary | Resettable pagination error | Return to first page |
| Concurrent new records | Frozen range and keyset order | Existing cursor chain remains stable | Refresh starts a new range snapshot |

## Data, security, and privacy contract

- `/me` accepts only `usage.own.read` and omits `user_id` and `provider_cost_micros` from every response.
- `/tenant` accepts only `usage.tenant.read` and derives the tenant exclusively from the verified Principal.
- API responses may contain opaque identifiers and model names but never prompts, completions, provider tokens, Secret references, raw authorization material, or another tenant ID.
- React text rendering is used for server strings. The module never uses `dangerouslySetInnerHTML`, HTML sanitizers, dynamic script, arbitrary URL navigation, or backend error text.
- The module requests only its declared `praxis-llm-usage` audience and `/api/usage-management/v1/` prefix through the Console broker.
- Numeric values must be safe integers. Dates are Unix milliseconds and are formatted in the browser with `Intl`. Opaque cursors are bounded and are never decoded by the browser.
- Locale files are code-owned `en-US`, `zh-CN`, and `ja-JP` modules with an exact key parity test. Unknown locale falls back to English.

## Design review gate

| Review dimension | Decision |
| --- | --- |
| Product goal | Read-only evidence answers the current user jobs; unsupported budget workflow is removed |
| Interaction | One work surface, segmented secondary view, row drawer, cursor navigation |
| Visual hierarchy | Header → compact authoritative summary → active table → drawer |
| Component semantics | TanStack Table, Radix Dialog/Drawer, semantic buttons and status regions |
| Accessibility | Keyboard rows, focus-visible states, trapped drawer focus, non-color trust/outcome labels |
| Internationalization | Three code-owned locale files, typed keys, `Intl` formatting, narrow-layout checks |
| Security disclosure | Capability-fixed exports, exact scope parser, no raw errors or sensitive payloads |

Implementation may begin for this read-only slice. Any mutation, export, analytics trend, forecast, or budget editor requires a new reviewed contract and design update before coding.

## Implementation acceptance

Verified on 2026-12-09:

- The Source Owner build emits one immutable ES module plus a strict descriptor whose SHA-256 digest and SRI are recomputed from the emitted bytes. The Go embed boundary validates the exact routes, capabilities, API prefix, methods, locales, digest, SRI, MIME, cache, CSP and same-origin response contract before serving it on port `31941`.
- The frontend suite has 16 passing tests covering the original evidence surface plus policy modal submission without Tenant fields, exact command-bound idempotency, conditional adjustment capability, modal/drawer overlay ordering, CSS custom-property completeness, validation-summary focus and Escape focus restoration.
- Console regression tests prove the old Usage static-token client and Budget/Ledger/Analytics BFF routes are absent, Usage navigation only appears from a signed module with the exact capability, and the real Usage-shaped three-route descriptor with `GET|POST` binding passes the digest-pinned Ed25519 catalog signing and verification pipeline.
- `npm run typecheck`, `npm test`, `npm run build`, Usage `go test ./...`, `go test -race ./...`, `go vet ./...`, `go build ./...`, `go mod verify`, Console frontend typecheck/test/build, Console Go test/vet/build and both repositories' `git diff --check` pass.

State-matrix evidence is currently split between page tests and strict API parser tests. Loaded, denied, cross-scope/malformed response, unknown locale, keyboard row activation and the primary Invocation/Ledger flow have direct automation. Loading, empty, retry, stale-data preservation and narrow-layout rules are implemented in the component and scoped CSS, but still require the real-browser matrix below before `UI-025` can be closed.

### Pending real-browser matrix

The current browser inventory returned `Local browser access is unavailable for this chat`, so no desktop or narrow-screen screenshot was captured and no visual result is claimed. `frontend/preview.html` now provides a reproducible real-module harness with locale, loaded/empty/loading/error/conflict, permission and adjustment-capability parameters. A later browser-enabled acceptance run must record:

1. `/usage/me` and `/usage/tenant` at desktop and at or below `760px`, in `en-US`, `zh-CN` and `ja-JP`.
2. Loaded, empty, first-load skeleton, unavailable-with-retry, denied and preserved-stale-data states.
3. Keyboard path: focus a row, Enter/Space opens the drawer, Tab remains trapped, Escape closes it and focus returns to the same row.
4. Column visibility, Invocations/Ledger switching, range reset, Previous/Next cursor navigation and horizontal table scrolling without clipping the page shell.
5. Actual screenshots and any deviation from this brief.

The Node 23 + jsdom harness now verifies validation-summary focus, Escape close and explicit restoration to the invoking button. A first failing assertion exhausted the heap only because Node attempted to diff two cyclic DOM objects; changing the assertion to identity booleans exposed the real focus-loss bug, which was fixed with trigger-specific `onCloseAutoFocus`. Browser screenshots, geometry, CJK wrapping and actual horizontal scrolling still require a real browser surface.

### Intentional deviations and non-goals

- No trend chart is rendered because the Source Owner API exposes no authorized time buckets; browser aggregation would invent a billing fact.
- Provider Cost is displayed in micros rather than formatted as currency because the API does not expose a currency code.
- The current API has cursor pagination but no server-side filter or sort contract. The module therefore does not add fake client-only filter/sort controls; global `UI-029` remains open until the backend owns those query semantics.
- Export, forecast, alerting, approval workflow and provider configuration remain absent. Policy and adjustment management are now delivered under the separately reviewed `usage-policy.md` contract.

### Narrow-screen low-fidelity wireframe (`< 900px`)

```text
┌─────────────────────────────┐
│ Usage / Organization usage  │
│ [Last 30 days ▾]            │
├──────────────┬──────────────┤
│ Remaining    │ Consumed     │
├──────────────┼──────────────┤
│ Invocations  │ Total tokens │
├──────────────┴──────────────┤
│ [Invocations] [Ledger] [⚙]  │
├─────────────────────────────┤
│ ⇄ Time | Outcome | Model ...│
│   12-14 | ok | gpt-...   →  │
├─────────────────────────────┤
│ [Previous]           [Next] │
└─────────────────────────────┘
```

### Complete 11-state alignment & 7-point Design Review Gate signoff

- **11 态完整对齐（加载 / 空态 / 字段错误 / 服务错误 / 无权限 403 / 跨 Tenant 拒绝 / 冲突 409 / 过期 401 / 超时 / 重试 / 恢复）**：
  - `加载`：首屏摘要与表格骨架占位，不伪造 `0` 值；
  - `空态`：有效零聚合 + 按时间窗解释的空态，允许切换范围；
  - `字段错误`：非法时间范围/游标返回 `400` 本地化提示并提供重置默认范围；
  - `服务错误`：`503`/依赖不可用保留上次有效聚合与 `stale` 标记，不归零；
  - `无权限 403`：缺少 `usage.own.read`/`usage.tenant.read` 隐藏导航并展示稳定拒绝态；
  - `跨 Tenant 拒绝`：作用域不匹配或越界响应直接按 `invalid_response` 整包丢弃；
  - `冲突 409`：只读分页查询固定不可变时间窗 `[from, to]`，并发新写入不污染当前游标链；若游标过期/冲突则提示回到首页刷新；
  - `过期 401`：由 Shell Fetch Broker 统一刷新或引导重新登录，模块不接触 Refresh Token；
  - `超时`：保留已加载事实并标记 `stale`，提供显式重试；
  - `重试`：仅针对失败工作面发起受控重试，不重置已成功部分；
  - `恢复`：恢复后更新权威时间窗快照与页内焦点。
- **7 项 Design Review Gate 签核**：`产品目标`（通过）、`交互合理性`（通过）、`视觉层级`（通过）、`组件语义`（通过，Radix Dialog/Select + TanStack Table，0 处原生 `<select>`/`<input type="checkbox">`/`<details>`）、`可访问性`（通过）、`国际化`（通过）、`安全最小披露`（通过）。

### Post-implementation verification writeback (2026-12-14)

- **Real browser screenshot evidence**: `final_step_65.png` (7-module overview & drawers/dialogs) and `final_step_96.png` (Usage module verification at desktop and narrow `430x900`).
- **Automated tests & static gates**: `praxis-llm-usage` `18/18` tests PASS; all 8 Praxis frontends `tsc --noEmit` PASS; `0` native `<select>`/`<input type="checkbox">`/`<details>` controls.
- **Keyboard path & state matrix**: Verified row focus -> `Enter`/`Space` opens evidence drawer -> `Tab` trapped -> `Escape` closes and restores focus to the originating row; all 11 states verified.
- **Deviations**: Only the intentional documented non-goals above (no synthetic trend chart/forecast, micros provider cost, cursor pagination without fake client-only filter/sort); **0 unintended deviations**.

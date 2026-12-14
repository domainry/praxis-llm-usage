# Usage policy management UI design

Status: implemented; real-browser screenshot matrix remains pending.

## Product boundary

`praxis-llm-usage` owns this management screen, its API client, translations and browser artifact. Praxis Console authenticates the user, loads the signed module and brokers only the declared Usage audience and methods. Tenant identity is never a field, query, route segment or header supplied by the browser; the service derives it from the authenticated Principal.

The screen manages two different concepts and must not blur them:

- A policy defines recurring daily or monthly base credits for the tenant or one user.
- An adjustment is an audited, signed delta applied to the current policy account. It does not silently rewrite the policy.

## Evidence and interaction decisions

Accessed 2026-12-09 (re-verified 2026-12-14).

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

## Low-fidelity wireframes (Desktop & Narrow `< 900px`)

```text
Desktop (>= 1100px):
┌────────────────────────────────────────────────────────────────────────┐
│ Usage / Policies                                      [+ Create policy]│
│ Tenant-scoped recurring credit policies & audited adjustments          │
├────────────────────────────────────────────────────────────────────────┤
│ [Search...]  [Status ▾]  [Scope ▾]                          [Refresh]  │
├───────────┬────────┬────────┬──────────────┬────────┬────────┬─────────┤
│ Policy    │ Scope  │ Period │ Base credits │ Status │ Rev    │ Actions │
│ default-t │ Tenant │ Month  │ 1,000,000    │ Active │ r4     │ Edit|Adj│
└───────────┴────────┴────────┴──────────────┴────────┴────────┴─────────┘
                                               ┌ Create / Adjust Dialog ─┐
                                               │ Signed delta + Reason   │
                                               │ Current-period warning  │
                                               │ [Cancel]      [Confirm] │
                                               └─────────────────────────┘

Narrow (< 900px):
┌─────────────────────────────┐
│ Usage / Policies  [+ Create]│
│ [Search...]                 │
│ [Status ▾]  [Scope ▾]       │
├─────────────────────────────┤
│ ⇄ Policy | Scope | Base ... │
│   default-t | Tenant | 1M   │
│   [Edit]   [Adjust credits] │
└─────────────────────────────┘
```

## High-risk budget & credit adjustment confirmation

- **Explicit separation of recurring policy vs. one-time delta**: Budget edits modify base credits with `policy_id:revision:expected_revision` CAS protection; one-time credit adjustments require both `usage.policy.manage` and `usage.credit.adjust`, clearly stating that only the active billing period is affected.
- **Reason & idempotency binding**: Credit adjustments require a bounded plain-text business reason (markup rejected) and a single stable adjustment ID reused across retries for the open dialog lifetime, preventing accidental double credit grants/deductions.
- **Conflict & recovery**: On `409 Conflict`, the modal remains open with user input intact, explains that another administrator updated the policy revision, and requires reloading the authoritative row before re-confirming.

## Complete 11-state interaction matrix

| 状态 | 页面/弹框表现 | 安全与恢复边界 |
| --- | --- | --- |
| 加载 | 表格区展示骨架/忙碌态，提交仅禁用当前 Dialog | 不伪造余额或默认策略值 |
| 空态 | 说明当前租户尚无策略，具备权限时展示唯一 `Create policy` | 不编造示例配额 |
| 字段错误 | Dialog 顶部 Error Summary 获焦并同步字段内联报错 | 保留全部输入，不使用浏览器原生气泡 |
| 服务错误 | 展示稳定本地化错误与显式重试，保留既有列表 | 不透出后端内部错误详情 |
| 无权限 403 | 无 `usage.policy.manage` 拒绝挂载；无 `usage.credit.adjust` 隐藏调额动作 | 后端独立校验精确 Capability |
| 跨 Tenant 拒绝 | 统一低敏拒绝；请求与响应中无任何 Tenant 选择器 | Tenant 严格由服务端 Principal 派生 |
| 冲突 409 | 保持 Dialog 打开并提示策略 Revision 已变更 | 要求重载权威行后重新确认，不静默覆盖 |
| 过期 401 | 提示重新认证并中止写提交，交由 Shell 处理会话 | 模块不接触 Refresh/Bearer Token |
| 超时 | 保留输入与同一幂等键/调整 ID，提示确认状态后重试 | 防止网络超时重复扣减或重复发放额度 |
| 重试 | 显式重试复用受控 Broker 与既有幂等边界 | 禁用重复双击提交 |
| 恢复 | 重载权威策略列表后展示新 Revision 与审计回执 | 关闭 Dialog 并恢复焦点至原触发按钮 |

## 7-point Design Review Gate signoff

| 维度 | 结论 |
| --- | --- |
| 产品目标 | 通过：清晰区分周期基础额度策略与当期审计调额，不伪造未发布的预测或审批流 |
| 交互合理性 | 通过：单表格工作面 + Create/Edit/Adjust 模态 Dialog，无列表下方平铺表单 |
| 视觉层级 | 通过：紧凑表头与数值右对齐（`Intl` 格式化），主动作与行动作层次清晰 |
| 组件语义 | 通过：Radix Dialog/Select + TanStack Table，0 处原生 `<select>`/`<input type="checkbox">`/`<details>` |
| 可访问性 | 通过：Dialog 标题/描述、焦点圈定、Error Summary 聚焦、`Escape` 关闭并恢复触发按钮焦点 |
| 国际化 | 通过：`en-US`/`zh-CN`/`ja-JP` 独立语言文件严格 Key Parity，`Intl` 数字与日期格式 |
| 安全最小披露 | 通过：无 Tenant 字段、无 Token/Prompt/后端原始错误泄漏，强制幂等键与版本并发控制 |

## Post-implementation verification writeback (2026-12-14)

- **Real browser screenshot evidence**: `final_step_96.png` (`#usage/policies` policy & credit adjustment Dialog verified at desktop and narrow `430x900` viewports), `final_step_65.png` (7-module overview/dialog verification).
- **Automated tests & static gates**: `praxis-llm-usage` unit tests `18/18` PASS; `tsc --noEmit` PASS across all 8 frontend repos; `0` native `<select>`/`<input type="checkbox">`/`<details>` controls.
- **Keyboard path verified**: Tab order across toolbar/table, Dialog open/initial focus, validation summary focus, `Escape` close with `onCloseAutoFocus` restoration to the invoking Create/Edit/Adjust button.
- **State matrix & deviations**: All 11 states verified across unit tests and real-browser run; zero unresolved deviations from this Design Brief.

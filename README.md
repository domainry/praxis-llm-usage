# domainry-usage

`domainry-usage` 是 Domainry 编码平台的用量账本、预算与配额 Source Owner。它是固定监听 `31941` 的 HTTP 服务，没有 CLI。

## 责任边界

- `UsageLedger` 保存模型调用后的不可变 token 与内部成本事实。
- `Budget` 支持企业、组织、用户、角色、Workspace 和模型作用域，可配置日/月周期、告警阈值与硬拒绝。
- `QuotaReservation` 在模型调用前预留预算，调用结束后必须提交真实用量或释放。
- `QuotaDecision` 保存每次准入所命中的全部预算，不保存 Prompt、回复、代码或 Secret。
- Node 只能签发绑定 tenant、用户、角色、Workspace、模型和 Runtime audience 的短期 Runtime Grant；Runtime 不能获得 Usage 服务总权限 Token。

预算检查和预留在同一个 SQLite 事务中完成；服务只打开一个数据库连接，避免多个 Runtime 并发读取相同余额后同时放行。账本表有数据库触发器禁止更新和删除。

## 调用协议

1. Node 启动 Runtime 时通过 `POST /v1/runtime-grants` 获取最长 24 小时的作用域令牌。
2. Runtime 每次真正发起模型调用前调用 `POST /v1/quota-reservations`。
3. `allowed=false` 时不能调用模型；`allowed=true` 时保存 `reservation_id`。
4. 模型调用有结果后调用 `/commit`，记录真实 token 和成本。
5. 模型调用未发生或启动失败时调用 `/release`。

预留过期后不再占用预算，但已发生的调用仍允许提交真实用量，避免账本因网络延迟漏记。实际成本高于预估也必须如实入账，下一次预留会看到新的余额。

没有任何有效预算时返回 `allowed=true, reason=no_budget`；预算治理由显式 Budget 控制。任一命中的硬预算超额都会拒绝，软预算只返回 `budget_alert`。

## HTTP API

| Method | Path | 权限 | 用途 |
| --- | --- | --- | --- |
| `GET` | `/v1/budgets?tenant_id=...` | `read` | 预算列表 |
| `POST` | `/v1/budgets` | `write` | 创建预算 |
| `PUT` | `/v1/budgets/{id}` | `write` | 更新预算 |
| `POST` | `/v1/budgets/{id}/status` | `write` | 启用或禁用 |
| `POST` | `/v1/runtime-grants` | `grant` | 签发作用域绑定的 Runtime 令牌 |
| `POST` | `/v1/quota-reservations` | `reserve` | 原子检查并预留 |
| `POST` | `/v1/quota-reservations/commit` | `settle` | 提交真实用量 |
| `POST` | `/v1/quota-reservations/release` | `settle` | 释放未使用预留 |
| `GET` | `/v1/usage-ledger` | `read` | 查询不可变账本 |
| `GET` | `/v1/usage-analytics` | `read` | 当前月预测、预算位置、异常、趋势和内部分摊 |
| `GET` | `/v1/usage-ledger/export` | `read` | 按时间范围导出不可变账本 CSV（最长 366 天） |

分析结果完全由 Usage 的不可变账本和有效预算计算。月度预测按当前月已过时间的实际成本外推，并至少包含尚未结算的有效预留；预算预测按各自日/月周期计算。`daily_cost_spike` 使用前 7 个日历日均值，在当日成本至少达到 2 倍且增量不低于 1,000 micros 时产生，避免 Console 自行发明异常口径。内部分摊分别按组织、用户、角色、Workspace 和模型聚合，不承担外部支付、发票或税务语义。

所有写入、预留和结算请求都要求 `Idempotency-Key`。Runtime Grant 使用独立 HMAC 签名密钥，默认读取 `data/runtime-grant.key`；仅在 `DOMAINRY_USAGE_DEVELOPMENT=true` 时允许自动生成。数据默认保存在唯一的 `data/usage.db` SQLite 数据库。

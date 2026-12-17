# praxis-llm-usage

`praxis-llm-usage` 是 Praxis Native Model 调用的可信准入、结算、账户和不可变用量账本 Source Owner，固定监听 `31941`。

## 当前可用性

Binary 始终只监听 `31941`，开放 `GET /live`、`GET /ready`、版本固定的 Source-owned 前端模块，以及只接受 Praxis Service Principal 的 Admit/Settlement 数据面。设置 `PRAXIS_LLM_USAGE_MANAGEMENT_ENABLED=true` 后，同一端口增加正式管理 API；启动会先建立发布版 `domainry-identity-sdk v0.1.58` 全局 Application Binding、对账权限目录并取得 Human Principal Authenticator 与在线 Authorization，再通过正式 `github.com/domainry/praxis-protocol/go/v9 v9.3.0` 的 `managementhttp` 完整绑定 10 条 Human 管理策略。任何 Identity 配置、权限对账、允许 Origin、策略或 Handler 绑定失败都会阻止服务 Ready，不存在静态 Token 回退。

管理接口固定为以下路由：

- `GET /api/usage-management/v1/me/{overview,invocations,ledger}`：普通用户只读取自己的 User-scoped Account、Invocation 和 Ledger 投影；不会混入 Tenant-shared Account，也不返回 User ID 或 Provider Cost。
- `GET /api/usage-management/v1/tenant/{overview,invocations,ledger}`：持有 `usage.tenant.read` 的租户管理员读取其已认证 Principal 所属租户，不接受 Query、Header 或 Body 自报 Tenant。
- `GET /api/usage-management/v1/tenant/policies`：持有 `usage.policy.manage` 的管理员读取当前租户的 Policy Keyset Page；响应不返回 Tenant ID。
- `POST /api/usage-management/v1/tenant/policies/{create,update}`：创建或按强 `If-Match` Expected Revision 更新 Policy；版本不进入 JSON，创建幂等键等于 Policy ID，更新幂等键固定为 `policy_id:revision:expected_revision`。成功变更与包含 Actor、Authorization Revision、命令摘要和结果摘要的不可变 Policy Change 在同一事务提交。
- `POST /api/usage-management/v1/tenant/credit-adjustments`：持有 `usage.credit.adjust` 的管理员对当前周期执行有原因、有 Actor/Authorization Revision 的原子额度调整；幂等键等于 Adjustment ID。
- 所有查询要求 `from_ms` 和 `to_ms`，时间窗不超过 366 天；列表使用 `limit` 和绑定 Scope、Resource、时间窗的不可跨接口复用 Cursor。Console 只能展示这些投影，不能自行计算余额或费用。

生产组合根从只读 Identity JWKS Trust Bundle 加载正式 `github.com/domainry/praxis-identity-sdk/serviceidentity` 本地验证器，并挂载 `/api/usage-service/v1/admissions` 与 `/api/usage-service/v1/settlements`。它只接受 `praxis-llm-gateway`、Workload-Key Assurance、最长五分钟 TTL、Audience `praxis-llm-usage`，以及每个端点唯一的 `usage.admit` 或 `usage.settle` Grant；Tenant 和 Authorization Revision 只能来自已验证 Principal。旧的静态 Bearer Caller、请求自报 Tenant、SQLite-only Handler、Caller 配置和旧 SDK 已物理删除，不能被重新装配。

## Source Owner 监控

同一个 `31941` 端口通过正式 `domainry-monitoring-sdk v0.2.10` 提供 `/metrics`、`/internal/monitoring/v2/descriptor` 和 `/internal/monitoring/v2/snapshot`。Descriptor 与租户 Snapshot 只接受 Application/Subject 为 `praxis-monitoring` 且唯一 Grant 为 `monitoring.snapshot/read` 的短期 Service Principal；安装级 `/metrics` 只接受 Application/Subject 为 `praxis-prometheus-scraper` 且唯一 Grant 为 `monitoring.metrics/read` 的短期 Service Principal。两条链路都要求 Audience `praxis-llm-usage`、Workload-Key Assurance 和最长五分三十秒，调用方不能互相复用身份或 Grant。Snapshot 的 Tenant 只从已验证 Principal 派生；Metrics 不把其 Principal Tenant 当成业务数据范围。Query、Body、Cookie、Origin、Forwarded、自报 Tenant/User/Organization/Authorization Revision、DPoP、Idempotency Key、浏览器 Fetch Context 和重复/歧义 Bearer全部拒绝，不开放 CORS。

监控只发布五分钟封闭窗口内的低基数事实：Admit 操作、Settlement 操作、精确幂等冲突、持久化 Invocation 成败、已提交 Ledger Entry 数和 Usage Database 可用性。应用观察器以不可逆 Tenant Digest 索引最多 256 个独立桶，每个桶最多保存 2048 个 `{event_kind, occurred_at, successful}` 事件；租户 Snapshot 只读取自己的桶，安装级 Metrics 只合并这些无标识事件计数。租户 SQL Snapshot 的每个查询都带已验证 `tenant_id` 谓词；安装级 SQL 只聚合 Invocation Outcome 与已提交 Ledger Entry 数，不读取 Account、Balance、Policy、Credit Adjustment、Provider、Model、Token Evidence 或其他租户业务投影。Snapshot 和 OpenMetrics 都不包含 Tenant/User/Request/Model、Pricing、Token Evidence、Provider Reference、Authorization Revision、原始错误、Tenant Digest 或数据库连接信息。

`usage.database_connections` 在租户 Snapshot 与安装级 Metrics 中都明确发布为 `not_configured`：当前连接池由多个 Tenant 共用，直接导出 `sql.DB.Stats()` 会形成共享活动侧信道，而且业务服务无法证明它等价于基础设施容量。真实连接池容量必须由 `praxis-monitoring` 以平台级基础设施身份观测，不能由业务 Source Owner 伪造。数据库查询失败时，Database Dependency 发布为 `unavailable`，依赖数据库的 Invocation/Ledger SLO 变为 `unknown`，原始 DSN 和错误链不会返回；失败的 Settlement/Ledger 写入由应用层 Settlement SLO 计入失败，只有已经原子提交的 Ledger Entry 才计入 Ledger Write。

## Source-owned 前端模块

Usage 管理界面由本仓库拥有、构建和测试，Console 只负责认证、能力裁剪、签名目录加载以及对声明 API Audience 的同源请求代理。Console 不保存 Usage DTO，不提供 Usage BFF，也不自行聚合账本、余额、成本或趋势。

同一个 `31941` 端口始终提供以下不可变分发：

- `GET /praxis/modules/praxis-llm-usage/0.2.3/module.json`：`no-store` 的严格 Source Module 描述符。
- `GET|HEAD /praxis/modules/praxis-llm-usage/0.2.3/praxis-llm-usage-module.v0.2.3.js`：内容寻址、带 SHA-256/SRI、长期不可变缓存的浏览器模块。
- `/usage/me` 挂载 `mountPraxisUsageOwnModule`，要求 `usage.own.read`。
- `/usage/tenant` 挂载 `mountPraxisUsageTenantModule`，要求 `usage.tenant.read`。
- `/usage/policies` 挂载 `mountPraxisUsagePolicyModule`，要求 `usage.policy.manage`；额度调整按钮还要求 `usage.credit.adjust`。
- 模块只允许向 Audience `praxis-llm-usage` 发起 `GET|POST /api/usage-management/v1/*`；写请求通过 Console Broker 注入 Human Bearer，浏览器不能提交 Tenant Scope 或读取 Token。

界面使用 Shadcn/Radix 交互原语、Tailwind CSS、TanStack Table 和右侧详情 Drawer，不把 Overview、Invocations 和 Ledger 从上到下堆成多个管理列表。Policy 使用紧凑表格、筛选和 Keyset 分页；创建、编辑、额度调整全部在带焦点管理和字段错误摘要的 Dialog 内完成。当前后端没有权威时间序列 Bucket，因此界面不伪造趋势图或在浏览器中重算结算事实。英文、中文和日文分别由 `frontend/src/locales/en-US.ts`、`zh-CN.ts`、`ja-JP.ts` 维护；未知 Locale 回退英文。完整设计见 `docs/ui-design/usage.md` 与 `docs/ui-design/usage-policy.md`。

前端验证命令：

```bash
cd frontend
npm run typecheck
npm test
npm run build
```

`npm run build` 会在 `internal/httpapi/frontendmodule/assets/` 重建版本固定的 JS 与描述符，并重新计算摘要和 SRI；生成结果必须与 Go Embed 校验器一起提交。Console 本地开发通过 `VITE_PRAXIS_LLM_USAGE_PROXY_TARGET=http://127.0.0.1:31941` 将上述模块路径和管理 API 路径代理到本服务，不创建第二个 Usage 端口。

## 冻结的结算语义

1. `praxis-llm-gateway` 使用已验证的 Service Principal，在调用 Provider 前执行 Admit；Runtime 不直接访问 Usage。
2. Admit 从 Principal 派生 Tenant，只检查已经结算的 Account Consumption，不预测、不预留、也不提前扣减本次调用。
3. 本次调用允许越过额度；Settlement 更新账户后，下一次 Admit 才拒绝。
4. Admission 冻结 User、Runtime、Route、Connection、Protocol、Provider、Model、Pricing Revision，以及显式的 `Policy ID + Policy Revision + Account ID + Scope + Subject + Period`；绑定摘要不一致即冲突，Settlement Evidence 必须逐项精确匹配。
5. Provider 未返回可信 Usage 但请求已经到达 Provider 时，按冻结的最大输出 Token 上限计费；尚未到达 Provider 才允许可信零调用。
6. Account 更新、Invocation 和不可变 Ledger Entry 在同一事务中提交；Request ID 相同且 Evidence 相同是幂等重放，Evidence 不同稳定冲突。
7. Provider Cost Micros 与产品 Credit Units 是不同单位，不能复用字段或相互冒充。
8. Invocation 显式保存提交结算的 Gateway Application ID 和 Authorization Revision，不靠“只有一个调用者”的隐含假设追溯权威 Evidence。

## 第一阶段额度管理

- Policy 只支持 Tenant 与 User 两种 Scope，以及 UTC Daily/Monthly 两种周期；不接受 Organization、Workspace、Role 或 Model 的组合 Scope。
- Policy 的 `base_credit_units` 是新周期账户的基础额度。账户首次创建后冻结当前周期基础额度；Policy 修订只影响后续周期，当前周期必须通过管理员调整变更。
- 管理员调整是正负有符号的 `adjusted_credit_units`，可以增加额度，也可以把可用额度降到零；不得把基础额度与调整后的总额度降为负数。
- 每次调整同时原子更新 Account Revision、写入带 Actor/Authorization Revision/Reason 的不可变 Credit Adjustment，并追加 Ledger Entry。相同 Adjustment ID 与相同命令精确重放，不同命令稳定冲突。
- Policy Create/Update 与不可变 Policy Change 审计事实原子提交；重放必须同时匹配 Actor、Authorization Revision、命令摘要和结果状态。审计插入失败会回滚 Policy 写入，不能产生“策略已生效但成功审计丢失”的状态。
- 调整和 Policy 的 Tenant 均从已验证 Management Principal 派生，不接受请求体、Query 或 Header 自报 Tenant。所有写接口在静态能力之后执行数据库 Tenant+User+Endpoint 限流与 Identity 在线再授权，失败即关闭。
- 不存在 Reservation、Commit、Release、审批流或“预估后先扣减”状态机；当前调用越线后完成结算，下一次 Admit 才拒绝。

## 安全边界

- 只有 `praxis-llm-gateway` Service Principal 能执行 Admit/Settlement；Tenant、Application、Authorization Revision 和 Capability 来自认证上下文，不来自 Body、Query 或自定义 Tenant Header。
- Usage 不接收 Prompt、请求正文、模型输出、Tool Call/Result、Provider Token、Secret、账户余额、最终费用或 Runtime 自报价格。
- Evidence 只保存计量与路由事实；敏感正文不得进入数据库、日志、错误、Metrics、Trace 或 Audit。
- 内部 HTTP Adapter 拒绝浏览器 Origin/Cookie、转发身份 Header、请求自报 Tenant/User、重复 Authorization、非精确 JSON Content-Type/Accept、未知字段、重复 JSON Member、尾随 JSON 和超限 Body；Admit 只返回准入决定及后续结算必须绑定的 Admission Digest，Settlement 只返回收据标识，不返回 Account Binding、Token、费用或余额。
- 管理查询只接受唯一 Bearer Authorization，拒绝 Cookie、DPoP、Forwarded、自报 Tenant/User/Authorization Revision、请求 Body 和隐式 `HEAD`；Identity Access Bundle 必须未过期并与 Principal 的 Tenant、User、Authorization Revision 精确一致，Workflow Workload 不能冒充 Human 管理用户。
- Human 管理路由由共享 `managementhttp` 执行 Fail-closed 注册、Exact-Origin/Preflight、唯一 Bearer、Cookie/Forwarded/自报身份 Header 拒绝、Query/Body/Idempotency 边界和安全响应头；Bearer 请求夹带 Cookie 会直接拒绝。读请求只允许 `GET + Authorization`，写请求只允许 `POST + Authorization + Content-Type + Idempotency-Key` 且 Origin 必须存在；Usage 自己继续强制唯一 `Accept: application/json`。开发模式仅额外允许 Loopback HTTP Origin。Policy/Adjustment DTO 把 ID 声明为 `OpaqueID`，Scope/Period/Status 声明为封闭 `Enum`，Reason 声明为 `PlainText`；Strict JSON 拒绝未知/重复/尾随 JSON，Reason 拒绝控制字符和 Markup。Admit/Settlement Evidence、Provider Model 字符串和计量事实属于独立 Service 数据面，不进入管理字段/XSS 清洗。
- 所有管理端点在认证后使用数据库时间的 `tenant_id + user_id + endpoint_policy` 固定窗口限流。入口拒绝与认证后拒绝都只保存随机 Event ID、可选的 Principal Tenant/User/Authorization Revision、Endpoint Policy、Method、稳定 Reason、Origin Digest 和时间；Policy 成功审计只保存租户范围、策略结果、Actor、Authorization Revision 与不可逆摘要。两类审计均不保存 Token、Body、Payload、Secret、Credential、Cookie 或 Idempotency Key。
- Own/Tenant 是两个固定 Endpoint Policy 和两个独立应用用例。即便同一 Principal 同时拥有两项权限，访问 `/me/*` 仍只能生成 `tenant_id + subject_id` SQL Predicate，访问 `/tenant/*` 仍只能生成 Principal Tenant Predicate。
- Service 业务路由只信任本地 JWKS 验证的 Praxis Service Principal；不能用静态 Bearer Token、远程 verifier 凭据或 `X-Praxis-Tenant-ID` 恢复旧链路。
- SQLite 文件拒绝符号链接和宽权限，目录只允许 Owner 写入，数据库固定 `0600`；PostgreSQL/MySQL/TiDB DSN 不回显到错误。

## 代码边界

```text
backend/cmd/runtime                              进程入口
backend/internal/domain/usageledger              纯领域值、准入和精确计价规则
backend/internal/domain/usagemonitoring           有界租户事件事实和监控快照值
backend/internal/handlers/usageledger            用例与动作级端口
backend/internal/handlers/usagemonitoring         Domainry Monitoring Source Owner Provider
backend/internal/runtimebindings/usageledger     多方言 SQL 适配
backend/internal/composition/databasehost        唯一 DB Host、Dialect/Profile、迁移协调器
backend/internal/composition/identityclient      发布版 Identity SDK 全局绑定与权限目录对账
backend/internal/composition/serviceprincipal    Praxis Service Principal 本地 JWKS 验证与精确 Grant 映射
backend/internal/httpapi/usage                    健康检查、Human 管理查询与 Service 数据面
backend/internal/httpapi/usagemonitoring          同端口、Service Principal 限定的 Snapshot/Metrics
backend/internal/httpapi/frontendmodule           严格描述符、不可变 JS 与同端口安全响应头
backend/internal/composition                     唯一组合根
frontend                                         Usage 自有 React 模块、三语言、交互与合同测试
```

领域和 Handler 不依赖 HTTP、SQL、ORM 或具体 Driver。Handler 使用 `Admit`、`Settle`、`CreatePolicy`、`UpdatePolicy`、`AdjustCredits` 函数式用例和各自的 Typed Capability/Transaction 端口，不建立通用 Service/Manager/Repository 对象图；静态架构测试持续阻止这些依赖和对象图回流。组合根只打开一个 Host Database，并在服务 Ready 前完成归属迁移和新 SQL Store 初始化。

## 数据库配置

- `DATABASE_DRIVER=postgres`
- `DATABASE_DSN`：必填 PostgreSQL DSN。
- `DATABASE_SCHEMA`：可选 PostgreSQL schema，默认 `public`。
- `PRAXIS_LLM_USAGE_BIND_HOST`：监听地址，默认 `0.0.0.0`。
- `PRAXIS_LLM_USAGE_MANAGEMENT_ENABLED`：`true|false`，默认 `false`；开启 Human 管理查询，不创建第二个端口。
- `PRAXIS_LLM_USAGE_MANAGEMENT_ALLOWED_ORIGINS`：逗号分隔精确 Origin 白名单；管理面启用时必须非空且全部合法，否则拒绝启动。无 Origin 的服务端 GET 仍可用，浏览器写请求始终要求白名单 Origin。
- `PRAXIS_LLM_USAGE_DEVELOPMENT`：`true|false`，默认 `false`；只用于允许 Loopback HTTP Identity Endpoint 与管理 Origin。
- `PRAXIS_IDENTITY_RUNTIME_ISSUER`：Praxis Service Principal 的精确签发者。
- `PRAXIS_IDENTITY_TRUST_BUNDLE_FILE`：Identity `/praxis/.well-known/jwks.json` 的只读绝对路径；文件必须通过安全文件边界加载并由部署系统原子轮换。
- `IDENTITY_ENDPOINT`、`IDENTITY_ISSUER`、`PRAXIS_IDENTITY_CATALOG_TENANT_ID` 以及 `IDENTITY_BROWSER_APPLICATION_CREDENTIAL` 或 `IDENTITY_BROWSER_APPLICATION_CREDENTIAL_FILE` 二选一：管理查询启用时必填。Browser Application Credential 只用于服务端建立全局 Identity Application Binding，不授予 Tenant 业务权限；每次 Human 管理请求仍从已验证 Principal 派生 Tenant、User、Capability 和 Authorization Revision。
- `IDENTITY_SERVICE_ACCESS_TOKEN` 与 `IDENTITY_TENANT_ID` 是已退役的危险配置；任一非空都会让 Usage 拒绝启动，不能用静态 Service Token 或固定 Tenant 恢复旧调用路径。

开发和部署只通过 PostgreSQL 启动，连接配置属于组合根。

## 多数据库验证

`scripts/test-databases.sh` 会用本次运行唯一命名的 Docker 网络和容器、Loopback 随机端口及仅供集成测试的临时凭据，运行 PostgreSQL 16.16、MySQL 8.4.13 和 TiDB 8.5.8 的同一 `TestExternalDatabaseUsageLedgerContract`。合同覆盖迁移重放、Tenant-local Request ID、跨 Tenant Settlement 拒绝、当前请求越线结算后下一次 Admit 拒绝、并发精确 Settlement 重放只扣减一次、Credit Adjustment 精确重放、Policy 成功变更审计、Management 限流，以及 Own/Tenant 的余额、Invocation、Ledger 与 Policy Keyset Pagination。

TiDB 使用 Praxis-local Profile 按其真实事务能力启动写事务，不请求或跳过不受支持的 `SERIALIZABLE`。Settlement 先锁定 Tenant-scoped Admission 作为请求串行化锚点，并对数据库序列化/唯一冲突执行有界整事务重试；业务 Evidence 冲突仍稳定拒绝。索引的 `IF NOT EXISTS` 能力由数据库 Profile 决定，不在业务 Schema 中写死 MySQL 不支持的语法。

### 额度预警

部署管理员通过环境变量 `PRAXIS_LLM_USAGE_QUOTA_WEBHOOKS` 设置按租户隔离的 HTTPS 接收地址，格式为 `{"tenant-a":"https://hooks.example.org/quota"}`。Compose 从同名环境变量读取，Helm 从可选 Secret `praxis-usage-quota-webhooks` 的 `tenants.json` 键读取。配置按密钥管理，变更后重启服务。未配置的组织不能开启预警。

在额度策略中填写 `80,100` 可开启两档通知，留空关闭。阈值更改在下一次结算时生效。按当前周期账户的基础额度加调整额计算，达到或超过阈值即在结算事务中记录事件。已入队通知会继续投递。每个账户每周期每档一次，周期更换后使用新的账户 ID。

接收方按 POST JSON 中的 `event_id`（同 `Idempotency-Key`）去重，返回 2xx 确认。投递超时为 8 秒，不跟随重定向。失败后按 1、2、4 分钟依次退避，最长间隔 64 分钟。若接收成功但确认丢失，可能收到同一事件的重试。日志只记录失败事件 ID。

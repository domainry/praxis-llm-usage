import { usageAudience, type PraxisUsageHost, type UsageScope } from "./contracts";

export interface UsageRange {
  fromMs: number;
  toMs: number;
}

export interface UsageBalance {
  accountCount: number;
  baseCreditUnits: number;
  adjustedCreditUnits: number;
  availableCreditUnits: number;
  consumedCreditUnits: number;
  remainingCreditUnits: number;
}

export interface UsageAggregate {
  invocationCount: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  chargedCreditUnits: number;
  providerCostMicros?: number;
}

export interface Point {key:string;tokens:number;usd_micros:number;cny_micros:number}
export type UsageAnalysis=Record<"days"|"models"|"members"|"departments"|"providers",Point[]>
export interface UsageOverview {
 analysis?:UsageAnalysis;
  scope: UsageScope;
  range: UsageRange;
  balance: UsageBalance;
  usage: UsageAggregate;
}

export interface TokenUsage {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
}

export interface UsageInvocation {
  invocationId: string;
  requestId: string;
  userId?: string;
  currency?: "USD" | "CNY";
  organizationId?: string;
  routeKey: string;
  protocol: string;
  provider: string;
  providerModel: string;
  outcome: string;
  reachedProvider: boolean;
  usageSource: string;
  usageTrusted: boolean;
  tokens: TokenUsage;
  chargedCreditUnits: number;
  providerCostMicros?: number;
  occurredAtMs: number;
  recordedAtMs: number;
}

export interface UsageLedgerEntry {
  entryId: string;
  accountId: string;
  referenceId: string;
  entryType: string;
  creditDeltaUnits: number;
  consumedAfterUnits: number;
  remainingAfterUnits: number;
  createdAtMs: number;
}

export interface CursorPage<T> {
  items: T[];
  nextCursor?: string;
}

export type PolicyScopeType = "tenant" | "organization" | "role" | "user";

export interface UsagePolicy {
	policyId: string;
	scopeType: PolicyScopeType;
	subjectId?: string;
	period: "daily" | "monthly";
	alertThresholds?: string;
	baseCreditUnits: number;
	status: "active" | "disabled";
	revision: number;
}

export interface CreatePolicyInput {
	policyId: string;
	scopeType: PolicyScopeType;
	subjectId: string;
	period: "daily" | "monthly";
	alertThresholds?: string;
	baseCreditUnits: number;
}

export interface UpdatePolicyInput {
	policyId: string;
	expectedRevision: number;
	alertThresholds?: string;
	baseCreditUnits: number;
	status: "active" | "disabled";
}

export interface AdjustCreditsInput {
	adjustmentId: string;
	policyId: string;
	creditDeltaUnits: number;
	reason: string;
}

export class ApiFailure extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(code);
    this.name = "ApiFailure";
  }
}

const basePath = "/api/usage-management/v1";
const identifier = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/;
const cursorPattern = /^[A-Za-z0-9_-]{1,2048}$/;
const maximumPageSize = 200;

export async function getUsageOverview(
  host: PraxisUsageHost,
  scope: UsageScope,
  range: UsageRange,
  signal?: AbortSignal,
): Promise<UsageOverview> {
  const response = await requestUsage(host, scope, "overview", range, undefined, signal);
  return parseOverview(await responseJSON(response), scope, range);
}

export async function listUsageInvocations(
  host: PraxisUsageHost,
  scope: UsageScope,
  range: UsageRange,
  cursor?: string,
  signal?: AbortSignal,
  limit = 20,
): Promise<CursorPage<UsageInvocation>> {
  const response = await requestUsage(host, scope, "invocations", range, cursor, signal, limit);
  return parseInvocationPage(await responseJSON(response), scope);
}

export async function listUsageLedger(
  host: PraxisUsageHost,
  scope: UsageScope,
  range: UsageRange,
  cursor?: string,
  signal?: AbortSignal,
  limit = 20,
): Promise<CursorPage<UsageLedgerEntry>> {
  const response = await requestUsage(host, scope, "ledger", range, cursor, signal, limit);
  return parseLedgerPage(await responseJSON(response), scope);
}

export async function listUsagePolicies(
  host: PraxisUsageHost,
  cursor?: string,
  signal?: AbortSignal,
  limit = 20,
): Promise<CursorPage<UsagePolicy>> {
  if (cursor !== undefined && !cursorPattern.test(cursor)) throw new ApiFailure(400, "invalid_query");
  if (!positiveSafeInteger(limit) || limit > maximumPageSize) throw new ApiFailure(400, "invalid_query");
  const query = new URLSearchParams({ limit: String(limit) });
  if (cursor) query.set("cursor", cursor);
  const response = await host.request({
    audience: usageAudience,
    path: `${basePath}/tenant/policies?${query.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal },
  });
  return parsePolicyPage(await responseJSON(response));
}

export function createUsagePolicy(host: PraxisUsageHost, input: CreatePolicyInput, signal?: AbortSignal): Promise<UsagePolicy> {
  return writeUsagePolicy(host, "/tenant/policies/create", input.policyId, {
    policy_id: input.policyId,
    scope_type: input.scopeType,
    subject_id: input.scopeType === "tenant" ? "" : input.subjectId,
    period: input.period,
    base_credit_units: input.baseCreditUnits,
    ...(input.alertThresholds ? { alert_thresholds: input.alertThresholds } : {}),
  }, signal);
}

export function updateUsagePolicy(host: PraxisUsageHost, input: UpdatePolicyInput, signal?: AbortSignal): Promise<UsagePolicy> {
  return writeUsagePolicy(host, "/tenant/policies/update", `${input.policyId}:revision:${input.expectedRevision}`, {
    policy_id: input.policyId,
    base_credit_units: input.baseCreditUnits,
    ...(input.alertThresholds ? { alert_thresholds: input.alertThresholds } : {}),
    status: input.status,
  }, signal, input.expectedRevision);
}

export async function adjustUsageCredits(host: PraxisUsageHost, input: AdjustCreditsInput, signal?: AbortSignal): Promise<void> {
  const response = await writeUsageCommand(host, "/tenant/credit-adjustments", input.adjustmentId, {
    adjustment_id: input.adjustmentId,
    policy_id: input.policyId,
    credit_delta_units: input.creditDeltaUnits,
    reason: input.reason,
  }, signal);
  await responseJSON(response);
}

export interface TopupRequest {
  policyId?:string;
  requestId: string;
  tenantId: string;
  requesterId: string;
  scopeType: PolicyScopeType;
  subjectId: string;
  targetPeriod: string;
  requestedDeltaUnits: number;
  reason: string;
  status: string;
  reviewerId?: string;
  reviewNote?: string;
  createdAtMs: number;
  reviewedAtMs?: number;
  creditedAtMs?: number;
}

export interface TopupPage {
  items: TopupRequest[];
  total: number;
  page: number;
  pageSize: number;
}

export async function listTopupRequests(
  host: PraxisUsageHost,
  options: { page?: number; pageSize?: number; status?: string; scope?: "own" | "tenant" } = {},
  signal?: AbortSignal,
): Promise<TopupPage> {
  const query = new URLSearchParams();
  query.set("page", String(options.page ?? 1));
  query.set("page_size", String(options.pageSize ?? 20));
  if (options.status) query.set("status", options.status);
  if (options.scope) query.set("scope", options.scope);
  const response = await host.request({
    audience: usageAudience,
    path: `${basePath}/topup-requests?${query.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal },
  });
  const data = await responseJSON(response) as Record<string, unknown>;
  const rawItems = Array.isArray(data.items) ? data.items : [];
  return {
    items: rawItems.map((raw) => {
      const r = raw as Record<string, unknown>;
      return {
        policyId: String(r.policy_id??""),
        requestId: String(r.request_id ?? ""),
        tenantId: String(r.tenant_id ?? ""),
        requesterId: String(r.requester_id ?? ""),
        scopeType: (String(r.scope_type ?? "user") as PolicyScopeType),
        subjectId: String(r.subject_id ?? ""),
        targetPeriod: String(r.target_period ?? ""),
        requestedDeltaUnits: Number(r.requested_delta_units ?? 0),
        reason: String(r.reason ?? ""),
        status: String(r.status ?? "pending"),
        reviewerId: r.reviewer_id ? String(r.reviewer_id) : undefined,
        reviewNote: r.review_note ? String(r.review_note) : undefined,
        createdAtMs: Number(r.created_at_ms ?? 0),
        reviewedAtMs: r.reviewed_at_ms ? Number(r.reviewed_at_ms) : undefined,
        creditedAtMs: r.credited_at_ms ? Number(r.credited_at_ms) : undefined,
      };
    }),
    total: Number(data.total ?? 0),
    page: Number(data.page ?? 1),
    pageSize: Number(data.page_size ?? 20),
  };
}

export async function createTopupRequest(
  host: PraxisUsageHost,
  input: { scopeType: PolicyScopeType; subjectId: string; targetPeriod: string; requestedDeltaUnits: number; reason: string },
  signal?: AbortSignal,
): Promise<void> {
  const response = await host.request({
    audience: usageAudience,
    path: `${basePath}/topup-requests`,
    init: {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        scope_type: input.scopeType,
        subject_id: input.subjectId,
        target_period: input.targetPeriod,
        requested_delta_units: input.requestedDeltaUnits,
        reason: input.reason,
      }),
      signal,
    },
  });
  await responseJSON(response);
}

function requestUsage(
  host: PraxisUsageHost,
  scope: UsageScope,
  resource: "overview" | "invocations" | "ledger",
  range: UsageRange,
  cursor?: string,
  signal?: AbortSignal,
  limit = 20,
): Promise<Response> {
  assertRange(range);
  if (cursor !== undefined && !cursorPattern.test(cursor)) throw new ApiFailure(400, "invalid_query");
  const query = new URLSearchParams({ from_ms: String(range.fromMs), to_ms: String(range.toMs) });
  if (resource !== "overview") {
    if (!positiveSafeInteger(limit) || limit > maximumPageSize) throw new ApiFailure(400, "invalid_query");
    query.set("limit", String(limit));
    if (cursor) query.set("cursor", cursor);
  }
  const segment = scope === "own" ? "me" : "tenant";
  return host.request({
    audience: usageAudience,
    path: `${basePath}/${segment}/${resource}?${query.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal },
  });
}

async function writeUsagePolicy(
  host: PraxisUsageHost,
  path: string,
  idempotencyKey: string,
  body: Record<string, unknown>,
  signal?: AbortSignal,
  expectedRevision?: number,
): Promise<UsagePolicy> {
  const response = await writeUsageCommand(host, path, idempotencyKey, body, signal, expectedRevision);
  const value = await responseJSON(response);
  const revision = responseRevision(response);
  const policy = parsePolicy(value, true);
  if (policy.revision !== revision) invalidResponse();
  return policy;
}

function writeUsageCommand(
  host: PraxisUsageHost,
  path: string,
  idempotencyKey: string,
  body: Record<string, unknown>,
  signal?: AbortSignal,
  expectedRevision?: number,
): Promise<Response> {
  if (!validIdentity(idempotencyKey) || expectedRevision !== undefined && !positiveSafeInteger(expectedRevision)) throw new ApiFailure(400, "invalid_request");
  return host.request({
    audience: usageAudience,
    path: `${basePath}${path}`,
    init: {
      method: "POST",
      headers: {
        Accept: "application/json", "Content-Type": "application/json", "Idempotency-Key": idempotencyKey,
        ...(expectedRevision === undefined ? {} : { "If-Match": `"${expectedRevision}"` }),
      },
      body: JSON.stringify(body),
      signal,
    },
  });
}

function responseRevision(response: Response): number {
	const raw = response.headers.get("ETag");
	if (raw === null || !/^"[1-9][0-9]*"$/.test(raw)) invalidResponse();
	const token = raw.slice(1, -1);
	const revision = Number(token);
	if (!positiveSafeInteger(revision) || String(revision) !== token) invalidResponse();
	return revision;
}

function parsePolicyPage(value: unknown): CursorPage<UsagePolicy> {
	if (!isRecord(value) || !(exactKeys(value, ["items"]) || exactKeys(value, ["items", "next_cursor"])) ||
		!Array.isArray(value.items) || value.items.length > maximumPageSize ||
		("next_cursor" in value && (typeof value.next_cursor !== "string" || !cursorPattern.test(value.next_cursor)))) invalidResponse();
	return {
		items: value.items.map((item) => parsePolicy(item, false)),
		...(typeof value.next_cursor === "string" ? { nextCursor: value.next_cursor } : {}),
	};
}

export function validAlerts(value: string) {
  if (!value) return true;
  const parts = value.split(",");
  return parts.length <= 8 && parts.every((part,i) => /^([1-9][0-9]?|100)$/.test(part) && (i===0 || Number(part)>Number(parts[i-1])));
}

function parsePolicy(value: unknown, writeResponse: boolean): UsagePolicy {
	if (!isRecord(value)) invalidResponse();
	const needsSubject = value.scope_type === "user" || value.scope_type === "organization" || value.scope_type === "role";
	const keys = ["policy_id", "scope_type", ...(needsSubject ? ["subject_id"] : []), "period", "base_credit_units", "status", "revision", ...("alert_thresholds" in value ? ["alert_thresholds"] : []), ...(writeResponse ? ["replayed"] : [])];
	if (!exactKeys(value, keys) || !validIdentity(value.policy_id) ||
        ("alert_thresholds" in value && (typeof value.alert_thresholds !== "string" || !validAlerts(value.alert_thresholds))) ||
		(value.scope_type !== "tenant" && value.scope_type !== "organization" && value.scope_type !== "role" && value.scope_type !== "user") ||
		(needsSubject && !validIdentity(value.subject_id)) ||
		(value.period !== "daily" && value.period !== "monthly") || !nonNegativeSafeInteger(value.base_credit_units) || value.base_credit_units < 1 ||
		(value.status !== "active" && value.status !== "disabled") || !nonNegativeSafeInteger(value.revision) || value.revision < 1 ||
		(writeResponse && typeof value.replayed !== "boolean")) invalidResponse();
	return {
		policyId: value.policy_id as string,
		scopeType: value.scope_type as PolicyScopeType,
		...(needsSubject ? { subjectId: value.subject_id as string } : {}),
		period: value.period as "daily" | "monthly",
		baseCreditUnits: value.base_credit_units as number,
        ...(value.alert_thresholds ? {alertThresholds:value.alert_thresholds as string} : {}),
		status: value.status as "active" | "disabled",
		revision: value.revision as number,
	};
}

export function parseOverview(value: unknown, expectedScope: UsageScope, expectedRange: UsageRange): UsageOverview {
  const withReport=expectedScope==="tenant"&&isRecord(value)&&"analysis" in value
  if (!isRecord(value) || !exactKeys(value, ["scope", "from_ms", "to_ms", "balance", "usage",...(withReport?["analysis"]:[])]) || value.scope !== expectedScope ||
      value.from_ms !== expectedRange.fromMs || value.to_ms !== expectedRange.toMs || !isRecord(value.balance) || !isRecord(value.usage) ||
      !exactKeys(value.balance, ["account_count", "base_credit_units", "adjusted_credit_units", "available_credit_units", "consumed_credit_units", "remaining_credit_units"])) {
    invalidResponse();
  }
  const usageKeys = expectedScope === "tenant"&&!withReport
    ? ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units", "provider_cost_micros"]
    : ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units"];
  if (!exactKeys(value.usage, usageKeys)) invalidResponse();
  const balanceValues = [
    value.balance.account_count, value.balance.base_credit_units, value.balance.adjusted_credit_units,
    value.balance.available_credit_units, value.balance.consumed_credit_units, value.balance.remaining_credit_units,
  ];
  const usageValues = [
    value.usage.invocation_count, value.usage.input_tokens, value.usage.output_tokens,
    value.usage.cache_read_tokens, value.usage.cache_write_tokens, value.usage.charged_credit_units,
  ];
  if (!balanceValues.every(nonNegativeSafeInteger) || !usageValues.every(nonNegativeSafeInteger) ||
      !Number.isSafeInteger(usageValues.map(Number).reduce((total, item) => total + item, 0)) ||
      expectedScope === "tenant"&&!withReport && !nonNegativeSafeInteger(value.usage.provider_cost_micros)) invalidResponse();
  return {
    scope: expectedScope,
    range: expectedRange,
    ...(withReport?{analysis:parseAnalysis(value.analysis,expectedRange,usageValues.slice(1,5).reduce<number>((n,v)=>n+Number(v),0))}:{}),
    balance: {
      accountCount: value.balance.account_count as number,
      baseCreditUnits: value.balance.base_credit_units as number,
      adjustedCreditUnits: value.balance.adjusted_credit_units as number,
      availableCreditUnits: value.balance.available_credit_units as number,
      consumedCreditUnits: value.balance.consumed_credit_units as number,
      remainingCreditUnits: value.balance.remaining_credit_units as number,
    },
    usage: {
      invocationCount: value.usage.invocation_count as number,
      inputTokens: value.usage.input_tokens as number,
      outputTokens: value.usage.output_tokens as number,
      cacheReadTokens: value.usage.cache_read_tokens as number,
      cacheWriteTokens: value.usage.cache_write_tokens as number,
      chargedCreditUnits: value.usage.charged_credit_units as number,
      ...(expectedScope === "tenant"&&!withReport ? { providerCostMicros: value.usage.provider_cost_micros as number } : {}),
    },
  };
}

export function parseInvocationPage(value: unknown, expectedScope: UsageScope): CursorPage<UsageInvocation> {
  const page = parsePageEnvelope(value, expectedScope);
  return { items: page.items.map((item) => parseInvocation(item, expectedScope)), ...(page.nextCursor ? { nextCursor: page.nextCursor } : {}) };
}

export function parseLedgerPage(value: unknown, expectedScope: UsageScope): CursorPage<UsageLedgerEntry> {
  const page = parsePageEnvelope(value, expectedScope);
  return { items: page.items.map(parseLedgerEntry), ...(page.nextCursor ? { nextCursor: page.nextCursor } : {}) };
}

function parseInvocation(value: unknown, scope: UsageScope): UsageInvocation {
  if (!isRecord(value)) invalidResponse();
  const keys = [
    "invocation_id", "request_id", ...(scope === "tenant" ? ["user_id"] : []), "route_key", "protocol", "provider",
    "provider_model", "outcome", "reached_provider", "usage_source", "usage_trusted", "tokens", "charged_credit_units",
    ...(scope === "tenant" ? ["provider_cost_micros", "currency", "organization_id"] : []), "occurred_at_ms", "recorded_at_ms",
  ];
  if (!exactKeys(value, keys) || !isRecord(value.tokens) || !exactKeys(value.tokens, ["input", "output", "cache_read", "cache_write"]) ||
      ![value.invocation_id, value.request_id, value.route_key, value.protocol, value.provider, value.provider_model, value.outcome, value.usage_source].every(validIdentity) ||
      scope === "tenant" && (!validIdentity(value.user_id) || (value.currency !== "USD" && value.currency !== "CNY") || (value.organization_id !== "" && !validIdentity(value.organization_id))) || typeof value.reached_provider !== "boolean" || typeof value.usage_trusted !== "boolean" ||
      ![value.tokens.input, value.tokens.output, value.tokens.cache_read, value.tokens.cache_write, value.charged_credit_units].every(nonNegativeSafeInteger) ||
      !Number.isSafeInteger([value.tokens.input, value.tokens.output, value.tokens.cache_read, value.tokens.cache_write].map(Number).reduce((total, item) => total + item, 0)) ||
      scope === "tenant" && !nonNegativeSafeInteger(value.provider_cost_micros) || !validMillis(value.occurred_at_ms) || !validMillis(value.recorded_at_ms)) {
    invalidResponse();
  }
  return {
    invocationId: value.invocation_id as string,
    requestId: value.request_id as string,
    ...(scope === "tenant" ? { userId: value.user_id as string, currency: value.currency as "USD" | "CNY", organizationId: value.organization_id as string } : {}),
    routeKey: value.route_key as string,
    protocol: value.protocol as string,
    provider: value.provider as string,
    providerModel: value.provider_model as string,
    outcome: value.outcome as string,
    reachedProvider: value.reached_provider as boolean,
    usageSource: value.usage_source as string,
    usageTrusted: value.usage_trusted as boolean,
    tokens: {
      input: value.tokens.input as number,
      output: value.tokens.output as number,
      cacheRead: value.tokens.cache_read as number,
      cacheWrite: value.tokens.cache_write as number,
    },
    chargedCreditUnits: value.charged_credit_units as number,
    ...(scope === "tenant" ? { providerCostMicros: value.provider_cost_micros as number } : {}),
    occurredAtMs: value.occurred_at_ms as number,
    recordedAtMs: value.recorded_at_ms as number,
  };
}

function parseLedgerEntry(value: unknown): UsageLedgerEntry {
  if (!isRecord(value) || !exactKeys(value, [
    "entry_id", "account_id", "reference_id", "entry_type", "credit_delta_units", "consumed_after_units", "remaining_after_units", "created_at_ms",
  ]) || ![value.entry_id, value.account_id, value.reference_id, value.entry_type].every(validIdentity) ||
      !safeInteger(value.credit_delta_units) || !nonNegativeSafeInteger(value.consumed_after_units) ||
      !safeInteger(value.remaining_after_units) || !validMillis(value.created_at_ms)) invalidResponse();
  return {
    entryId: value.entry_id as string,
    accountId: value.account_id as string,
    referenceId: value.reference_id as string,
    entryType: value.entry_type as string,
    creditDeltaUnits: value.credit_delta_units as number,
    consumedAfterUnits: value.consumed_after_units as number,
    remainingAfterUnits: value.remaining_after_units as number,
    createdAtMs: value.created_at_ms as number,
  };
}

function parsePageEnvelope(value: unknown, scope: UsageScope): { items: unknown[]; nextCursor?: string } {
  if (!isRecord(value) || !(exactKeys(value, ["scope", "items"]) || exactKeys(value, ["scope", "items", "next_cursor"])) ||
      value.scope !== scope || !Array.isArray(value.items) || value.items.length > maximumPageSize ||
      ("next_cursor" in value && (typeof value.next_cursor !== "string" || !cursorPattern.test(value.next_cursor)))) invalidResponse();
  return { items: value.items, ...(typeof value.next_cursor === "string" ? { nextCursor: value.next_cursor } : {}) };
}

async function responseJSON(response: Response): Promise<unknown> {
  if (!response.ok) throw await failureFrom(response);
  if (mediaType(response) !== "application/json") throw new ApiFailure(502, "invalid_response");
  const text = await readLimitedText(response, 256 * 1024);
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new ApiFailure(502, "invalid_response");
  }
}

async function failureFrom(response: Response): Promise<ApiFailure> {
  let code = "request_failed";
  try {
    if (mediaType(response) === "application/json") {
      const value = JSON.parse(await readLimitedText(response, 8 * 1024)) as unknown;
      if (isRecord(value) && exactKeys(value, ["code"]) && validErrorCode(value.code)) code = value.code;
    }
  } catch {
    // Dependency details are intentionally collapsed to a stable local failure.
  }
  return new ApiFailure(response.status, code);
}

async function readLimitedText(response: Response, limit: number): Promise<string> {
  const declaredLength = Number(response.headers.get("Content-Length"));
  if (Number.isFinite(declaredLength) && declaredLength > limit) throw new ApiFailure(502, "response_too_large");
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let length = 0;
  let result = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > limit) {
      await reader.cancel();
      throw new ApiFailure(502, "response_too_large");
    }
    result += decoder.decode(value, { stream: true });
  }
  return result + decoder.decode();
}

function mediaType(response: Response): string {
  return response.headers.get("Content-Type")?.split(";", 1)[0]?.trim().toLowerCase() ?? "";
}

function assertRange(value: UsageRange): void {
  const maximum = 366 * 24 * 60 * 60 * 1000;
  if (!validMillis(value.fromMs) || !validMillis(value.toMs) || value.toMs <= value.fromMs || value.toMs - value.fromMs > maximum) {
    throw new ApiFailure(400, "invalid_query");
  }
}

function exactKeys(value: Record<string, unknown>, expected: readonly string[]): boolean {
  const keys = Object.keys(value);
  return keys.length === expected.length && expected.every((key) => Object.prototype.hasOwnProperty.call(value, key));
}

function validIdentity(value: unknown): value is string {
  return typeof value === "string" && identifier.test(value);
}

function validErrorCode(value: unknown): value is string {
  return typeof value === "string" && /^[a-z][a-z0-9_.:-]{0,127}$/.test(value);
}

function safeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value);
}

function nonNegativeSafeInteger(value: unknown): value is number {
  return safeInteger(value) && value >= 0;
}

function positiveSafeInteger(value: unknown): value is number {
	return nonNegativeSafeInteger(value) && value > 0;
}

function validMillis(value: unknown): value is number {
  return nonNegativeSafeInteger(value) && value > 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function invalidResponse(): never {
  throw new ApiFailure(502, "invalid_response");
}

export interface ZeroUsageAccountRow {
  userId: string;
  displayName?: string;
  matchedScope: string;
  matchedPolicyId: string;
  effectiveCredits: number;
  adjustedCredits: number;
  usedCredits: number;
  remainingCredits: number;
  invocationCount: number;
}

export async function listZeroUsageAccounts(
  host: PraxisUsageHost,
  period = "monthly",
  signal?: AbortSignal,
  scope: UsageScope = "own",
): Promise<ZeroUsageAccountRow[]> {
  const response = await host.request({
    audience: usageAudience,
    path: `${basePath}/zero-usage-accounts?period=${encodeURIComponent(period)}&scope=${scope}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal },
  });
  const data = (await responseJSON(response)) as Record<string, unknown>;
  const items = Array.isArray(data.items) ? data.items : [];
  return items.map((raw) => {
    const r = raw as Record<string, unknown>;
    return {
      userId: String(r.user_id ?? ""),
      displayName: r.display_name ? String(r.display_name) : undefined,
      matchedScope: String(r.matched_scope ?? ""),
      matchedPolicyId: String(r.matched_policy_id ?? ""),
      effectiveCredits: Number(r.effective_credits ?? 0),
      adjustedCredits: Number(r.adjusted_credits ?? 0),
      usedCredits: Number(r.used_credits ?? 0),
      remainingCredits: Number(r.remaining_credits ?? 0),
      invocationCount: Number(r.invocation_count ?? 0),
    };
  });
}

function parseAnalysis(value:unknown,range:UsageRange,total:number):UsageAnalysis{
 if(!isRecord(value)||!exactKeys(value,["days","models","members","departments","providers"]))invalidResponse()
 const first=Math.floor(range.fromMs/86400000),length=Math.ceil(range.toMs/86400000)-first
 function points(raw:unknown,key:keyof UsageAnalysis){
 if(!Array.isArray(raw)||(key==="days"?raw.length!==length:key!=="providers" && raw.length>10))invalidResponse()
 const seen=new Set<string>()
 let prior=Number.MAX_SAFE_INTEGER
 const items=raw.map((p,i)=>{
 if(!isRecord(p)||!exactKeys(p,["key","tokens","usd_micros","cny_micros"])||
 !(validIdentity(p.key)||key==="departments"&&p.key==="")||seen.has(p.key)||
 !nonNegativeSafeInteger(p.tokens)||!nonNegativeSafeInteger(p.usd_micros)||!nonNegativeSafeInteger(p.cny_micros))invalidResponse()
 if(key==="days"?p.key!==new Date((first+i)*86400000).toISOString().slice(0,10):key!=="providers" && p.tokens>prior)invalidResponse()
 prior=p.tokens;seen.add(p.key)
 return {key:p.key,tokens:p.tokens,usd_micros:p.usd_micros,cny_micros:p.cny_micros}
 })
 for(const metric of ["tokens","usd_micros","cny_micros"] as const){
 const sum=items.reduce((n,p)=>n+p[metric],0)
 if(!Number.isSafeInteger(sum)||metric==="tokens"&&(key==="days"?sum!==total:sum>total))invalidResponse()
 }
 return items
 }
 return {providers:points(value.providers,"providers"),days:points(value.days,"days"),models:points(value.models,"models"),members:points(value.members,"members"),departments:points(value.departments,"departments")}
}

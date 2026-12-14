import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	createUsagePolicy,
	listUsageInvocations,
  parseInvocationPage,
  parseLedgerPage,
  parseOverview,
	updateUsagePolicy,
  type UsageRange,
} from "./project-client";
import type { PraxisUsageHost } from "./contracts";

const range: UsageRange = { fromMs: 1_796_000_000_000, toMs: 1_796_086_400_000 };
const balance = {
  account_count: 1,
  base_credit_units: 10_000,
  adjusted_credit_units: 0,
  available_credit_units: 10_000,
  consumed_credit_units: 1_200,
  remaining_credit_units: 8_800,
};
const usage = {
  invocation_count: 2,
  input_tokens: 100,
  output_tokens: 50,
  cache_read_tokens: 25,
  cache_write_tokens: 10,
  charged_credit_units: 1_200,
};
const invocation = {
  invocation_id: "invocation-a",
  request_id: "request-a",
  route_key: "route-a",
  protocol: "openai_responses",
  provider: "openai",
  provider_model: "gpt-5",
  outcome: "completed",
  reached_provider: true,
  usage_source: "provider_response",
  usage_trusted: true,
  tokens: { input: 100, output: 50, cache_read: 25, cache_write: 10 },
  charged_credit_units: 1_200,
  occurred_at_ms: 1_796_050_000_000,
  recorded_at_ms: 1_796_050_000_100,
};
const ledger = {
  entry_id: "entry-a",
  account_id: "account-a",
  reference_id: "invocation-a",
  entry_type: "usage",
  credit_delta_units: -1_200,
  consumed_after_units: 1_200,
  remaining_after_units: 8_800,
  created_at_ms: 1_796_050_000_100,
};

describe("Usage management response boundary", () => {
  it("keeps own and tenant projections structurally separate", () => {
    const own = parseOverview({ scope: "own", from_ms: range.fromMs, to_ms: range.toMs, balance, usage }, "own", range);
    assert.equal(own.usage.providerCostMicros, undefined);
    const tenant = parseOverview({
      scope: "tenant",
      from_ms: range.fromMs,
      to_ms: range.toMs,
      balance,
      usage: { ...usage, provider_cost_micros: 42 },
    }, "tenant", range);
    assert.equal(tenant.usage.providerCostMicros, 42);

    assert.throws(() => parseOverview({
      scope: "own",
      from_ms: range.fromMs,
      to_ms: range.toMs,
      balance,
      usage: { ...usage, provider_cost_micros: 42 },
    }, "own", range), /invalid_response/);
    assert.throws(() => parseOverview({ scope: "tenant", from_ms: range.fromMs, to_ms: range.toMs, balance, usage }, "tenant", range), /invalid_response/);
  });

  it("rejects cross-scope fields, unknown fields, unsafe integers, and malformed cursors", () => {
    assert.throws(() => parseInvocationPage({ scope: "own", items: [{ ...invocation, user_id: "user-a" }] }, "own"), /invalid_response/);
    assert.throws(() => parseInvocationPage({ scope: "tenant", items: [{ ...invocation, provider_cost_micros: 42 }] }, "tenant"), /invalid_response/);
    assert.throws(() => parseInvocationPage({
      scope: "tenant",
      items: [{ ...invocation, user_id: "user-a", provider_cost_micros: 42, tenant_id: "tenant-a" }],
    }, "tenant"), /invalid_response/);
    assert.throws(() => parseInvocationPage({ scope: "own", items: [{ ...invocation, charged_credit_units: Number.MAX_SAFE_INTEGER + 1 }] }, "own"), /invalid_response/);
    assert.throws(() => parseLedgerPage({ scope: "own", items: [ledger], next_cursor: "not a cursor" }, "own"), /invalid_response/);
    assert.throws(() => parseLedgerPage({ scope: "tenant", items: [ledger], next_cursor: "cursor.valid" }, "own"), /invalid_response/);
  });

  it("builds only fixed-scope GET requests without tenant or user selectors", async () => {
    let captured: Parameters<PraxisUsageHost["request"]>[0] | undefined;
    const host: PraxisUsageHost = {
      locale: "en-US",
      hasCapability: () => true,
      async request(input) {
        captured = input;
        return new Response(JSON.stringify({ scope: "own", items: [invocation] }), { status: 200, headers: { "Content-Type": "application/json" } });
      },
    };
    const result = await listUsageInvocations(host, "own", range);
    assert.equal(result.items.length, 1);
    assert.equal(captured?.audience, "praxis-llm-usage");
    assert.equal(captured?.init?.method, "GET");
    assert.match(captured?.path ?? "", /^\/api\/usage-management\/v1\/me\/invocations\?/);
    assert.equal((captured?.path ?? "").includes("tenant"), false);
    assert.equal((captured?.path ?? "").includes("user_id"), false);
  });

	it("submits policy writes with a command-bound idempotency key and no tenant selector", async () => {
		let captured: Parameters<PraxisUsageHost["request"]>[0] | undefined;
		const host: PraxisUsageHost = {
			locale: "en-US",
			hasCapability: () => true,
			async request(input) {
				captured = input;
				return new Response(JSON.stringify({
					policy_id: "policy-a", scope_type: "tenant", period: "monthly",
					base_credit_units: 100, status: "active", revision: 1, replayed: false,
				}), { status: 201, headers: { "Content-Type": "application/json", ETag: `"1"` } });
			},
		};
		const result = await createUsagePolicy(host, { policyId: "policy-a", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 100 });
		assert.equal(result.policyId, "policy-a");
		assert.equal(captured?.path, "/api/usage-management/v1/tenant/policies/create");
		assert.equal(captured?.init?.method, "POST");
		assert.equal(new Headers(captured?.init?.headers).get("Idempotency-Key"), "policy-a");
		const body = String(captured?.init?.body);
		assert.equal(body.includes("tenant_id"), false);
		assert.equal(body.includes("user_id"), false);
	});

	it("puts the expected revision only in strong If-Match and validates the response ETag", async () => {
		let captured: Parameters<PraxisUsageHost["request"]>[0] | undefined;
		const host: PraxisUsageHost = {
			locale: "en-US",
			hasCapability: () => true,
			async request(input) {
				captured = input;
				return new Response(JSON.stringify({
					policy_id: "policy-a", scope_type: "tenant", period: "monthly",
					base_credit_units: 250, status: "active", revision: 2, replayed: false,
				}), { status: 200, headers: { "Content-Type": "application/json", ETag: `"2"` } });
			},
		};
		const result = await updateUsagePolicy(host, { policyId: "policy-a", expectedRevision: 1, baseCreditUnits: 250, status: "active" });
		assert.equal(result.revision, 2);
		const headers = new Headers(captured?.init?.headers);
		assert.equal(headers.get("If-Match"), `"1"`);
		assert.equal(headers.get("Idempotency-Key"), "policy-a:revision:1");
		assert.equal(String(captured?.init?.body).includes("expected_revision"), false);
	});
});

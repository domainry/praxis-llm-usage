import { exportReport, monthRange, csvLine } from "./UsageExport";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { UsagePage } from "./UsagePage";
import type { PraxisUsageHost } from "./contracts";

const balance = {
  account_count: 1,
  base_credit_units: 10_000,
  adjusted_credit_units: 0,
  available_credit_units: 10_000,
  consumed_credit_units: 1_200,
  remaining_credit_units: 8_800,
};
const usage = {
  invocation_count: 1,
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

describe("Usage source-owned work surface", () => {
  it("shows tenant balances and credit activity in one tab bar", () => {
    const host = { ...hostFor("tenant", []), locale: "zh-CN" as const, initialTab: "quotas" };
    render(<UsagePage host={host} scope="tenant" />);
    for (const [label, key] of [["本月账户余额", "quotas"], ["额度流水", "ledger"]] as const) {
      const tab = screen.getByRole("tab", { name: label });
      if (key === "ledger") fireEvent.click(tab);
      assert.equal(screen.getAllByRole("tablist").length, 1);
      assert.equal(tab.getAttribute("aria-selected"), "true");
      assert.equal(screen.getByRole("tabpanel").getAttribute("aria-labelledby"), "usage-" + key);
    }
  });

  it("keeps the inspector alongside the list and switches to the quota history panel", async () => {
    let slot: Parameters<NonNullable<PraxisUsageHost["quotaActionsRef"]>>[0] = null;
    const host = hostFor("own", []);
    render(<UsagePage host={{ ...host, quotaActionsRef: (next) => { slot = next; } }} scope="own" />);
    fireEvent.click(await screen.findByRole("row", { name: /invocation-a/ }));
    const pane = screen.getByRole("complementary");
    assert.equal(pane.previousElementSibling, screen.getByRole("tabpanel"));
    assert.ok(pane.querySelector("praxis-tip")?.getAttribute("text"));
    assert.equal(document.documentElement.dataset.praxisInspectorOpen, undefined);
    fireEvent.click(screen.getByRole("tab", { name: "申请记录" }));
    assert.equal(screen.queryByRole("complementary"), null);
    await waitFor(() => assert.ok(slot?.history?.closest('[role="tabpanel"]')));
    assert.equal(screen.getByRole("tab", { name: "申请记录" }).getAttribute("aria-selected"), "true");
  });

  it("loads own authoritative facts, opens a drawer, and switches to the ledger", async () => {
    const requests: string[] = [];
    const host = hostFor("own", requests);
    render(<UsagePage host={host} scope="own" />);

    assert.equal(await screen.findByRole("heading", { name: "My usage" }).then(Boolean), true);
    assert.equal(await screen.findByText("gpt-5").then(Boolean), true);
    assert.equal(screen.queryByText("user-a"), null);
    assert.equal(screen.queryByText("Provider cost (micros)"), null);

    fireEvent.click(screen.getByRole("row", { name: /invocation-a/ }));
    assert.equal(await screen.findByRole("complementary").then(Boolean), true);
    assert.equal(screen.getByText("request-a").textContent, "request-a");
    fireEvent.click(screen.getByRole("button", { name: "Collapse" }));

    fireEvent.click(screen.getByRole("tab", { name: "Ledger" }));
    assert.equal(await screen.findByRole("row", { name: /entry-a/ }).then(Boolean), true);
    assert.equal(
      requests.some((path) => path.startsWith("/api/usage-management/v1/me/overview?")),
      true,
    );
    assert.equal(
      requests.some((path) => path.startsWith("/api/usage-management/v1/me/invocations?")),
      true,
    );
    assert.equal(
      requests.some((path) => path.startsWith("/api/usage-management/v1/me/ledger?")),
      true,
    );
    assert.equal(
      requests.some((path) => path.includes("tenant_id") || path.includes("user_id")),
      false,
    );
  });

  it("retries just the failed list and keeps the loaded balance visible", async () => {
    const requests: string[] = [];
    const source = hostFor("own", requests);
    let failOnce = true;
    const host: PraxisUsageHost = {
      ...source,
      async request(input) {
        if (failOnce && input.path.includes("/invocations?")) {
          failOnce = false;
          return Response.json({ code: "unavailable" }, { status: 503 });
        }
        return source.request(input);
      },
    };
    render(<UsagePage host={host} scope="own" />);
    const retry = await screen.findByRole("button", { name: "Retry" });
    assert.ok(await screen.findByText("8,800"));
    fireEvent.click(retry);
    assert.ok(await screen.findByRole("row", { name: /invocation-a/ }));
    assert.equal(requests.filter((path) => path.includes("/overview?")).length, 1);
    assert.ok(!screen.queryByRole("button", { name: "Retry" }));
  });

  it("shows tenant-only user and provider cost facts on the tenant route", async () => {
    render(<UsagePage host={hostFor("tenant", [])} scope="tenant" />);
    assert.equal(await screen.findByRole("heading", { name: "Usage & budgets" }).then(Boolean), true);
    await screen.findByText("Provider cost (micros)");
    fireEvent.click(screen.getByRole("tab",{name:"Calls"}));
    assert.equal(await screen.findByText("user-a").then(Boolean), true);

  });

  it("opens evidence from a focused table row with the keyboard", async () => {
    render(<UsagePage host={hostFor("own", [])} scope="own" />);
    const row = await screen.findByRole("row", { name: /invocation-a/ });
    row.focus();
    fireEvent.keyDown(row, { key: "Enter" });
    assert.equal(await screen.findByRole("complementary").then(Boolean), true);
    fireEvent.click(screen.getByRole("button", { name: "Collapse" }));
    assert.equal(screen.queryByRole("complementary"), null);
  });

  it("changes the date range via Radix Select and toggles columns via Radix Popover and Checkbox", async () => {
    const requests: string[] = [];
    render(<UsagePage host={hostFor("own", requests)} scope="own" />);
    assert.equal(await screen.findByText("gpt-5").then(Boolean), true);
    assert.equal(screen.queryByText("openai_responses"), null);

    fireEvent.click(screen.getByRole("button", { name: "Columns" }));
    const protocolCheckbox = await screen.findByRole("checkbox", { name: "Protocol" });
    assert.equal(protocolCheckbox.getAttribute("aria-checked"), "false");
    fireEvent.click(protocolCheckbox);
    assert.equal(await screen.findByText("openai_responses").then(Boolean), true);

    const rangeTrigger = screen.getByRole("combobox", { name: "Time range" });
    fireEvent.keyDown(rangeTrigger, { key: "ArrowDown" });
    fireEvent.click(await screen.findByRole("option", { name: "Last 7 days" }));
    await waitFor(() => {
      const overviewRequests = requests.filter((path) => path.startsWith("/api/usage-management/v1/me/overview?"));
      assert.ok(overviewRequests.length >= 2);
      const latest = new URL(overviewRequests[overviewRequests.length - 1]!, "http://localhost");
      const spanDays = Math.round(
        (Number(latest.searchParams.get("to_ms")) - Number(latest.searchParams.get("from_ms"))) /
          (24 * 60 * 60 * 1000),
      );
      assert.equal(spanDays, 7);
    });
  });

  it("does not call the API when the exact route capability is missing", async () => {
    let calls = 0;
    const host: PraxisUsageHost = {
      locale: "en-US",
      hasCapability: () => false,
      async request() {
        calls += 1;
        throw new Error("unexpected request");
      },
    };
    render(<UsagePage host={host} scope="tenant" />);
    assert.equal(screen.getByRole("alert").textContent?.includes("do not have permission"), true);
    await waitFor(() => assert.equal(calls, 0));
  });
});

function hostFor(scope: "own" | "tenant", requests: string[]): PraxisUsageHost {
  return {
    locale: "en-US",
    hasCapability: (capability) => capability === (scope === "own" ? "usage.own.read" : "usage.tenant.read"),
    async request(input) {
      requests.push(input.path);
      const url = new URL(input.path, "http://localhost");
      const fromMs = Number(url.searchParams.get("from_ms"));
      const toMs = Number(url.searchParams.get("to_ms"));
      let body: unknown;
      if (url.pathname.endsWith("/overview")) {
        body = {
          scope,
          from_ms: fromMs,
          to_ms: toMs,
          balance,
          usage: scope === "tenant" ? { ...usage, provider_cost_micros: 42 } : usage,
        };
      } else if (url.pathname.endsWith("/invocations")) {
        body = {
          scope,
          items: [
            scope === "tenant"
              ? {
                  ...invocation,
                  user_id: "user-a",
                  organization_id: "org-a",
                  currency: "USD",
                  provider_cost_micros: 42,
                }
              : invocation,
          ],
        };
      } else {
        body = { scope, items: [ledger] };
      }
      return new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" } });
    },
  };
}

function pagedHost(requests: string[]): PraxisUsageHost {
  const source = hostFor("tenant", requests);
  const host: PraxisUsageHost = {
    ...source,
    async request(input) {
      const result = await (await source.request(input)).json();
      if (input.path.includes("/overview?")) {
        const first = Math.floor(result.from_ms / 86400000);
        const point = { tokens: 370, usd_micros: 42, cny_micros: 42 };
        result.usage = {
          ...usage,
          invocation_count: 2,
          input_tokens: 200,
          output_tokens: 100,
          cache_read_tokens: 50,
          cache_write_tokens: 20,
          charged_credit_units: 2400,
        };
        result.analysis = {
          days: Array.from({ length: Math.ceil(result.to_ms / 86400000) - first }, (_, i) => ({
            key: new Date((first + i) * 86400000).toISOString().slice(0, 10),
            ...(i ? { tokens: 0, usd_micros: 0, cny_micros: 0 } : point),
          })),
          members: [{ key: "user-a", ...point }],
          departments: [{ key: "org-a", ...point }],
          providers: [{key:"test-provider",...point}],
          models: [{ key: "gpt-5", ...point }],
        };
      } else if (input.path.includes("/invocations?")) {
        if (input.path.includes("cursor="))
          Object.assign(result.items[0], { invocation_id: "invocation-b", currency: "CNY", user_id: "user-b" });
        else result.next_cursor = "page2";
      }
      return Response.json(result);
    },
  };
  return host;
}

it("keeps the full tenant report when navigating invocation pages", async () => {
  const requests: string[] = [];
  const host = pagedHost(requests);
  render(<UsagePage host={host} scope="tenant" />);
  await screen.findByText("1. org-a");
  fireEvent.click(screen.getByRole("tab",{name:"Calls"}));
  fireEvent.click(await screen.findByRole("button", { name: "Next" }));
  await screen.findByRole("row", { name: /invocation-b/ });
  fireEvent.click(screen.getByRole("tab",{name:"Overview"}));
  await screen.findByText("1. org-a");
  assert.ok(screen.getByRole("slider", { name: "Recorded day" }));
  assert.ok(screen.getAllByText("USD 0.000042 · CNY 0.000042").length);
  assert.equal(requests.filter((path) => path.includes("/overview?")).length, 1);
});

it("exports the entire UTC billing month and reconciles all pages before filtering", async () => {
  const range = monthRange("2024-02");
  assert.deepEqual(range, { fromMs: Date.UTC(2024, 1, 1), toMs: Date.UTC(2024, 2, 1) });
  assert.throws(() => monthRange("2024-13"));
  assert.equal(monthRange("2024-02", range.fromMs + 123).toMs, range.fromMs + 123);
  const opts = { host: pagedHost([]), scope: "tenant", surface: "invocations", range } as const;
  const args = [new AbortController().signal, () => {}] as const;
  const all = await exportReport(opts, {}, ...args);
  const rows = (await all.file.text()).trim().split("\r\n");
  assert.equal(rows.length, 3);
  assert.match(rows[0]!, /recorded_at_UTC.*cache_write_tokens.*currency.*provider_cost_micros/);
  assert.match(rows[1]!, /"100","50","25","10","1200".*"USD","42"$/);
  assert.match(rows[2]!, /"100","50","25","10","1200".*"CNY","42"$/);
  const filtered = await exportReport(opts, { member: "user-b", model: "gpt-5" }, ...args);
  assert.equal(filtered.count, 1);
  assert.match(await filtered.file.text(), /invocation-b/);
  assert.equal(csvLine(["=SUM(2,3)", 'a"b', -3]), '"\'=SUM(2,3)","a""b","-3"\r\n');
  for (const failure of ["cursor", "mismatch"]) {
    const host: PraxisUsageHost = {
      ...opts.host,
      async request(input) {
        const data = await (await opts.host.request(input)).json();
        if (input.path.includes("cursor=")) {
          if (failure === "cursor") data.next_cursor = "page2";
          else data.items[0].provider_cost_micros++;
        }
        return Response.json(data);
      },
    };
    await assert.rejects(exportReport({ ...opts, host }, {}, ...args), new RegExp(failure));
  }
});
it("exports all ledger pages and applies the type filter", async () => {
  const source = hostFor("own", []);
  const host: PraxisUsageHost = {
    ...source,
    async request(input) {
      const second = input.path.includes("cursor=");
      return Response.json({
        scope: "own",
        items: [second ? { ...ledger, entry_type: "adjustment", entry_id: "entry-b" } : ledger],
        ...(!second ? { next_cursor: "two" } : {}),
      });
    },
  };
  const result = await exportReport(
    { host, range: monthRange("2024-02"), scope: "own", surface: "ledger" },
    { entryType: "adjustment" },
    new AbortController().signal,
    () => {},
  );
  assert.equal(result.count, 1);
  assert.match(await result.file.text(), /entry-b/);
});

import { Input } from "./components/ui";
import React, { useEffect, useRef, useState } from "react";
import type { PraxisUsageHost, UsageScope } from "./contracts";
import { getUsageOverview, listUsageInvocations, listUsageLedger, type UsageRange } from "./project-client";
import { Button } from "./components/ui";

type Surface = "invocations" | "ledger";
type Options = { host: PraxisUsageHost; scope: UsageScope; range: UsageRange; surface: Surface };
type Filter = { model?: string; member?: string; outcome?: string; entryType?: string };
const iso = (ts: number) => new Date(ts).toISOString();
export function monthRange(value: string, now = Date.now()) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) throw Error("month");
  const fromMs = Date.parse(value + "-01T00:00:00Z");
  if (fromMs < 1 || fromMs >= now) throw Error("month");
  const end = new Date(fromMs);
  end.setUTCMonth(end.getUTCMonth() + 1);
  return { fromMs, toMs: Math.min(now, end.getTime()) };
}
export function csvLine(values: (string | number)[]) {
  return (
    values
      .map((v) => {
        const safe = typeof v === "string" && /^(?:[\r\t\n]|\s*[=+@-])/.test(v) ? "'" + v : String(v);
        return '"' + safe.replaceAll('"', '""') + '"';
      })
      .join(",") + "\r\n"
  );
}
export function saveCSV(file: Blob, name: string) {
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  try {
    a.click();
  } finally {
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
}

export async function exportReport(
  { host, scope, range, surface }: Options,
  filter: Filter,
  signal: AbortSignal,
  progress: (count: number) => void,
) {
  const source = host;
  host = {
    ...source,
    async request(input) {
      for (let attempt = 0; ; attempt++) {
        signal.throwIfAborted();
        const result = await source.request(input);
        if (result.status !== 429 || attempt >= 3) return result;
        await result.body?.cancel();
        const seconds = Math.min(60, Math.max(1, Number(result.headers.get("Retry-After")) || 60));
        signal.throwIfAborted();
        await new Promise<void>((resolve, reject) => {
          const abort = () => {
            clearTimeout(timer);
            reject(signal.reason);
          };
          const timer = setTimeout(() => {
            signal.removeEventListener("abort", abort);
            resolve();
          }, seconds * 1000);
          signal.addEventListener("abort", abort, { once: true });
        });
      }
    },
  };
  const tenant = scope === "tenant";
  const parts: BlobPart[] = ["\uFEFF"];
  const cursors = new Set<string>();
  let cursor: string | undefined,
    scanned = 0,
    count = 0;
  const totals = { input: 0, output: 0, read: 0, write: 0, credits: 0, USD: 0n, CNY: 0n };
  const overview = surface === "invocations" ? await getUsageOverview(host, scope, range, signal) : undefined;
  parts.push(
    csvLine(
      overview
        ? [
            "invocation_id",
            "recorded_at_UTC",
            "occurred_at_UTC",
            "request_id",
            "route",
            "provider",
            "model",
            "outcome",
            "input_tokens",
            "output_tokens",
            "cache_read_tokens",
            "cache_write_tokens",
            "charged_credit_units",
            ...(tenant ? ["member_id", "department_id", "currency", "provider_cost_micros"] : []),
          ]
        : [
            "entry_id",
            "created_at_UTC",
            "account_id",
            "type",
            "reference",
            "delta_credit_units",
            "consumed_after_credit_units",
            "remaining_after_credit_units",
          ],
    ),
  );
  do {
    signal.throwIfAborted();
    let chunk = "";
    if (surface === "invocations") {
      const page = await listUsageInvocations(host, scope, range, cursor, signal, 100);
      for (const item of page.items) {
        const t = item.tokens;
        scanned++;
        totals.input += t.input;
        totals.output += t.output;
        totals.read += t.cacheRead;
        totals.write += t.cacheWrite;
        totals.credits += item.chargedCreditUnits;
        if (item.currency) totals[item.currency] += BigInt(item.providerCostMicros!);
        if (
          (filter.member && item.userId !== filter.member) ||
          (filter.model && item.providerModel !== filter.model) ||
          (filter.outcome && item.outcome !== filter.outcome)
        )
          continue;
        chunk += csvLine([
          item.invocationId,
          iso(item.recordedAtMs),
          iso(item.occurredAtMs),
          item.requestId,
          item.routeKey,
          item.provider,
          item.providerModel,
          item.outcome,
          t.input,
          t.output,
          t.cacheRead,
          t.cacheWrite,
          item.chargedCreditUnits,
          ...(tenant ? [item.userId!, item.organizationId!, item.currency!, item.providerCostMicros!] : []),
        ]);
        count++;
      }
      cursor = page.nextCursor;
    } else {
      const page = await listUsageLedger(host, scope, range, cursor, signal, 100);
      for (const item of page.items) {
        scanned++;
        if (filter.entryType && item.entryType !== filter.entryType) continue;
        chunk += csvLine([
          item.entryId,
          iso(item.createdAtMs),
          item.accountId,
          item.entryType,
          item.referenceId,
          item.creditDeltaUnits,
          item.consumedAfterUnits,
          item.remainingAfterUnits,
        ]);
        count++;
      }
      cursor = page.nextCursor;
    }
    if (cursor) {
      if (cursors.has(cursor)) throw Error("cursor");
      cursors.add(cursor);
    }
    if (chunk) parts.push(new Blob([chunk]));
    progress(scanned);
  } while (cursor);
  signal.throwIfAborted();
  if (overview) {
    const u = overview.usage;
    const sum = (key: "usd_micros" | "cny_micros") =>
      overview.analysis?.days.reduce((a, d) => a + BigInt(d[key]), 0n);
    if (
      scanned !== u.invocationCount ||
      totals.input !== u.inputTokens ||
      totals.output !== u.outputTokens ||
      totals.read !== u.cacheReadTokens ||
      totals.write !== u.cacheWriteTokens ||
      totals.credits !== u.chargedCreditUnits ||
      (tenant && (sum("usd_micros") !== totals.USD || sum("cny_micros") !== totals.CNY))
    )
      throw Error("mismatch");
  }
  return { count, file: new Blob(parts, { type: "text/csv;charset=utf-8" }) };
}

export function UsageExport(props: Options) {
  const zh = props.host.locale === "zh-CN";
  const [open, setOpen] = useState(false),
    [busy, setBusy] = useState(false),
    [status, setStatus] = useState("");
  const [member, setMember] = useState("");
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);
  async function run(form: HTMLFormElement) {
    if (active.current) return;
    const ctrl = new AbortController();
    active.current = ctrl;
    setBusy(true);
    setStatus("");
    try {
      const fields = new FormData(form);
      const field = (name: string) => String(fields.get(name) ?? "").trim();
      const month = field("month");
      const range = month ? monthRange(month) : props.range;
      const report = await exportReport(
        { ...props, range },
        {
          model: field("model"),
          member: member || field("member"),
          outcome: field("outcome"),
          entryType: field("entryType"),
        },
        ctrl.signal,
        (n) => setStatus((zh ? "已读取 " : "Read ") + n),
      );
      ctrl.signal.throwIfAborted();
      saveCSV(
        report.file,
        "praxis-" +
          props.scope +
          "-" +
          props.surface +
          "-" +
          (month || iso(range.fromMs).slice(0, 10) + "_" + iso(range.toMs).slice(0, 10)) +
          "-UTC.csv",
      );
      setStatus((zh ? "已导出行数 " : "Rows exported ") + report.count);
    } catch (e) {
      if (!ctrl.signal.aborted)
        setStatus(
          e instanceof Error && e.message === "mismatch"
            ? zh
              ? "明细与汇总不一致，已取消下载，请重试"
              : "Totals differ. Download cancelled. Retry."
            : zh
              ? "导出失败，请检查月份或重试"
              : "Export failed. Check month or retry.",
        );
    } finally {
      active.current = null;
      if (!ctrl.signal.aborted) setBusy(false);
    }
  }
  return (
    <>
      <Button
        type="button"
        aria-expanded={open}
        onClick={() => {
          active.current?.abort();
          setBusy(false);
          setStatus("");
          setMember("");
          setOpen(!open);
        }}
      >
        {busy ? (zh ? "取消导出" : "Cancel export") : zh ? "导出 CSV" : "Export CSV"}
      </Button>
      {open && (
        <form
          className="pu-export"
          onSubmit={(e) => {
            e.preventDefault();
            void run(e.currentTarget);
          }}
        >
          <fieldset disabled={busy}>
            <legend>
              {zh
                ? "按 UTC 入账时间导出全部匹配记录。月份留空使用当前时间范围，其余留空不限，精确匹配。"
                : "All matching records by UTC posting date. Blank month uses current range. Optional filters match exactly."}
            </legend>
            <label>
              {zh ? "自然月" : "Month"}
              <praxis-date config={{ mode: "month", name: "month", label: zh ? "自然月" : "Month", max: iso(Date.now()).slice(0, 7) }} />
            </label>
            {props.surface === "ledger" ? (
              <label>
                {zh ? "流水类型" : "Entry type"}
                <Input name="entryType" />
              </label>
            ) : (
              <>
                <label>
                  {zh ? "模型" : "Model"}
                  <Input name="model" />
                </label>
                <label>
                  {zh ? "调用结果" : "Outcome"}
                  <Input name="outcome" />
                </label>
                {props.scope === "tenant" && (
                  <label>
                    {zh ? "成员 ID" : "Member ID"}
                    {props.host.choices?.members ? (
                      <praxis-choice
                        config={{
                          value: member,
                          label: zh ? "成员" : "Member",
                          load: props.host.choices.members,
                          onPick: setMember,
                          disabled: busy,
                        }}
                      />
                    ) : (
                      <Input name="member" />
                    )}
                  </label>
                )}
              </>
            )}
            <Button type="submit">{zh ? "下载全部匹配行" : "Download all matches"}</Button>
          </fieldset>
          <output>{status}</output>
        </form>
      )}
    </>
  );
}

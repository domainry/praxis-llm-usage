import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type VisibilityState,
} from "@tanstack/react-table";
import { Columns3 } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import {
  ApiFailure,
  getUsageOverview,
  listUsageInvocations,
  listUsageLedger,
  listZeroUsageAccounts,
  type CursorPage,
  type UsageInvocation,
  type UsageLedgerEntry,
  type UsageOverview,
  type UsageRange,
  type ZeroUsageAccountRow,
} from "./project-client";
import { Badge, Button, Checkbox, InspectorPane, Popover, PopoverContent, PopoverTrigger, RowActions, Select } from "./components/ui";
import { usageCapabilities, type PraxisUsageHost, type UsageScope } from "./contracts";
import { translator, type Translator } from "./i18n";

type Surface = "invocations" | "ledger" | "quotas";
type LoadState<T> = { loading: boolean; value?: T; error?: ApiFailure };
type CursorNavigation = { pageIndex: number; cursors: Array<string | undefined> };

const emptyRows: never[] = [];
const initialNavigation = (): CursorNavigation => ({ pageIndex: 0, cursors: [undefined] });

export function UsagePage({ host, scope }: { host: PraxisUsageHost; scope: UsageScope }) {
  const t = useMemo(() => translator(host.locale), [host.locale]);
  const [days, setDays] = useState(30);
  const [range, setRange] = useState<UsageRange>(() => rangeForDays(30));
  const [surface, setSurface] = useState<Surface>("invocations");
  const [overview, setOverview] = useState<LoadState<UsageOverview>>({ loading: true });
  const [invocations, setInvocations] = useState<LoadState<CursorPage<UsageInvocation>>>({ loading: true });
  const [ledger, setLedger] = useState<LoadState<CursorPage<UsageLedgerEntry>>>({ loading: false });
  const [zeroUsage, setZeroUsage] = useState<{ loading: boolean; items: ZeroUsageAccountRow[]; error?: string }>({ loading: false, items: [] });
  const [invocationNavigation, setInvocationNavigation] = useState<CursorNavigation>(initialNavigation);
  const [ledgerNavigation, setLedgerNavigation] = useState<CursorNavigation>(initialNavigation);
  const [invocationPageSize, setInvocationPageSize] = useState(20);
  const [ledgerPageSize, setLedgerPageSize] = useState(20);
  const [quotaPage, setQuotaPage] = useState(1);
  const [quotaPageSize, setQuotaPageSize] = useState(20);
  const [overviewAttempt, setOverviewAttempt] = useState(0);
  const [invocationAttempt, setInvocationAttempt] = useState(0);
  const [ledgerAttempt, setLedgerAttempt] = useState(0);
  const [selectedInvocation, setSelectedInvocation] = useState<UsageInvocation>();
  const [selectedLedger, setSelectedLedger] = useState<UsageLedgerEntry>();

  const authorized = host.hasCapability(usageCapabilities[scope]);

  useEffect(() => {
    if (!authorized) return;
    const controller = new AbortController();
    setOverview((current) => ({ loading: true, value: current.value }));
    void getUsageOverview(host, scope, range, controller.signal).then(
      (value) => setOverview({ loading: false, value }),
      (error: unknown) => {
        if (!controller.signal.aborted) setOverview((current) => ({ loading: false, value: current.value, error: toFailure(error) }));
      },
    );
    return () => controller.abort();
  }, [authorized, host, scope, overviewAttempt, range]);

  useEffect(() => {
    if (!authorized || surface !== "invocations") return;
    const controller = new AbortController();
    setInvocations((current) => ({ loading: true, value: current.value }));
    const cursor = invocationNavigation.cursors[invocationNavigation.pageIndex];
    void listUsageInvocations(host, scope, range, cursor, controller.signal, invocationPageSize).then(
      (value) => setInvocations({ loading: false, value }),
      (error: unknown) => {
        if (!controller.signal.aborted) setInvocations((current) => ({ loading: false, value: current.value, error: toFailure(error) }));
      },
    );
    return () => controller.abort();
  }, [authorized, host, scope, invocationAttempt, invocationNavigation, invocationPageSize, range, surface]);

  useEffect(() => {
    if (!authorized || surface !== "ledger") return;
    const controller = new AbortController();
    setLedger((current) => ({ loading: true, value: current.value }));
    const cursor = ledgerNavigation.cursors[ledgerNavigation.pageIndex];
    void listUsageLedger(host, scope, range, cursor, controller.signal, ledgerPageSize).then(
      (value) => setLedger({ loading: false, value }),
      (error: unknown) => {
        if (!controller.signal.aborted) setLedger((current) => ({ loading: false, value: current.value, error: toFailure(error) }));
      },
    );
    return () => controller.abort();
  }, [authorized, host, scope, ledgerAttempt, ledgerNavigation, ledgerPageSize, range, surface]);

  useEffect(() => {
    if (!authorized || surface !== "quotas") return;
    const controller = new AbortController();
    setZeroUsage((cur) => ({ ...cur, loading: true, error: undefined }));
    void listZeroUsageAccounts(host, "monthly", controller.signal).then(
      (items) => setZeroUsage({ loading: false, items }),
      (error: unknown) => {
        if (!controller.signal.aborted) setZeroUsage((cur) => ({ ...cur, loading: false, error: error instanceof Error ? error.message : String(error) }));
      },
    );
    return () => controller.abort();
  }, [authorized, host, surface]);

  if (!authorized) {
    return <main className="pu-page"><StateMessage kind="denied" message={t.text("permissionDenied")} /></main>;
  }

  function changeRange(value: number) {
    const nextRange = rangeForDays(value);
    setDays(value);
    setRange(nextRange);
    setInvocationNavigation(initialNavigation());
    setLedgerNavigation(initialNavigation());
    setSelectedInvocation(undefined);
    setSelectedLedger(undefined);
    setOverview({ loading: true });
    setInvocations({ loading: surface === "invocations" });
    setLedger({ loading: surface === "ledger" });
  }

  function retryActive() {
    if (surface === "invocations") setInvocationAttempt((value) => value + 1);
    else setLedgerAttempt((value) => value + 1);
  }

  function exportCSV() {
    let headers: string[] = [];
    let rows: Array<Array<string | number>> = [];
    let filename = `praxis-usage-${surface}-${days}d.csv`;
    if (surface === "invocations") {
      headers = ["Invocation ID", "Time", "Route", "Model", "Outcome", "Input Tokens", "Output Tokens", "Total Credits"];
      rows = (invocations.value?.items ?? []).map((item) => [
        item.invocationId,
        new Date(item.occurredAtMs).toISOString(),
        item.routeKey,
        item.providerModel,
        item.outcome,
        item.tokens.input,
        item.tokens.output,
        item.chargedCreditUnits,
      ]);
    } else if (surface === "ledger") {
      headers = ["Entry ID", "Time", "Type", "Reference", "Delta Credits"];
      rows = (ledger.value?.items ?? []).map((item) => [
        item.entryId,
        new Date(item.createdAtMs).toISOString(),
        item.entryType,
        item.referenceId,
        item.creditDeltaUnits,
      ]);
    } else {
      headers = ["User ID", "Display Name", "Policy", "Scope", "Effective Credits", "Used Credits", "Remaining Credits"];
      rows = zeroUsage.items.map((row) => [
        row.userId,
        row.displayName || row.userId,
        row.matchedPolicyId || "",
        row.matchedScope || "",
        row.effectiveCredits,
        row.usedCredits,
        row.remainingCredits,
      ]);
    }
    const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const csv = "\uFEFF" + [headers.map(escape).join(","), ...rows.map((r) => r.map(escape).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  const modelBreakdown = useMemo(() => {
    const items = invocations.value?.items ?? [];
    const totals = new Map<string, { tokens: number; count: number }>();
    for (const item of items) {
      const key = item.providerModel || item.routeKey || "unknown";
      const prev = totals.get(key) ?? { tokens: 0, count: 0 };
      prev.tokens += item.tokens.input + item.tokens.output;
      prev.count += 1;
      totals.set(key, prev);
    }
    return [...totals.entries()].sort((a, b) => b[1].tokens - a[1].tokens).slice(0, 5);
  }, [invocations.value]);

  return (
    <main className="pu-page">
      <header className="pu-page-header">
        <div className="praxis-title">
          <h1>{t.text(scope === "own" ? "ownTitle" : "tenantTitle")}</h1>
          <praxis-tip label={t.text(scope === "own" ? "ownTitle" : "tenantTitle")} text={t.text(scope === "own" ? "ownDescription" : "tenantDescription")} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <label className="pu-range-control">
            <span>{t.text("rangeLabel")}</span>
            <Select
              aria-label={t.text("rangeLabel")}
              value={days}
              onChange={(event) => changeRange(Number(event.target.value))}
              options={[
                { value: 7, label: t.text("range7") },
                { value: 30, label: t.text("range30") },
                { value: 90, label: t.text("range90") },
              ]}
            />
            <small className="pu-authority-range">{t.dateTime(range.fromMs)} – {t.dateTime(range.toMs)}</small>
          </label>
          <Button type="button" onClick={exportCSV}>导出 CSV</Button>
        </div>
      </header>

      <OverviewStrip state={overview} scope={scope} t={t} onRetry={() => setOverviewAttempt((value) => value + 1)} />

      {modelBreakdown.length > 0 ? (
        <section style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "14px 16px", marginBottom: "16px" }} aria-label="模型消耗分布">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <strong style={{ fontSize: "13.5px", color: "#0f172a" }}>当前页模型消耗 Top {modelBreakdown.length}</strong>
            <small style={{ color: "#64748b", fontSize: "12px" }}>按输入 + 输出 Token 汇总</small>
          </div>
          <div style={{ display: "grid", gap: "8px" }}>
            {modelBreakdown.map(([model, stats]) => {
              const maxTokens = Math.max(1, modelBreakdown[0]?.[1].tokens ?? 1);
              const pct = Math.max(4, Math.round((stats.tokens / maxTokens) * 100));
              return (
                <div key={model} style={{ display: "grid", gridTemplateColumns: "minmax(120px, 180px) 1fr auto", alignItems: "center", gap: "10px", fontSize: "12.5px" }}>
                  <span style={{ fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={model}>{model}</span>
                  <div style={{ height: "8px", borderRadius: "999px", background: "#f1f5f9", overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, height: "100%", borderRadius: "999px", background: "linear-gradient(90deg, #3b82f6, #2563eb)" }} />
                  </div>
                  <span style={{ color: "#475569", whiteSpace: "nowrap" }}>{t.number(stats.tokens)} tokens · {stats.count} 次</span>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <div data-praxis-tabs role="tablist" aria-label={t.text(scope === "own" ? "ownTitle" : "tenantTitle")}>
            <Button variant="ghost" role="tab" id="usage-invocations" aria-controls="usage-panel" tabIndex={surface === "invocations" ? 0 : -1} aria-selected={surface === "invocations"} onClick={() => setSurface("invocations")}>{t.text("invocationsTab")}</Button>
            <Button variant="ghost" role="tab" id="usage-ledger" aria-controls="usage-panel" tabIndex={surface === "ledger" ? 0 : -1} aria-selected={surface === "ledger"} onClick={() => setSurface("ledger")}>{t.text("ledgerTab")}</Button>
            <Button variant="ghost" role="tab" id="usage-quotas" aria-controls="usage-panel" tabIndex={surface === "quotas" ? 0 : -1} aria-selected={surface === "quotas"} onClick={() => setSurface("quotas")}>账户额度明细</Button>
          </div>
      <section className="pu-workspace" id="usage-panel" role="tabpanel" aria-labelledby={`usage-${surface}`}>
        {surface === "invocations" ? (
          <InvocationSurface
            state={invocations}
            navigation={invocationNavigation}
            setNavigation={setInvocationNavigation}
            pageSize={invocationPageSize}
            onPageSizeChange={(nextSize) => { setInvocationPageSize(nextSize); setInvocationNavigation(initialNavigation()); }}
            scope={scope}
            t={t}
            onSelect={(item) => setSelectedInvocation((c) => (c?.invocationId === item.invocationId ? undefined : item))}
            onRetry={retryActive}
          />
        ) : surface === "ledger" ? (
          <LedgerSurface
            state={ledger}
            navigation={ledgerNavigation}
            setNavigation={setLedgerNavigation}
            pageSize={ledgerPageSize}
            onPageSizeChange={(nextSize) => { setLedgerPageSize(nextSize); setLedgerNavigation(initialNavigation()); }}
            t={t}
            onSelect={(item) => setSelectedLedger((c) => (c?.entryId === item.entryId ? undefined : item))}
            onRetry={retryActive}
          />
        ) : (
          <>
            <div className="pu-table-boundary" aria-busy={zeroUsage.loading}>
              <table className="pu-table">
                <thead><tr><th>账号</th><th>命中规则</th><th>生效范围</th><th>有效总额</th><th>已用</th><th>可用余额</th></tr></thead>
                <tbody>
                  {zeroUsage.error ? <tr><td colSpan={6}><div className="pu-state pu-state--error">{zeroUsage.error}</div></td></tr> : null}
                  {!zeroUsage.loading && !zeroUsage.error && zeroUsage.items.length === 0 ? <tr><td colSpan={6}><div className="pu-state pu-state--empty">暂无额度账号数据</div></td></tr> : null}
                  {zeroUsage.items.slice((Math.min(quotaPage, Math.max(1, Math.ceil(zeroUsage.items.length / quotaPageSize))) - 1) * quotaPageSize, Math.min(quotaPage, Math.max(1, Math.ceil(zeroUsage.items.length / quotaPageSize))) * quotaPageSize).map((row) => (
                    <tr key={row.userId}>
                      <td><strong>{row.displayName || row.userId}</strong> <small>{row.userId}</small></td>
                      <td><code>{row.matchedPolicyId || "未命中策略"}</code></td>
                      <td>{row.matchedScope || "-"}</td>
                      <td>{t.number(row.effectiveCredits)}</td>
                      <td>{t.number(row.usedCredits)}</td>
                      <td><strong>{t.number(row.remainingCredits)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {zeroUsage.items.length > 0 ? (
              <footer className="pu-pagination">
                <span>共 {zeroUsage.items.length} 条 · 第 {Math.min(quotaPage, Math.max(1, Math.ceil(zeroUsage.items.length / quotaPageSize)))} / {Math.max(1, Math.ceil(zeroUsage.items.length / quotaPageSize))} 页</span>
                <div className="pu-pagination__controls">
                  <label><span>{t.text("rowsPerPage")}</span><Select aria-label={t.text("rowsPerPage")} value={quotaPageSize} onChange={(e) => { setQuotaPageSize(Number(e.target.value)); setQuotaPage(1); }} options={[{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }, { value: 100, label: "100" }]} /></label>
                  <Button disabled={quotaPage <= 1 || zeroUsage.loading} onClick={() => setQuotaPage((p) => Math.max(1, p - 1))}>{t.text("previous")}</Button>
                  <Button disabled={quotaPage >= Math.max(1, Math.ceil(zeroUsage.items.length / quotaPageSize)) || zeroUsage.loading} onClick={() => setQuotaPage((p) => p + 1)}>{t.text("next")}</Button>
                </div>
              </footer>
            ) : null}
          </>
        )}
      </section>

      <InvocationDrawer value={selectedInvocation} onOpenChange={(open) => { if (!open) setSelectedInvocation(undefined); }} t={t} scope={scope} />
      <LedgerDrawer value={selectedLedger} onOpenChange={(open) => { if (!open) setSelectedLedger(undefined); }} t={t} />
    </main>
  );
}

function OverviewStrip({ state, scope, t, onRetry }: { state: LoadState<UsageOverview>; scope: UsageScope; t: Translator; onRetry(): void }) {
  if (!state.value && state.loading) {
    return <section className="pu-summary" data-scope={scope} aria-busy="true" aria-label={t.text("loading")}>
      {Array.from({ length: scope === "tenant" ? 5 : 4 }, (_, index) => <div className="pu-summary-item" key={index}><span className="pu-skeleton pu-skeleton-label" /><span className="pu-skeleton pu-skeleton-value" /></div>)}
    </section>;
  }
  if (!state.value && state.error) {
    return <StateMessage kind="error" message={failureMessage(t, state.error)} action={t.text("retry")} onAction={onRetry} />;
  }
  if (!state.value) return null;
  const value = state.value;
  const totalTokens = value.usage.inputTokens + value.usage.outputTokens + value.usage.cacheReadTokens + value.usage.cacheWriteTokens;
  const hasAccount = value.balance.accountCount > 0;
  const facts = [
    { label: t.text("remainingCredits"), value: hasAccount ? t.number(value.balance.remainingCreditUnits) : "—", note: hasAccount ? t.text("accountCount", { count: t.number(value.balance.accountCount) }) : t.text("noCreditAccount") },
    { label: t.text("consumedCredits"), value: hasAccount ? t.number(value.balance.consumedCreditUnits) : "—", note: hasAccount ? t.text("creditPeriods") : undefined },
    { label: t.text("invocationCount"), value: t.number(value.usage.invocationCount), note: t.text("callRange") },
    { label: t.text("totalTokens"), value: t.number(totalTokens), note: t.text("callRange") },
    ...(scope === "tenant" ? [{ label: t.text("providerCostMicros"), value: value.usage.providerCostMicros == null ? "—" : t.number(value.usage.providerCostMicros), note: t.text("costUnit") }] : []),
  ];
  return <section className="pu-summary" data-scope={scope} aria-busy={state.loading}>
    {facts.map((fact) => <div className="pu-summary-item" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong>{fact.note ? <small>{fact.note}</small> : null}</div>)}
    {state.error ? <div className="pu-summary-warning" role="status">{failureMessage(t, state.error)} <Button variant="ghost" onClick={onRetry}>{t.text("retry")}</Button></div> : null}
  </section>;
}

function InvocationSurface({ state, navigation, setNavigation, pageSize, onPageSizeChange, scope, t, onSelect, onRetry }: {
  state: LoadState<CursorPage<UsageInvocation>>;
  navigation: CursorNavigation;
  setNavigation(value: React.SetStateAction<CursorNavigation>): void;
  pageSize: number;
  onPageSizeChange(value: number): void;
  scope: UsageScope;
  t: Translator;
  onSelect(value: UsageInvocation): void;
  onRetry(): void;
}) {
  const [visibility, setVisibility] = useState<VisibilityState>({ protocol: false, route: false });
  const columns = useMemo<Array<ColumnDef<UsageInvocation>>>(() => [
    { id: "time", enableHiding: false, header: t.text("time"), cell: ({ row }) => <time dateTime={new Date(row.original.occurredAtMs).toISOString()}>{t.dateTime(row.original.occurredAtMs)}</time> },
    { id: "outcome", header: t.text("outcome"), cell: ({ row }) => <Badge tone={outcomeTone(row.original.outcome)}>{resultLabel(row.original.outcome, t)}</Badge> },
    { id: "model", header: t.text("model"), cell: ({ row }) => <span className="pu-primary-cell"><strong>{row.original.providerModel}</strong><small>{row.original.provider}</small></span> },
    ...(scope === "tenant" ? [{ id: "user", header: t.text("user"), cell: ({ row }: { row: { original: UsageInvocation } }) => <code>{row.original.userId}</code> } satisfies ColumnDef<UsageInvocation>] : []),
    { id: "route", header: t.text("route"), cell: ({ row }) => <code>{row.original.routeKey}</code> },
    { id: "protocol", header: t.text("protocol"), cell: ({ row }) => row.original.protocol },
    { id: "tokens", header: t.text("tokens"), cell: ({ row }) => t.number(tokenTotal(row.original)) },
    { id: "trust", header: t.text("trust"), cell: ({ row }) => <Badge tone={row.original.usageTrusted ? "success" : "warning"}>{t.text(row.original.usageTrusted ? "trusted" : "untrusted")}</Badge> },
    { id: "charge", header: t.text("charge"), cell: ({ row }) => t.number(row.original.chargedCreditUnits) },
  ], [onSelect, scope, t]);
  const table = useReactTable({ data: state.value?.items ?? emptyRows, columns, manualPagination: true, getCoreRowModel: getCoreRowModel(), state: { columnVisibility: visibility }, onColumnVisibilityChange: setVisibility });
  return <DataSurface
    table={table}
    state={state}
    navigation={navigation}
    setNavigation={setNavigation}
    pageSize={pageSize}
    onPageSizeChange={onPageSizeChange}
    emptyMessage={t.text("emptyInvocations")}
    t={t}
    onRetry={onRetry}
    rowLabel={(value) => t.text("openDetails", { id: value.invocationId })}
    onSelect={onSelect}
  />;
}

function LedgerSurface({ state, navigation, setNavigation, pageSize, onPageSizeChange, t, onSelect, onRetry }: {
  state: LoadState<CursorPage<UsageLedgerEntry>>;
  navigation: CursorNavigation;
  setNavigation(value: React.SetStateAction<CursorNavigation>): void;
  pageSize: number;
  onPageSizeChange(value: number): void;
  t: Translator;
  onSelect(value: UsageLedgerEntry): void;
  onRetry(): void;
}) {
  const [visibility, setVisibility] = useState<VisibilityState>({ account: false, reference: false });
  const columns = useMemo<Array<ColumnDef<UsageLedgerEntry>>>(() => [
    { id: "time", enableHiding: false, header: t.text("time"), cell: ({ row }) => <time dateTime={new Date(row.original.createdAtMs).toISOString()}>{t.dateTime(row.original.createdAtMs)}</time> },
    { id: "type", header: t.text("type"), cell: ({ row }) => <Badge tone="neutral">{ledgerLabel(row.original.entryType, t)}</Badge> },
    { id: "reference", header: t.text("referenceId"), cell: ({ row }) => <code>{row.original.referenceId}</code> },
    { id: "account", header: t.text("accountId"), cell: ({ row }) => <code>{row.original.accountId}</code> },
    { id: "delta", header: t.text("delta"), cell: ({ row }) => <span className={row.original.creditDeltaUnits < 0 ? "pu-negative" : "pu-positive"}>{t.signedNumber(row.original.creditDeltaUnits)}</span> },
    { id: "balance", header: t.text("balanceAfter"), cell: ({ row }) => t.number(row.original.remainingAfterUnits) },
  ], [onSelect, t]);
  const table = useReactTable({ data: state.value?.items ?? emptyRows, columns, manualPagination: true, getCoreRowModel: getCoreRowModel(), state: { columnVisibility: visibility }, onColumnVisibilityChange: setVisibility });
  return <DataSurface
    table={table}
    state={state}
    navigation={navigation}
    setNavigation={setNavigation}
    pageSize={pageSize}
    onPageSizeChange={onPageSizeChange}
    emptyMessage={t.text("emptyLedger")}
    t={t}
    onRetry={onRetry}
    rowLabel={(value) => t.text("openDetails", { id: value.entryId })}
    onSelect={onSelect}
  />;
}

function DataSurface<T>({ table, state, navigation, setNavigation, pageSize, onPageSizeChange, emptyMessage, t, onRetry, rowLabel, onSelect }: {
  table: ReturnType<typeof useReactTable<T>>;
  state: LoadState<CursorPage<T>>;
  navigation: CursorNavigation;
  setNavigation(value: React.SetStateAction<CursorNavigation>): void;
  pageSize: number;
  onPageSizeChange(value: number): void;
  emptyMessage: string;
  t: Translator;
  onRetry(): void;
  rowLabel(value: T): string;
  onSelect(value: T): void;
}) {
  const page = state.value;
  function next() {
    if (!page?.nextCursor) return;
    setNavigation((current) => {
      const nextIndex = current.pageIndex + 1;
      const cursors = current.cursors.slice(0, nextIndex);
      cursors[nextIndex] = page.nextCursor;
      return { pageIndex: nextIndex, cursors };
    });
  }
  function previous() {
    setNavigation((current) => ({ ...current, pageIndex: Math.max(0, current.pageIndex - 1) }));
  }
  return <>
    <div className="pu-table-actions">
      <span>{page && t.text("pageRows", { count: page.items.length })}</span>
      <div className="pu-columns">
        <Popover>
          <PopoverTrigger asChild>
            <Button type="button" className="pu-columns-trigger">
              <Columns3 aria-hidden="true" size={15} />
              {t.text("columns")}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="pu-columns-menu" align="end">
            {table.getAllLeafColumns().filter((column) => column.getCanHide()).map((column) => (
              <label key={column.id}>
                <Checkbox
                  checked={column.getIsVisible()}
                  onCheckedChange={(checked) => column.toggleVisibility(Boolean(checked))}
                />
                <span>{String(column.columnDef.header)}</span>
              </label>
            ))}
          </PopoverContent>
        </Popover>
      </div>
    </div>
    <div className="pu-table-boundary" data-praxis-records aria-busy={state.loading}>
      <table className="pu-table pu-usage-table">
        <thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id} data-column={header.column.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead>
        <tbody>
          {state.loading && !page ? Array.from({ length: 6 }, (_, index) => <tr key={index} aria-hidden="true">{table.getVisibleLeafColumns().map((column) => <td key={column.id}><span className="pu-skeleton pu-skeleton-row" /></td>)}</tr>) : null}
          {!state.loading && state.error && !page ? <tr><td colSpan={table.getVisibleLeafColumns().length}><StateMessage kind="error" message={failureMessage(t, state.error)} action={t.text("retry")} onAction={onRetry} /></td></tr> : null}
          {!state.loading && !state.error && page?.items.length === 0 ? <tr><td colSpan={table.getVisibleLeafColumns().length}><StateMessage kind="empty" message={emptyMessage} /></td></tr> : null}
          {table.getRowModel().rows.map((row) => <tr
            key={row.id}
            tabIndex={0}
            aria-label={rowLabel(row.original)}
            onClick={() => onSelect(row.original)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(row.original);
              }
            }}
          >{row.getVisibleCells().map((cell) => <td key={cell.id} data-column={cell.column.id} data-label={typeof cell.column.columnDef.header === "string" ? cell.column.columnDef.header : undefined}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}
        </tbody>
      </table>
      {state.loading && page ? <div className="pu-table-loading" role="status">{t.text("loading")}</div> : null}
    </div>
    {state.error && page ? <div className="pu-inline-error" role="status">{failureMessage(t, state.error)} <Button variant="ghost" onClick={onRetry}>{t.text("retry")}</Button></div> : null}
    {((page?.items.length ?? 0) > 0 || navigation.pageIndex > 0) && <footer className="pu-pagination">
      <span>{t.text("pageNumber", { page: navigation.pageIndex + 1 })}</span>
      <div className="pu-pagination__controls">
        <label>
          <span>{t.text("rowsPerPage")}</span>
          <Select
            aria-label={t.text("rowsPerPage")}
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            options={[
              { value: 10, label: "10" },
              { value: 20, label: "20" },
              { value: 50, label: "50" },
              { value: 100, label: "100" },
            ]}
          />
        </label>
        <Button onClick={previous} disabled={navigation.pageIndex === 0 || state.loading}>{t.text("previous")}</Button>
        <Button onClick={next} disabled={!page?.nextCursor || state.loading}>{t.text("next")}</Button>
      </div>
    </footer>}
  </>;
}

function InvocationDrawer({ value, onOpenChange, t, scope }: { value?: UsageInvocation; onOpenChange(open: boolean): void; t: Translator; scope: UsageScope }) {
  return <InspectorPane open={Boolean(value)} title={t.text("invocationDetails")} description={t.text("invocationDetailsDescription")} collapseLabel={t.text("collapse")} onClose={() => onOpenChange(false)}>
    {value ? <DetailList values={[
        [t.text("invocationId"), value.invocationId],
        [t.text("requestId"), value.requestId],
        ...(scope === "tenant" ? [[t.text("userId"), value.userId ?? ""] as [string, string]] : []),
        [t.text("route"), value.routeKey],
        [t.text("provider"), value.provider],
        [t.text("providerModel"), value.providerModel],
        [t.text("protocol"), value.protocol],
        [t.text("outcome"), resultLabel(value.outcome, t)],
        [t.text("reachedProvider"), t.text(value.reachedProvider ? "yes" : "no")],
        [t.text("usageSource"), value.usageSource],
        [t.text("usageTrusted"), t.text(value.usageTrusted ? "trusted" : "untrusted")],
        [t.text("inputTokens"), t.number(value.tokens.input)],
        [t.text("outputTokens"), t.number(value.tokens.output)],
        [t.text("cacheReadTokens"), t.number(value.tokens.cacheRead)],
        [t.text("cacheWriteTokens"), t.number(value.tokens.cacheWrite)],
        [t.text("chargedCredits"), t.number(value.chargedCreditUnits)],
        ...(scope === "tenant" ? [[t.text("providerCostMicros"), value.providerCostMicros == null ? "—" : t.number(value.providerCostMicros)] as [string, string]] : []),
        [t.text("occurredAt"), t.dateTime(value.occurredAtMs)],
        [t.text("recordedAt"), t.dateTime(value.recordedAtMs)],
      ]} /> : null}
  </InspectorPane>;
}

function LedgerDrawer({ value, onOpenChange, t }: { value?: UsageLedgerEntry; onOpenChange(open: boolean): void; t: Translator }) {
  return <InspectorPane open={Boolean(value)} title={t.text("ledgerDetails")} description={t.text("ledgerDetailsDescription")} collapseLabel={t.text("collapse")} onClose={() => onOpenChange(false)}>
    {value ? <DetailList values={[
        [t.text("entryId"), value.entryId],
        [t.text("accountId"), value.accountId],
        [t.text("referenceId"), value.referenceId],
        [t.text("entryType"), ledgerLabel(value.entryType, t)],
        [t.text("creditDelta"), t.signedNumber(value.creditDeltaUnits)],
        [t.text("consumedAfter"), t.number(value.consumedAfterUnits)],
        [t.text("remainingAfter"), t.number(value.remainingAfterUnits)],
        [t.text("createdAt"), t.dateTime(value.createdAtMs)],
      ]} /> : null}
  </InspectorPane>;
}

function DetailList({ values }: { values: Array<[string, string]> }) {
  return <dl className="pu-detail-list">{values.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

function StateMessage({ kind, message, action, onAction }: { kind: "error" | "empty" | "denied"; message: string; action?: string; onAction?(): void }) {
  return <div className={`pu-state pu-state--${kind}`} role={kind === "error" || kind === "denied" ? "alert" : "status"}>
    <p>{message}</p>
    {action && onAction ? <Button onClick={onAction}>{action}</Button> : null}
  </div>;
}

function rangeForDays(days: number): UsageRange {
  const toMs = Date.now();
  return { fromMs: toMs - days * 24 * 60 * 60 * 1000, toMs };
}

function tokenTotal(value: UsageInvocation): number {
  return value.tokens.input + value.tokens.output + value.tokens.cacheRead + value.tokens.cacheWrite;
}

function resultLabel(value: string, t: Translator) {
  switch (value.toLowerCase()) {
    case "success":
    case "completed": return t.text("completedLabel");
    case "failed":
    case "error": return t.text("failedLabel");
    case "cancelled":
    case "canceled": return t.text("cancelledLabel");
    case "rejected": return t.text("rejectedLabel");
    default: return value;
  }
}

function ledgerLabel(value: string, t: Translator) {
  if (value === "usage") return t.text("ledgerUsage");
  if (value === "adjustment") return t.text("ledgerAdjustment");
  return value;
}

function outcomeTone(value: string): "success" | "danger" | "warning" | "neutral" {
  const normalized = value.toLowerCase();
  if (normalized.includes("success") || normalized.includes("complete")) return "success";
  if (normalized.includes("fail") || normalized.includes("error") || normalized.includes("reject")) return "danger";
  if (normalized.includes("cancel") || normalized.includes("limit")) return "warning";
  return "neutral";
}

function toFailure(error: unknown): ApiFailure {
  if (error instanceof ApiFailure) return error;
  return new ApiFailure(0, "request_failed");
}

function failureMessage(t: Translator, value: ApiFailure): string {
  if (value.status === 401 || value.status === 403 || value.code === "permission_denied" || value.code === "auth.permission_denied" || value.code === "auth.password_change_required") {
    return t.text("permissionDenied");
  }
  if (value.status === 400 || value.code === "invalid_query" || value.code === "invalid_request") return t.text("invalidQuery");
  if (value.code === "invalid_response" || value.code === "response_too_large") return t.text("invalidResponse");
  if (value.status === 0 || value.status >= 500 || value.code === "identity_unavailable" || value.code === "unavailable") return t.text("unavailable");
  return t.text("requestFailed");
}

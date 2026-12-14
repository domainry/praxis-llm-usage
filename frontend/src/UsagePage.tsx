import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type VisibilityState,
} from "@tanstack/react-table";
import { ChevronRight, Columns3, Database, ShieldCheck } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import {
  ApiFailure,
  getUsageOverview,
  listUsageInvocations,
  listUsageLedger,
  type CursorPage,
  type UsageInvocation,
  type UsageLedgerEntry,
  type UsageOverview,
  type UsageRange,
} from "./project-client";
import { Badge, Button, Checkbox, Dialog, DrawerContent, Popover, PopoverContent, PopoverTrigger, Select } from "./components/ui";
import { usageCapabilities, type PraxisUsageHost, type UsageScope } from "./contracts";
import { translator, type Translator } from "./i18n";

type Surface = "invocations" | "ledger";
type LoadState<T> = { loading: boolean; value?: T; error?: ApiFailure };
type CursorNavigation = { pageIndex: number; cursors: Array<string | undefined> };

const initialNavigation = (): CursorNavigation => ({ pageIndex: 0, cursors: [undefined] });

export function UsagePage({ host, scope }: { host: PraxisUsageHost; scope: UsageScope }) {
  const t = useMemo(() => translator(host.locale), [host.locale]);
  const [days, setDays] = useState(30);
  const [range, setRange] = useState<UsageRange>(() => rangeForDays(30));
  const [surface, setSurface] = useState<Surface>("invocations");
  const [overview, setOverview] = useState<LoadState<UsageOverview>>({ loading: true });
  const [invocations, setInvocations] = useState<LoadState<CursorPage<UsageInvocation>>>({ loading: true });
  const [ledger, setLedger] = useState<LoadState<CursorPage<UsageLedgerEntry>>>({ loading: false });
  const [invocationNavigation, setInvocationNavigation] = useState<CursorNavigation>(initialNavigation);
  const [ledgerNavigation, setLedgerNavigation] = useState<CursorNavigation>(initialNavigation);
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
    void listUsageInvocations(host, scope, range, cursor, controller.signal).then(
      (value) => setInvocations({ loading: false, value }),
      (error: unknown) => {
        if (!controller.signal.aborted) setInvocations((current) => ({ loading: false, value: current.value, error: toFailure(error) }));
      },
    );
    return () => controller.abort();
  }, [authorized, host, scope, invocationAttempt, invocationNavigation, range, surface]);

  useEffect(() => {
    if (!authorized || surface !== "ledger") return;
    const controller = new AbortController();
    setLedger((current) => ({ loading: true, value: current.value }));
    const cursor = ledgerNavigation.cursors[ledgerNavigation.pageIndex];
    void listUsageLedger(host, scope, range, cursor, controller.signal).then(
      (value) => setLedger({ loading: false, value }),
      (error: unknown) => {
        if (!controller.signal.aborted) setLedger((current) => ({ loading: false, value: current.value, error: toFailure(error) }));
      },
    );
    return () => controller.abort();
  }, [authorized, host, scope, ledgerAttempt, ledgerNavigation, range, surface]);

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

  return (
    <main className="pu-page">
      <header className="pu-page-header">
        <div>
          <p className="pu-eyebrow">{t.text("moduleEyebrow")}</p>
          <h1>{t.text(scope === "own" ? "ownTitle" : "tenantTitle")}</h1>
          <p className="pu-page-description">{t.text(scope === "own" ? "ownDescription" : "tenantDescription")}</p>
        </div>
        <label className="pu-range-control">
          <span>{t.text("rangeLabel")}</span>
          <Select
            value={days}
            onChange={(event) => changeRange(Number(event.target.value))}
            options={[
              { value: 7, label: t.text("range7") },
              { value: 30, label: t.text("range30") },
              { value: 90, label: t.text("range90") },
            ]}
          />
        </label>
      </header>

      <section className="pu-authority" aria-label={t.text("authorityTitle")}>
        <ShieldCheck aria-hidden="true" size={18} />
        <div>
          <h2>{t.text("authorityTitle")}</h2>
          <p>{t.text(scope === "own" ? "ownAuthority" : "tenantAuthority")}</p>
        </div>
        <span className="pu-authority-range">{t.dateTime(range.fromMs)} – {t.dateTime(range.toMs)}</span>
      </section>

      <OverviewStrip state={overview} scope={scope} t={t} onRetry={() => setOverviewAttempt((value) => value + 1)} />

      <section className="pu-workspace">
        <div className="pu-workspace-toolbar">
          <div className="pu-segment" role="tablist" aria-label={t.text("authorityTitle")}>
            <Button variant="ghost" role="tab" aria-selected={surface === "invocations"} onClick={() => setSurface("invocations")}>{t.text("invocationsTab")}</Button>
            <Button variant="ghost" role="tab" aria-selected={surface === "ledger"} onClick={() => setSurface("ledger")}>{t.text("ledgerTab")}</Button>
          </div>
          <span className="pu-source-note"><Database aria-hidden="true" size={14} />{t.text("authorityTitle")}</span>
        </div>

        {surface === "invocations" ? (
          <InvocationSurface
            state={invocations}
            navigation={invocationNavigation}
            setNavigation={setInvocationNavigation}
            scope={scope}
            t={t}
            onSelect={setSelectedInvocation}
            onRetry={retryActive}
          />
        ) : (
          <LedgerSurface
            state={ledger}
            navigation={ledgerNavigation}
            setNavigation={setLedgerNavigation}
            t={t}
            onSelect={setSelectedLedger}
            onRetry={retryActive}
          />
        )}
      </section>

      <InvocationDrawer value={selectedInvocation} onOpenChange={(open) => { if (!open) setSelectedInvocation(undefined); }} t={t} scope={scope} />
      <LedgerDrawer value={selectedLedger} onOpenChange={(open) => { if (!open) setSelectedLedger(undefined); }} t={t} />
    </main>
  );
}

function OverviewStrip({ state, scope, t, onRetry }: { state: LoadState<UsageOverview>; scope: UsageScope; t: Translator; onRetry(): void }) {
  if (!state.value && state.loading) {
    return <section className="pu-summary" aria-busy="true" aria-label={t.text("loading")}>
      {Array.from({ length: scope === "tenant" ? 5 : 4 }, (_, index) => <div className="pu-summary-item" key={index}><span className="pu-skeleton pu-skeleton-label" /><span className="pu-skeleton pu-skeleton-value" /></div>)}
    </section>;
  }
  if (!state.value && state.error) {
    return <StateMessage kind="error" message={failureMessage(t, state.error)} action={t.text("retry")} onAction={onRetry} />;
  }
  if (!state.value) return null;
  const value = state.value;
  const totalTokens = value.usage.inputTokens + value.usage.outputTokens + value.usage.cacheReadTokens + value.usage.cacheWriteTokens;
  const facts = [
    { label: t.text("remainingCredits"), value: t.number(value.balance.remainingCreditUnits), note: t.text("accountCount", { count: t.number(value.balance.accountCount) }) },
    { label: t.text("consumedCredits"), value: t.number(value.balance.consumedCreditUnits) },
    { label: t.text("invocationCount"), value: t.number(value.usage.invocationCount) },
    { label: t.text("totalTokens"), value: t.number(totalTokens) },
    ...(scope === "tenant" ? [{ label: t.text("providerCostMicros"), value: t.number(value.usage.providerCostMicros ?? 0) }] : []),
  ];
  return <section className="pu-summary" aria-busy={state.loading}>
    {facts.map((fact) => <div className="pu-summary-item" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong>{fact.note ? <small>{fact.note}</small> : null}</div>)}
    {state.error ? <div className="pu-summary-warning" role="status">{failureMessage(t, state.error)} <Button variant="ghost" onClick={onRetry}>{t.text("retry")}</Button></div> : null}
  </section>;
}

function InvocationSurface({ state, navigation, setNavigation, scope, t, onSelect, onRetry }: {
  state: LoadState<CursorPage<UsageInvocation>>;
  navigation: CursorNavigation;
  setNavigation(value: React.SetStateAction<CursorNavigation>): void;
  scope: UsageScope;
  t: Translator;
  onSelect(value: UsageInvocation): void;
  onRetry(): void;
}) {
  const [visibility, setVisibility] = useState<VisibilityState>({ protocol: false, route: false });
  const columns = useMemo<Array<ColumnDef<UsageInvocation>>>(() => [
    { id: "time", header: t.text("time"), cell: ({ row }) => <time dateTime={new Date(row.original.occurredAtMs).toISOString()}>{t.dateTime(row.original.occurredAtMs)}</time> },
    { id: "outcome", header: t.text("outcome"), cell: ({ row }) => <Badge tone={outcomeTone(row.original.outcome)}>{row.original.outcome}</Badge> },
    { id: "model", header: t.text("model"), cell: ({ row }) => <span className="pu-primary-cell"><strong>{row.original.providerModel}</strong><small>{row.original.provider}</small></span> },
    ...(scope === "tenant" ? [{ id: "user", header: t.text("user"), cell: ({ row }: { row: { original: UsageInvocation } }) => <code>{row.original.userId}</code> } satisfies ColumnDef<UsageInvocation>] : []),
    { id: "route", header: t.text("route"), cell: ({ row }) => <code>{row.original.routeKey}</code> },
    { id: "protocol", header: t.text("protocol"), cell: ({ row }) => row.original.protocol },
    { id: "tokens", header: t.text("tokens"), cell: ({ row }) => t.number(tokenTotal(row.original)) },
    { id: "trust", header: t.text("trust"), cell: ({ row }) => <Badge tone={row.original.usageTrusted ? "success" : "warning"}>{t.text(row.original.usageTrusted ? "trusted" : "untrusted")}</Badge> },
    { id: "charge", header: t.text("charge"), cell: ({ row }) => t.number(row.original.chargedCreditUnits) },
    { id: "details", header: "", enableHiding: false, cell: ({ row }) => <ChevronRight aria-hidden="true" size={17} /> },
  ], [scope, t]);
  const table = useReactTable({ data: state.value?.items ?? [], columns, getCoreRowModel: getCoreRowModel(), state: { columnVisibility: visibility }, onColumnVisibilityChange: setVisibility });
  return <DataSurface
    table={table}
    state={state}
    navigation={navigation}
    setNavigation={setNavigation}
    emptyMessage={t.text("emptyInvocations")}
    t={t}
    onRetry={onRetry}
    rowLabel={(value) => t.text("openDetails", { id: value.invocationId })}
    onSelect={onSelect}
  />;
}

function LedgerSurface({ state, navigation, setNavigation, t, onSelect, onRetry }: {
  state: LoadState<CursorPage<UsageLedgerEntry>>;
  navigation: CursorNavigation;
  setNavigation(value: React.SetStateAction<CursorNavigation>): void;
  t: Translator;
  onSelect(value: UsageLedgerEntry): void;
  onRetry(): void;
}) {
  const [visibility, setVisibility] = useState<VisibilityState>({ account: false, reference: false });
  const columns = useMemo<Array<ColumnDef<UsageLedgerEntry>>>(() => [
    { id: "time", header: t.text("time"), cell: ({ row }) => <time dateTime={new Date(row.original.createdAtMs).toISOString()}>{t.dateTime(row.original.createdAtMs)}</time> },
    { id: "type", header: t.text("type"), cell: ({ row }) => <Badge tone="neutral">{row.original.entryType}</Badge> },
    { id: "reference", header: t.text("referenceId"), cell: ({ row }) => <code>{row.original.referenceId}</code> },
    { id: "account", header: t.text("accountId"), cell: ({ row }) => <code>{row.original.accountId}</code> },
    { id: "delta", header: t.text("delta"), cell: ({ row }) => <span className={row.original.creditDeltaUnits < 0 ? "pu-negative" : "pu-positive"}>{t.signedNumber(row.original.creditDeltaUnits)}</span> },
    { id: "balance", header: t.text("balanceAfter"), cell: ({ row }) => t.number(row.original.remainingAfterUnits) },
    { id: "details", header: "", enableHiding: false, cell: () => <ChevronRight aria-hidden="true" size={17} /> },
  ], [t]);
  const table = useReactTable({ data: state.value?.items ?? [], columns, getCoreRowModel: getCoreRowModel(), state: { columnVisibility: visibility }, onColumnVisibilityChange: setVisibility });
  return <DataSurface
    table={table}
    state={state}
    navigation={navigation}
    setNavigation={setNavigation}
    emptyMessage={t.text("emptyLedger")}
    t={t}
    onRetry={onRetry}
    rowLabel={(value) => t.text("openDetails", { id: value.entryId })}
    onSelect={onSelect}
  />;
}

function DataSurface<T>({ table, state, navigation, setNavigation, emptyMessage, t, onRetry, rowLabel, onSelect }: {
  table: ReturnType<typeof useReactTable<T>>;
  state: LoadState<CursorPage<T>>;
  navigation: CursorNavigation;
  setNavigation(value: React.SetStateAction<CursorNavigation>): void;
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
      <span>{t.text("pageNumber", { page: navigation.pageIndex + 1 })}</span>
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
    <div className="pu-table-boundary" aria-busy={state.loading}>
      <table className="pu-table">
        <thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead>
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
          >{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}
        </tbody>
      </table>
      {state.loading && page ? <div className="pu-table-loading" role="status">{t.text("loading")}</div> : null}
    </div>
    {state.error && page ? <div className="pu-inline-error" role="status">{failureMessage(t, state.error)} <Button variant="ghost" onClick={onRetry}>{t.text("retry")}</Button></div> : null}
    <div className="pu-pagination">
      <span>{t.text("pageNumber", { page: navigation.pageIndex + 1 })}</span>
      <div>
        <Button onClick={previous} disabled={navigation.pageIndex === 0 || state.loading}>{t.text("previous")}</Button>
        <Button onClick={next} disabled={!page?.nextCursor || state.loading}>{t.text("next")}</Button>
      </div>
    </div>
  </>;
}

function InvocationDrawer({ value, onOpenChange, t, scope }: { value?: UsageInvocation; onOpenChange(open: boolean): void; t: Translator; scope: UsageScope }) {
  return <Dialog open={Boolean(value)} onOpenChange={onOpenChange}>
    {value ? <DrawerContent title={t.text("invocationDetails")} description={t.text("invocationDetailsDescription")} closeLabel={t.text("close")}>
      <DetailList values={[
        [t.text("invocationId"), value.invocationId],
        [t.text("requestId"), value.requestId],
        ...(scope === "tenant" ? [[t.text("userId"), value.userId ?? ""] as [string, string]] : []),
        [t.text("route"), value.routeKey],
        [t.text("provider"), value.provider],
        [t.text("providerModel"), value.providerModel],
        [t.text("protocol"), value.protocol],
        [t.text("outcome"), value.outcome],
        [t.text("reachedProvider"), t.text(value.reachedProvider ? "yes" : "no")],
        [t.text("usageSource"), value.usageSource],
        [t.text("usageTrusted"), t.text(value.usageTrusted ? "trusted" : "untrusted")],
        [t.text("inputTokens"), t.number(value.tokens.input)],
        [t.text("outputTokens"), t.number(value.tokens.output)],
        [t.text("cacheReadTokens"), t.number(value.tokens.cacheRead)],
        [t.text("cacheWriteTokens"), t.number(value.tokens.cacheWrite)],
        [t.text("chargedCredits"), t.number(value.chargedCreditUnits)],
        ...(scope === "tenant" ? [[t.text("providerCostMicros"), t.number(value.providerCostMicros ?? 0)] as [string, string]] : []),
        [t.text("occurredAt"), t.dateTime(value.occurredAtMs)],
        [t.text("recordedAt"), t.dateTime(value.recordedAtMs)],
      ]} />
    </DrawerContent> : null}
  </Dialog>;
}

function LedgerDrawer({ value, onOpenChange, t }: { value?: UsageLedgerEntry; onOpenChange(open: boolean): void; t: Translator }) {
  return <Dialog open={Boolean(value)} onOpenChange={onOpenChange}>
    {value ? <DrawerContent title={t.text("ledgerDetails")} description={t.text("ledgerDetailsDescription")} closeLabel={t.text("close")}>
      <DetailList values={[
        [t.text("entryId"), value.entryId],
        [t.text("accountId"), value.accountId],
        [t.text("referenceId"), value.referenceId],
        [t.text("entryType"), value.entryType],
        [t.text("creditDelta"), t.signedNumber(value.creditDeltaUnits)],
        [t.text("consumedAfter"), t.number(value.consumedAfterUnits)],
        [t.text("remainingAfter"), t.number(value.remainingAfterUnits)],
        [t.text("createdAt"), t.dateTime(value.createdAtMs)],
      ]} />
    </DrawerContent> : null}
  </Dialog>;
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

import {BudgetTabs,budgetTitle} from "./BudgetTabs";
import { getCoreRowModel, useReactTable, flexRender, type ColumnDef } from "@tanstack/react-table";
import { Plus, RefreshCw } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
	ApiFailure, validAlerts,listZeroUsageAccounts,type ZeroUsageAccountRow,
	adjustUsageCredits,
	createTopupRequest,
	createUsagePolicy,
	listTopupRequests,
	listUsagePolicies,

	updateUsagePolicy,
	type CreatePolicyInput,
	type PolicyScopeType,
	type TopupRequest,
	type UsagePolicy,
} from "./project-client";
import { Badge, Button, Dialog, Input, ModalContent, RowActions, Select, Textarea, type RowActionItem } from "./components/ui";
import { usageManagementCapabilities, type PraxisUsageHost } from "./contracts";
import { translator, type Translator } from "./i18n";

type LoadState = { loading: boolean; items: UsagePolicy[]; nextCursor?: string; error?: ApiFailure };
type FieldErrors = Record<string, string>;

const identifier = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/;

function subjectDirectory(host: PraxisUsageHost, scope: PolicyScopeType) {
  if (scope === "tenant") return undefined;
  return host.choices?.[scope === "role" ? "roles" : scope === "organization" ? "organizations" : "members"];
}

export function PolicyPage({ host }: { host: PraxisUsageHost }) {
	const t = useMemo(() => translator(host.locale), [host.locale]);
	const [state, setState] = useState<LoadState>({ loading: true, items: [] });
	const [attempt, setAttempt] = useState(0);
	const [pageIndex, setPageIndex] = useState(0);
	const [cursors, setCursors] = useState<Array<string | undefined>>([undefined]);
	const [pageSize, setPageSize] = useState(20);
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("all");
	const [scope, setScope] = useState("all");
	const [createOpen, setCreateOpen] = useState(false);
	const [editing, setEditing] = useState<UsagePolicy>();
	const [adjusting, setAdjusting] = useState<UsagePolicy>();
	const [togglingId, setTogglingId] = useState<string>();
	const [toggleError, setToggleError] = useState<string>();
	const [notice, setNotice] = useState("");
	const [activeTab, setActiveTab] = useState<"policies" | "topups">(host.openTopups || host.initialTab==="topups" ? "topups" : "policies");
	const [topups, setTopups] = useState<{ loading: boolean; items: TopupRequest[]; total: number; error?: string }>({ loading: false, items: [], total: 0 });
	const [topupPage, setTopupPage] = useState(1);
	const [topupPageSize, setTopupPageSize] = useState(20);
	const [topupStatus, setTopupStatus] = useState("");
	const [topupAttempt, setTopupAttempt] = useState(0);
	const [topupFormOpen, setTopupFormOpen] = useState(false);
	const [topupDraft, setTopupDraft] = useState({ scopeType: "user" as PolicyScopeType, subjectId: "", targetPeriod: new Date().toISOString().slice(0, 7), requestedDeltaUnits: "500", reason: "" });
	const [topupBusy, setTopupBusy] = useState(false);
	const createTriggerRef = useRef<HTMLButtonElement>(null);
	const editTriggerRef = useRef<HTMLButtonElement>(null);
	const adjustmentTriggerRef = useRef<HTMLButtonElement>(null);
	const canManage = host.hasCapability(usageManagementCapabilities.policyManage);
	const canAdjust = host.hasCapability(usageManagementCapabilities.creditAdjust);

	useEffect(() => {
		if (!canManage) return;
		const controller = new AbortController();
		setState((current) => ({ ...current, loading: true, error: undefined }));
		void listUsagePolicies(host, cursors[pageIndex], controller.signal, pageSize).then(
			(value) => setState({ loading: false, items: value.items, nextCursor: value.nextCursor }),
			(error: unknown) => {
				if (!controller.signal.aborted) setState((current) => ({ ...current, loading: false, error: toFailure(error) }));
			},
		);
		return () => controller.abort();
	}, [attempt, canManage, host, cursors, pageIndex, pageSize]);

	useEffect(() => {
		if (!canManage || activeTab !== "topups") return;
		const controller = new AbortController();
		setTopups((cur) => ({ ...cur, loading: true, error: undefined }));
		void listTopupRequests(host, { page: topupPage, pageSize: topupPageSize, status: topupStatus || undefined, scope: "tenant" }, controller.signal).then(
			(res) => setTopups({ loading: false, items: res.items, total: res.total }),
			(error: unknown) => {
				if (!controller.signal.aborted) setTopups((cur) => ({ ...cur, loading: false, error: error instanceof Error ? error.message : String(error) }));
			},
		);
		return () => controller.abort();
	}, [activeTab, canManage, host, topupPage, topupPageSize, topupStatus, topupAttempt]);

	async function submitTopup(event: React.FormEvent) {
		event.preventDefault();
		const delta = Number(topupDraft.requestedDeltaUnits);
		if (!Number.isSafeInteger(delta) || delta <= 0 || !topupDraft.reason.trim()) {
			setToggleError("请填写大于 0 的追加额度和申请原因");
			return;
		}
		setTopupBusy(true);
		setToggleError(undefined);
		try {
			await createTopupRequest(host, {
				scopeType: topupDraft.scopeType,
				subjectId: topupDraft.subjectId.trim(),
				targetPeriod: topupDraft.targetPeriod.trim(),
				requestedDeltaUnits: delta,
				reason: topupDraft.reason.trim(),
			});
			setTopupFormOpen(false);
			setTopupDraft((cur) => ({ ...cur, subjectId: "", reason: "" }));
			setNotice("追加额度申请已提交");
			setTopupAttempt((v) => v + 1);
		} catch (err) {
			setToggleError(err instanceof ApiFailure && err.status===422 ? "该对象没有启用的月度预算策略，请先在预算策略中设置。" : "提交失败，请检查申请对象、周期和额度。");
		} finally {
			setTopupBusy(false);
		}
	}

	const [subjects, setSubjects] = useState<Map<string,string>>(new Map());
	useEffect(() => {
		const controller = new AbortController();
		setSubjects(new Map());
		const scopes = new Set([...state.items, ...topups.items].map(item => item.scopeType));
		for (const scope of scopes) {
			const source = subjectDirectory(host, scope);
			if (!source) continue;
			void source(controller.signal).then(options => {
				if (controller.signal.aborted) return;
				setSubjects(previous => {
					const names = new Map(previous);
					for (const option of options) names.set(scope + ":" + option.value, option.label);
					return names;
				});
			}).catch(() => { /* Keep the policy identifiable when the directory is unavailable. */ });
		}
		return () => controller.abort();
	}, [host, state.items, topups.items]);

	const filtered = useMemo(() => {
		const term = search.trim().toLowerCase();
		return state.items.filter((policy) =>
			(status === "all" || policy.status === status) &&
			(scope === "all" || policy.scopeType === scope) &&
			(term === "" || subjects.get(policy.scopeType + ":" + policy.subjectId)?.toLowerCase().includes(term) || policy.policyId.toLowerCase().includes(term) || policy.subjectId?.toLowerCase().includes(term)),
		);
	}, [scope, search, state.items, status, subjects]);

	async function togglePolicyStatus(policy: UsagePolicy) {
		setTogglingId(policy.policyId);
		setToggleError(undefined);
		try {
			const nextStatus = policy.status === "active" ? "disabled" : "active";
			await updateUsagePolicy(host, { policyId: policy.policyId, expectedRevision: policy.revision, alertThresholds: policy.alertThresholds, baseCreditUnits: policy.baseCreditUnits, status: nextStatus });
			completed(t.text("policySaved"));
		} catch (error) {
			setToggleError(writeFailure(t, toFailure(error)));
		} finally {
			setTogglingId(undefined);
		}
	}

  const [balances,setBalances]=useState(new Map<string,ZeroUsageAccountRow>());
  const canRead = host.hasCapability("usage.tenant.read");
  useEffect(()=>{
    if(!canRead || !canManage)return;
    const controller=new AbortController();
    setBalances(new Map());
    void Promise.all(["daily","monthly"].map(period=>listZeroUsageAccounts(host,period,controller.signal,"tenant")))
      .then(pages=>{if(!controller.signal.aborted)setBalances(new Map(pages.flat().map(row=>[row.matchedPolicyId,row])))})
      .catch(()=>{if(!controller.signal.aborted)setToggleError("本期余额读取失败，请刷新重试。")});
    return ()=>controller.abort();
  },[host,canRead,canManage,activeTab,attempt,topupAttempt]);

	const columns = useMemo<Array<ColumnDef<UsagePolicy>>>(() => [
		{ accessorKey: "policyId", header: t.locale==="zh-CN"?"策略名称":t.text("policyId"), cell: ({ row }) => <code>{row.original.policyId}</code> },
		{ id: "scope", header: t.text("scope"), cell: ({ row }) => {
			const labelKey = row.original.scopeType === "tenant" ? "scopeTenant" : row.original.scopeType === "organization" ? "scopeOrgUnit" : row.original.scopeType === "role" ? "scopeRole" : "scopeUser";
			return <span className="pu-primary-cell"><strong>{t.text(labelKey)}</strong>{row.original.subjectId ? <small>{subjects.get(row.original.scopeType + ":" + row.original.subjectId) ?? row.original.subjectId}</small> : null}</span>;
		} },
		{ id: "period", header: t.text("period"), cell: ({ row }) => t.text(row.original.period === "daily" ? "periodDaily" : "periodMonthly") },
		{ accessorKey: "baseCreditUnits", header: t.text("baseCredits"), cell: ({ row }) => <>{t.number(row.original.baseCreditUnits)}{row.original.alertThresholds && <small> · Webhook {row.original.alertThresholds.split(",").join("% / ")}%</small>}</> },
    ...(canRead?[{id:"balance",header:"本期已用 / 剩余（使用率）",cell:({row})=>{
      const balance=balances.get(row.original.policyId);
      if(!balance)return "—";
      const pct=balance.effectiveCredits>0 ? Math.round(balance.usedCredits*100/balance.effectiveCredits)+"%" : "—";
      return <span>{t.number(balance.usedCredits)} / {t.number(balance.remainingCredits)} · {pct}</span>
    }} as ColumnDef<UsagePolicy>]:[]),
		{ id: "status", header: t.text("status"), cell: ({ row }) => <Badge tone={row.original.status === "active" ? "success" : "neutral"}>{t.text(row.original.status === "active" ? "statusActive" : "statusDisabled")}</Badge> },
		{
			id: "actions",
			header: t.text("actions"),
			cell: ({ row }) => {
				const policy = row.original;
				const busy = togglingId === policy.policyId;
				const actions: RowActionItem[] = [
					{ key: "edit", label: t.text("editPolicy"), disabled: busy, onClick: (event) => { editTriggerRef.current = event.currentTarget; setEditing(policy); } },
					...(canAdjust && policy.status === "active" ? [{ key: "adjust", label: t.text("adjustCredits"), disabled: busy, onClick: (event: React.MouseEvent<HTMLButtonElement>) => { adjustmentTriggerRef.current = event.currentTarget; setAdjusting(policy); } }] : []),
					{ key: "toggle", label: t.text(policy.status === "active" ? "disableAction" : "enableAction"), variant: policy.status === "active" ? "danger" : "default", disabled: busy, onClick: () => { void togglePolicyStatus(policy); } },
				];
				return <RowActions moreLabel={t.text("moreActions")} actions={actions} />;
			},
		},
	], [canAdjust, t, togglingId, subjects, canRead, balances]);
	const hasFilters = Boolean(search.trim()) || status !== "all" || scope !== "all";
	const table = useReactTable({ data: filtered, columns, getCoreRowModel: getCoreRowModel() });

	if (!canManage) return <main className="pu-page"><div className="pu-state pu-state--denied" role="alert"><p>{t.text("permissionDenied")}</p></div></main>;

	function completed(message: string) {
		setNotice(message);
		setPageIndex(0);
		setCursors([undefined]);
		setAttempt((value) => value + 1);
	}

	return <main className="pu-page">
		<header className="pu-page-header">
			<div className="praxis-title"><h1>{budgetTitle(host)}</h1><praxis-tip label={t.text("policyTitle")} text={t.text("policyDescription")} /></div>
			<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
				{activeTab === "policies" ? (
					<Button ref={createTriggerRef} variant="primary" onClick={() => setCreateOpen(true)}><Plus aria-hidden="true" size={16} />{t.text("createPolicy")}</Button>
				) : (
					<Button variant="primary" onClick={() => setTopupFormOpen((v) => !v)}><Plus aria-hidden="true" size={16} />发起追加申请</Button>
				)}
			</div>
		</header>

    <BudgetTabs host={host} current={activeTab} select={next=>{
      if(next==="policies"||next==="topups"){setActiveTab(next);setNotice("");setToggleError(undefined)}
      else host.openModelPage?.("/usage/tenant",next)
    }}/>
    {activeTab==="policies" && <p className="pu-budget-note">每日和每月额度分别校验。个人策略优先，多角色取基础额度最高的一项。企业和部门共享预算同时生效，任一适用账户耗尽即暂停调用。</p>}
		{notice ? <div className="pu-notice" role="status">{notice}</div> : null}
		{toggleError ? <div className="pu-inline-error" role="alert">{toggleError}</div> : null}
		{activeTab === "topups" ? (
			<section className="pu-workspace" aria-label="追加额度审批">
				{topupFormOpen ? (
					<form className="pu-form" onSubmit={submitTopup} style={{ padding: "12px", marginBottom: "12px", border: "1px solid var(--border, #e2e8f0)", borderRadius: "8px" }}>
						<div className="pu-form-grid">
							<label>{t.text("scope")}<Select value={topupDraft.scopeType} onChange={(e) => setTopupDraft({ ...topupDraft, scopeType: e.target.value as PolicyScopeType, subjectId: "" })} options={[{ value: "user", label: t.text("scopeUser") }, { value: "organization", label: t.text("scopeOrgUnit") }, { value: "role", label: t.text("scopeRole") }, { value: "tenant", label: t.text("scopeTenant") }]} /></label>
							{topupDraft.scopeType !== "tenant" && <label key={topupDraft.scopeType}>{t.text("subjectId")}{subjectDirectory(host,topupDraft.scopeType)
                ? <praxis-choice config={{ label:t.text("subjectId"),value:topupDraft.subjectId,load:subjectDirectory(host,topupDraft.scopeType)!,onPick:subjectId=>setTopupDraft({...topupDraft,subjectId}) }} />
                : <Input value={topupDraft.subjectId} onChange={(e) => setTopupDraft({ ...topupDraft, subjectId: e.target.value })} />}</label>}
							<label>目标周期<Input type="month" required value={topupDraft.targetPeriod} onChange={(e) => setTopupDraft({ ...topupDraft, targetPeriod: e.target.value })} placeholder="2026-12" /></label>
							<label>追加额度<Input inputMode="numeric" value={topupDraft.requestedDeltaUnits} onChange={(e) => setTopupDraft({ ...topupDraft, requestedDeltaUnits: e.target.value })} /></label>
						</div>
						<label>申请原因<Input value={topupDraft.reason} onChange={(e) => setTopupDraft({ ...topupDraft, reason: e.target.value })} placeholder="请说明业务用途与周期需求" /></label>
						<div className="pu-modal-actions">
							<Button type="button" onClick={() => setTopupFormOpen(false)} disabled={topupBusy}>{t.text("cancel")}</Button>
							<Button variant="primary" type="submit" disabled={topupBusy}>提交申请</Button>
						</div>
					</form>
				) : null}
				<div className="pu-policy-toolbar">
					<Select aria-label="审批状态" value={topupStatus} onChange={(e) => { setTopupStatus(e.target.value); setTopupPage(1); }} options={[{ value: "", label: "全部状态" }, { value: "pending", label: "待审批" }, { value: "approved", label: "已通过" }, { value: "rejected", label: "已驳回" }]} />
					<Button onClick={() => setTopupAttempt((v) => v + 1)} disabled={topups.loading}><RefreshCw aria-hidden="true" size={15} />{t.text("refresh")}</Button>
				</div>
				<div className="pu-table-boundary" aria-busy={topups.loading}>
					<table className="pu-table">
						<thead><tr><th>申请 ID</th><th>范围 / 对象</th><th>周期</th><th>追加额度</th>{canRead&&<th>本期已用 / 剩余</th>}<th>原因</th><th>状态</th><th>操作</th></tr></thead>
						<tbody>
							{topups.error ? <tr><td colSpan={canRead?8:7}><div className="pu-state pu-state--error">{topups.error}</div></td></tr> : null}
							{!topups.loading && !topups.error && topups.items.length === 0 ? <tr><td colSpan={canRead?8:7}><div className="pu-state pu-state--empty">暂无追加额度申请</div></td></tr> : null}
							{topups.items.map((req) => (
								<tr key={req.requestId}>
									<td><code>{req.requestId}</code></td>
									<td><strong>{t.text(req.scopeType === "tenant" ? "scopeTenant" : req.scopeType === "role" ? "scopeRole" : req.scopeType === "organization" ? "scopeOrgUnit" : "scopeUser")}</strong>{req.subjectId ? <small> / {subjects.get(req.scopeType + ":" + req.subjectId) ?? req.subjectId}</small> : null}</td>
									<td>{req.targetPeriod}</td>
									<td>+{t.number(req.requestedDeltaUnits)}</td>
									{canRead&&<td>{(()=>{const b=balances.get(req.policyId??"");return b?t.number(b.usedCredits)+" / "+t.number(b.remainingCredits):"—"})()}</td>}
                  <td>{req.reason}</td>
									<td><Badge tone={req.status === "approved" ? "success" : req.status === "rejected" ? "danger" : "neutral"}>{({approved:"已通过",pending:"待审批",rejected:"已拒绝"} as Record<string,string>)[req.status]??req.status}</Badge></td>
									<td>
										{req.status === "pending" ? (<a href="#company/approvals">前往审批中心</a>) : <span>{req.reviewerId || "-"}</span>}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<footer className="pu-pagination">
					<span>共 {topups.total} 条 · 第 {topupPage} 页</span>
					<div className="pu-pagination__controls">
						<label><span>{t.text("rowsPerPage")}</span><Select aria-label={t.text("rowsPerPage")} value={topupPageSize} onChange={(e) => { setTopupPageSize(Number(e.target.value)); setTopupPage(1); }} options={[{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }]} /></label>
						<Button disabled={topupPage <= 1 || topups.loading} onClick={() => setTopupPage((p) => Math.max(1, p - 1))}>{t.text("previous")}</Button>
						<Button disabled={topupPage * topupPageSize >= topups.total || topups.loading} onClick={() => setTopupPage((p) => p + 1)}>{t.text("next")}</Button>
					</div>
				</footer>
			</section>
		) : (
		<section className="pu-workspace" aria-label={t.text("policyTitle")}>
			<div className="pu-policy-toolbar">
				<label><span className="pu-sr-only">{t.text("searchPolicies")}</span><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.text("searchThisPage")} type="search" /></label>
				<Select
					aria-label={t.text("status")}
					value={status}
					onChange={(event) => setStatus(event.target.value)}
					options={[
						{ value: "all", label: t.text("allStatuses") },
						{ value: "active", label: t.text("statusActive") },
						{ value: "disabled", label: t.text("statusDisabled") },
					]}
				/>
				<Select
					aria-label={t.text("scope")}
					value={scope}
					onChange={(event) => setScope(event.target.value)}
					options={[
						{ value: "all", label: t.text("allScopes") },
						{ value: "tenant", label: t.text("scopeTenant") },
						{ value: "organization", label: t.text("scopeOrgUnit") },
						{ value: "role", label: t.text("scopeRole") },
						{ value: "user", label: t.text("scopeUser") },
					]}
				/>
				{hasFilters && <Button variant="ghost" onClick={() => { setSearch(""); setStatus("all"); setScope("all"); }}>{t.text("filterReset")}</Button>}
				<Button onClick={() => setAttempt((value) => value + 1)} disabled={state.loading}><RefreshCw aria-hidden="true" size={15} />{t.text("refresh")}</Button>
			</div>
			<div className="pu-table-boundary" data-praxis-records aria-busy={state.loading}>
				<table className="pu-table"><thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead>
					<tbody>{state.error && state.items.length === 0 ? <tr><td colSpan={columns.length}><div className="pu-state pu-state--error" role="alert"><p>{t.text("policyLoadFailed")}</p><Button onClick={() => setAttempt((value) => value + 1)}>{t.text("retry")}</Button></div></td></tr> : null}
					{!state.loading && !state.error && filtered.length === 0 ? <tr><td colSpan={columns.length}><div className="pu-state pu-state--empty"><p>{t.text(hasFilters ? "noMatch" : "emptyPolicies")}</p></div></td></tr> : null}
					{table.getRowModel().rows.map((row) => <tr key={row.id}>{row.getVisibleCells().map((cell) => <td key={cell.id} data-label={typeof cell.column.columnDef.header === "string" ? cell.column.columnDef.header : undefined}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}</tbody>
				</table>
				{state.loading ? <div className="pu-table-loading" role="status">{t.text("loading")}</div> : null}
			</div>
			{(state.items.length > 0 || pageIndex > 0) && <footer className="pu-pagination"><span>{t.text("pageNumber", { page: pageIndex + 1 })}</span><div className="pu-pagination__controls"><label><span>{t.text("rowsPerPage")}</span><Select aria-label={t.text("rowsPerPage")} value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPageIndex(0); setCursors([undefined]); }} options={[{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }, { value: 100, label: "100" }]} /></label><Button disabled={pageIndex === 0 || state.loading} onClick={() => setPageIndex((value) => Math.max(0, value - 1))}>{t.text("previous")}</Button><Button disabled={!state.nextCursor || state.loading} onClick={() => { if (!state.nextCursor) return; const next = pageIndex + 1; setCursors((current) => { const values = current.slice(0, next); values[next] = state.nextCursor; return values; }); setPageIndex(next); }}>{t.text("next")}</Button></div></footer>}
		</section>
		)}
			<PolicyDialog open={createOpen} onOpenChange={setCreateOpen} host={host} t={t} restoreFocusRef={createTriggerRef} onComplete={() => completed(t.text("policySaved"))} />
			<PolicyDialog open={Boolean(editing)} onOpenChange={(open) => { if (!open) setEditing(undefined); }} host={host} t={t} policy={editing} restoreFocusRef={editTriggerRef} onComplete={() => completed(t.text("policySaved"))} />
			<AdjustmentDialog open={Boolean(adjusting)} onOpenChange={(open) => { if (!open) setAdjusting(undefined); }} host={host} t={t} policy={adjusting} restoreFocusRef={adjustmentTriggerRef} onComplete={() => completed(t.text("adjustmentSaved"))} />
	</main>;
}

function PolicyDialog({ open, onOpenChange, host, t, policy, restoreFocusRef, onComplete }: { open: boolean; onOpenChange(open: boolean): void; host: PraxisUsageHost; t: Translator; policy?: UsagePolicy; restoreFocusRef: React.RefObject<HTMLElement | null>; onComplete(): void }) {
	const [values, setValues] = useState<CreatePolicyInput>({ policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 });
	const [status, setStatus] = useState<"active" | "disabled">("active");
	const [errors, setErrors] = useState<FieldErrors>({});
	const [failure, setFailure] = useState<ApiFailure>();
	const [submitting, setSubmitting] = useState(false);
	const summaryRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;
		setValues(policy ? { policyId: policy.policyId, scopeType: policy.scopeType, subjectId: policy.subjectId ?? "", period: policy.period, alertThresholds: policy.alertThresholds, baseCreditUnits: policy.baseCreditUnits } : { policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 });
		setStatus(policy?.status ?? "active");
		setErrors({}); setFailure(undefined); setSubmitting(false);
	}, [open, policy]);

	async function submit(event: React.FormEvent) {
		event.preventDefault();
		const next = validatePolicy(values, t);
		setErrors(next);
		if (Object.keys(next).length > 0) { queueMicrotask(() => summaryRef.current?.focus()); return; }
		setSubmitting(true); setFailure(undefined);
		try {
			if (policy) await updateUsagePolicy(host, { policyId: policy.policyId, expectedRevision: policy.revision, alertThresholds: values.alertThresholds, baseCreditUnits: values.baseCreditUnits, status });
			else await createUsagePolicy(host, values);
			onOpenChange(false); onComplete();
		} catch (error) { setFailure(toFailure(error)); }
		finally { setSubmitting(false); }
	}

	const quotaPresets: Array<{ label: string; policyId: string; scopeType: PolicyScopeType; period: "daily" | "monthly"; baseCreditUnits: number }> = [
		{ label: "企业默认月额度 (500万)", policyId: "quota-tenant-monthly", scopeType: "tenant", period: "monthly", baseCreditUnits: 5_000_000 },
		{ label: "研发成员月额度 (50万)", policyId: "quota-dev-monthly", scopeType: "role", period: "monthly", baseCreditUnits: 500_000 },
		{ label: "高级工程师月额度 (200万)", policyId: "quota-senior-monthly", scopeType: "role", period: "monthly", baseCreditUnits: 2_000_000 },
		{ label: "每日防刷限额 (10万/天)", policyId: "quota-daily-cap", scopeType: "tenant", period: "daily", baseCreditUnits: 100_000 },
	];

		return <Dialog open={open} onOpenChange={(value) => { if (!submitting) onOpenChange(value); }}><ModalContent title={t.text(policy ? "editPolicy" : "createPolicy")} description={t.text(policy ? "policyEditDescription" : "policyCreateDescription")} closeLabel={t.text("close")} restoreFocusRef={restoreFocusRef}>
		<form className="pu-form" noValidate onSubmit={submit}>
			{!policy ? (
				<label>额度模板
					<Select aria-label="额度模板" disabled={submitting} placeholder="选择模板或手动填写"
						value={quotaPresets.find(p => p.policyId === values.policyId && p.scopeType === values.scopeType &&
							p.period === values.period && p.baseCreditUnits === values.baseCreditUnits)?.policyId ?? ""}
						options={quotaPresets.map(p => ({value: p.policyId, label: p.label}))}
						onValueChange={id => {
							const preset = quotaPresets.find(p => p.policyId === id);
							if (!preset) return;
							setValues(cur => ({ ...cur, policyId: id, scopeType: preset.scopeType, period: preset.period,
								subjectId: cur.scopeType === preset.scopeType ? cur.subjectId : "", baseCreditUnits: preset.baseCreditUnits }));
						}} />
				</label>
			) : null}
			<FormErrorSummary ref={summaryRef} errors={errors} failure={failure} t={t} />
			<label>{t.text("policyId")}<Input name="policyId" aria-invalid={errors.policyId ? true : undefined} disabled={Boolean(policy)} autoFocus={!policy} value={values.policyId} onChange={(event) => setValues({ ...values, policyId: event.target.value })} />{errors.policyId ? <small className="pu-field-error">{errors.policyId}</small> : null}</label>
			<div className="pu-form-grid"><label>{t.text("scope")}<Select disabled={Boolean(policy)} value={values.scopeType} onChange={(event) => setValues({ ...values, scopeType: event.target.value as PolicyScopeType, subjectId: "" })} options={[{ value: "tenant", label: t.text("scopeTenant") }, { value: "organization", label: t.text("scopeOrgUnit") }, { value: "role", label: t.text("scopeRole") }, { value: "user", label: t.text("scopeUser") }]} /></label>
			<label>{t.text("period")}<Select disabled={Boolean(policy)} value={values.period} onChange={(event) => setValues({ ...values, period: event.target.value as "daily" | "monthly" })} options={[{ value: "daily", label: t.text("periodDaily") }, { value: "monthly", label: t.text("periodMonthly") }]} /></label></div>
			{values.scopeType !== "tenant" ? <label key={values.scopeType}>{t.text("subjectId")}{!policy && subjectDirectory(host,values.scopeType) ? <praxis-choice config={{ label: t.text("subjectId"), value: values.subjectId, load: subjectDirectory(host,values.scopeType)!,
        onPick: subjectId => setValues({ ...values, subjectId }) }} /> : <Input aria-invalid={errors.subjectId ? true : undefined} disabled={Boolean(policy)} value={values.subjectId} onChange={(event) => setValues({ ...values, subjectId: event.target.value })} />}{errors.subjectId ? <small className="pu-field-error">{errors.subjectId}</small> : null}</label> : null}
			<label>{t.text("baseCredits")}<Input inputMode="numeric" aria-invalid={errors.baseCreditUnits ? true : undefined} value={values.baseCreditUnits || ""} onChange={(event) => setValues({ ...values, baseCreditUnits: Number(event.target.value) })} />{errors.baseCreditUnits ? <small className="pu-field-error">{errors.baseCreditUnits}</small> : null}</label>
			<label>{t.locale==="zh-CN"?"额度用到多少时提醒（%）":"Webhook thresholds (%)"}
              <Input placeholder="80,100" value={values.alertThresholds ?? ""} onChange={event => setValues({...values,alertThresholds:event.target.value.replace(/，/g,",").replace(/ /g,"")})}/>
            </label>
            <small>{t.locale==="zh-CN"?"例如填写 80,100，额度用到 80% 和 100% 时各提醒一次。每个周期最多设置 8 档，留空关闭。接收地址由运维人员配置。":"Leave blank to disable. Up to 8 increasing percentages, comma separated. Each fires once per billing period on settlement. The operator configures the destination."}</small>
            {policy ? <label>{t.text("status")}<Select value={status} onChange={(event) => setStatus(event.target.value as "active" | "disabled")} options={[{ value: "active", label: t.text("statusActive") }, { value: "disabled", label: t.text("statusDisabled") }]} /></label> : null}
			<div className="pu-modal-actions"><Button type="button" onClick={() => onOpenChange(false)} disabled={submitting}>{t.text("cancel")}</Button><Button variant="primary" type="submit" disabled={submitting}>{t.text(submitting ? "submitting" : policy ? "save" : "create")}</Button></div>
		</form>
	</ModalContent></Dialog>;
}

function AdjustmentDialog({ open, onOpenChange, host, t, policy, restoreFocusRef, onComplete }: { open: boolean; onOpenChange(open: boolean): void; host: PraxisUsageHost; t: Translator; policy?: UsagePolicy; restoreFocusRef: React.RefObject<HTMLElement | null>; onComplete(): void }) {
	const [amount, setAmount] = useState("");
	const [direction, setDirection] = useState<1 | -1>(1);
	const delta = /^\d+$/.test(amount) ? Number(amount) * direction : 0;
	 const [reason, setReason] = useState(""); const [adjustmentId, setAdjustmentId] = useState("");
	const [errors, setErrors] = useState<FieldErrors>({}); const [failure, setFailure] = useState<ApiFailure>(); const [submitting, setSubmitting] = useState(false);
	const summaryRef = useRef<HTMLDivElement>(null);
	useEffect(() => { if (open) { setAmount(""); setDirection(1); setReason(""); setAdjustmentId(newAdjustmentID()); setErrors({}); setFailure(undefined); setSubmitting(false); } }, [open]);
	async function submit(event: React.FormEvent) {
		event.preventDefault();
		const next: FieldErrors = {};
		if (!Number.isSafeInteger(delta) || delta === 0) next.delta = t.text("nonZeroDelta");
		if (reason.trim() !== reason || reason.length === 0 || reason.length > 256 || /[<>\u0000-\u001f\u007f]/.test(reason)) next.reason = t.text("plainTextReason");
		setErrors(next); if (Object.keys(next).length > 0) { queueMicrotask(() => summaryRef.current?.focus()); return; }
		if (!policy) return;
		setSubmitting(true); setFailure(undefined);
		try { await adjustUsageCredits(host, { adjustmentId, policyId: policy.policyId, creditDeltaUnits: delta, reason }); onOpenChange(false); onComplete(); }
		catch (error) { setFailure(toFailure(error)); }
		finally { setSubmitting(false); }
	}
		return <Dialog open={open} onOpenChange={(value) => { if (!submitting) onOpenChange(value); }}><ModalContent title={t.text("adjustCredits")} description={t.text("adjustDescription")} closeLabel={t.text("close")} restoreFocusRef={restoreFocusRef}>
		<form className="pu-form" noValidate onSubmit={submit}><div className="pu-context-row"><code>{policy?.policyId}</code></div><FormErrorSummary ref={summaryRef} errors={errors} failure={failure} t={t} />
			<fieldset className="pu-delta" disabled={submitting}>
				<legend>{t.text("creditDirection")}</legend>
				<div>{([1, -1] as const).map(sign => (
					<label key={sign}>
						<input type="radio" name="direction" value={sign} checked={sign === direction} onChange={() => setDirection(sign)} />
						{t.text(sign === 1 ? "creditIncrease" : "creditDecrease")}
					</label>
				))}</div>
			</fieldset>
			<label><span className="praxis-title">{t.text("creditDelta")}<praxis-tip label={t.text("creditDelta")} text={t.text("currentPeriodOnly")} /></span><Input autoFocus inputMode="numeric" disabled={submitting} value={amount} onChange={event => setAmount(event.target.value)} />{errors.delta ? <small className="pu-field-error">{errors.delta}</small> : null}</label>
			{Number.isSafeInteger(delta) && delta !== 0 && <output className="pu-delta-preview">{t.text("creditChangePreview")} <strong>{delta > 0 ? "+" : ""}{delta}</strong></output>}
			<label>{t.text("adjustmentReason")}<Textarea rows={4} aria-invalid={errors.reason ? true : undefined} value={reason} onChange={(event) => setReason(event.target.value)} />{errors.reason ? <small className="pu-field-error">{errors.reason}</small> : null}</label>
			<div className="pu-modal-actions"><Button type="button" onClick={() => onOpenChange(false)} disabled={submitting}>{t.text("cancel")}</Button><Button variant="primary" type="submit" disabled={submitting}>{t.text(submitting ? "submitting" : "applyAdjustment")}</Button></div>
		</form>
	</ModalContent></Dialog>;
}

const FormErrorSummary = React.forwardRef<HTMLDivElement, { errors: FieldErrors; failure?: ApiFailure; t: Translator }>(function FormErrorSummary({ errors, failure, t }, ref) {
	const messages = Object.values(errors);
	if (!failure && messages.length === 0) return null;
	return <div className="pu-form-errors" role="alert" tabIndex={-1} ref={ref}><strong>{t.text("formProblem")}</strong><ul>{failure ? <li>{writeFailure(t, failure)}</li> : null}{messages.map((message) => <li key={message}>{message}</li>)}</ul></div>;
});

// Mirrors the backend MaxPolicyBaseCreditUnits guard against accidental near-unlimited quotas.
const MAX_BASE_CREDIT_UNITS = 1_000_000_000_000;

function validatePolicy(value: CreatePolicyInput, t: Translator): FieldErrors {
	const errors: FieldErrors = {};
	if (!validAlerts(value.alertThresholds ?? "")) errors.thresholds = t.locale==="zh-CN"?"请检查阈值，例如 80,100":"Check thresholds, e.g. 80,100";
	if (!identifier.test(value.policyId)) errors.policyId = value.policyId ? t.text("identifierInvalid") : t.text("fieldRequired");
	if (value.scopeType !== "tenant" && !identifier.test(value.subjectId)) errors.subjectId = value.subjectId ? t.text("identifierInvalid") : t.text("fieldRequired");
	if (!Number.isSafeInteger(value.baseCreditUnits) || value.baseCreditUnits < 1) errors.baseCreditUnits = t.text("positiveCredits");
	else if (value.baseCreditUnits > MAX_BASE_CREDIT_UNITS) errors.baseCreditUnits = t.text("creditsTooLarge");
	return errors;
}

function newAdjustmentID(): string {
	const bytes = new Uint8Array(16); crypto.getRandomValues(bytes);
	return `adjustment-${Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function toFailure(error: unknown): ApiFailure { return error instanceof ApiFailure ? error : new ApiFailure(0, "request_failed"); }
function writeFailure(t: Translator, failure: ApiFailure): string {
	if (failure.code === "base_credit_units_too_large") return t.text("creditsTooLarge");
	if (failure.status === 400) return t.text("invalidPolicyRequest");
	if (failure.status === 422) return t.locale==="zh-CN"?"组织尚未配置 Webhook 接收地址，请联系部署管理员。":"Ask the operator to configure the organization webhook.";
	if (failure.status === 409) return t.text("conflictMessage");
	if (failure.status === 429) return t.text("rateLimitMessage");
	if (failure.status === 401 || failure.status === 403) return t.text("permissionDenied");
	if (failure.code === "identity_unavailable" || failure.code === "rate_limit_unavailable") return t.text("identityUnavailable");
	return t.text("unavailable");
}

import { getCoreRowModel, useReactTable, flexRender, type ColumnDef } from "@tanstack/react-table";
import { Pencil, Plus, RefreshCw, SlidersHorizontal } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
	ApiFailure,
	adjustUsageCredits,
	createUsagePolicy,
	listUsagePolicies,
	updateUsagePolicy,
	type CreatePolicyInput,
	type UsagePolicy,
} from "./project-client";
import { Badge, Button, Dialog, Input, ModalContent, Select, Textarea } from "./components/ui";
import { usageManagementCapabilities, type PraxisUsageHost } from "./contracts";
import { translator, type Translator } from "./i18n";

type LoadState = { loading: boolean; items: UsagePolicy[]; nextCursor?: string; error?: ApiFailure };
type FieldErrors = Record<string, string>;

const identifier = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/;

export function PolicyPage({ host }: { host: PraxisUsageHost }) {
	const t = useMemo(() => translator(host.locale), [host.locale]);
	const [state, setState] = useState<LoadState>({ loading: true, items: [] });
	const [attempt, setAttempt] = useState(0);
	const [pageIndex, setPageIndex] = useState(0);
	const [cursors, setCursors] = useState<Array<string | undefined>>([undefined]);
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("all");
	const [scope, setScope] = useState("all");
	const [createOpen, setCreateOpen] = useState(false);
	const [editing, setEditing] = useState<UsagePolicy>();
	const [adjusting, setAdjusting] = useState<UsagePolicy>();
	const [notice, setNotice] = useState("");
	const createTriggerRef = useRef<HTMLButtonElement>(null);
	const editTriggerRef = useRef<HTMLButtonElement>(null);
	const adjustmentTriggerRef = useRef<HTMLButtonElement>(null);
	const canManage = host.hasCapability(usageManagementCapabilities.policyManage);
	const canAdjust = host.hasCapability(usageManagementCapabilities.creditAdjust);

	useEffect(() => {
		if (!canManage) return;
		const controller = new AbortController();
		setState((current) => ({ ...current, loading: true, error: undefined }));
		void listUsagePolicies(host, cursors[pageIndex], controller.signal).then(
			(value) => setState({ loading: false, items: value.items, nextCursor: value.nextCursor }),
			(error: unknown) => {
				if (!controller.signal.aborted) setState((current) => ({ ...current, loading: false, error: toFailure(error) }));
			},
		);
		return () => controller.abort();
	}, [attempt, canManage, host, cursors, pageIndex]);

	const filtered = useMemo(() => {
		const term = search.trim().toLowerCase();
		return state.items.filter((policy) =>
			(status === "all" || policy.status === status) &&
			(scope === "all" || policy.scopeType === scope) &&
			(term === "" || policy.policyId.toLowerCase().includes(term) || policy.subjectId?.toLowerCase().includes(term)),
		);
	}, [scope, search, state.items, status]);

	const columns = useMemo<Array<ColumnDef<UsagePolicy>>>(() => [
		{ accessorKey: "policyId", header: t.text("policyId"), cell: ({ row }) => <code>{row.original.policyId}</code> },
		{ id: "scope", header: t.text("scope"), cell: ({ row }) => <span className="pu-primary-cell"><strong>{t.text(row.original.scopeType === "tenant" ? "scopeTenant" : "scopeUser")}</strong>{row.original.subjectId ? <small>{row.original.subjectId}</small> : null}</span> },
		{ id: "period", header: t.text("period"), cell: ({ row }) => t.text(row.original.period === "daily" ? "periodDaily" : "periodMonthly") },
		{ accessorKey: "baseCreditUnits", header: t.text("baseCredits"), cell: ({ row }) => t.number(row.original.baseCreditUnits) },
		{ id: "status", header: t.text("status"), cell: ({ row }) => <Badge tone={row.original.status === "active" ? "success" : "neutral"}>{t.text(row.original.status === "active" ? "statusActive" : "statusDisabled")}</Badge> },
		{ accessorKey: "revision", header: t.text("revision") },
			{ id: "actions", header: t.text("actions"), cell: ({ row }) => <div className="pu-row-actions">
				<Button variant="ghost" onClick={(event) => { editTriggerRef.current = event.currentTarget; setEditing(row.original); }}><Pencil aria-hidden="true" size={14} />{t.text("editPolicy")}</Button>
				{canAdjust && row.original.status === "active" ? <Button variant="ghost" onClick={(event) => { adjustmentTriggerRef.current = event.currentTarget; setAdjusting(row.original); }}><SlidersHorizontal aria-hidden="true" size={14} />{t.text("adjustCredits")}</Button> : null}
		</div> },
	], [canAdjust, t]);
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
			<div><p className="pu-eyebrow">{t.text("moduleEyebrow")}</p><h1>{t.text("policyTitle")}</h1><p className="pu-page-description">{t.text("policyDescription")}</p></div>
				<Button ref={createTriggerRef} variant="primary" onClick={() => setCreateOpen(true)}><Plus aria-hidden="true" size={16} />{t.text("createPolicy")}</Button>
		</header>
		<div className="pu-authority"><span>{t.text("policyBoundary")}</span></div>
		{notice ? <div className="pu-notice" role="status">{notice}</div> : null}
		<section className="pu-workspace" aria-label={t.text("policyTitle")}>
			<div className="pu-policy-toolbar">
				<label><span className="pu-sr-only">{t.text("searchPolicies")}</span><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.text("searchPolicies")} /></label>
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
						{ value: "user", label: t.text("scopeUser") },
					]}
				/>
				<Button onClick={() => setAttempt((value) => value + 1)} disabled={state.loading}><RefreshCw aria-hidden="true" size={15} />{t.text("refresh")}</Button>
			</div>
			<div className="pu-table-boundary" aria-busy={state.loading}>
				<table className="pu-table"><thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead>
					<tbody>{state.error && state.items.length === 0 ? <tr><td colSpan={columns.length}><div className="pu-state pu-state--error" role="alert"><p>{t.text("policyLoadFailed")}</p><Button onClick={() => setAttempt((value) => value + 1)}>{t.text("retry")}</Button></div></td></tr> : null}
					{!state.loading && !state.error && filtered.length === 0 ? <tr><td colSpan={columns.length}><div className="pu-state pu-state--empty"><p>{t.text("emptyPolicies")}</p></div></td></tr> : null}
					{table.getRowModel().rows.map((row) => <tr key={row.id}>{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}</tbody>
				</table>
				{state.loading ? <div className="pu-table-loading" role="status">{t.text("loading")}</div> : null}
			</div>
			<div className="pu-pagination"><span>{t.text("pageNumber", { page: pageIndex + 1 })}</span><div><Button disabled={pageIndex === 0 || state.loading} onClick={() => setPageIndex((value) => Math.max(0, value - 1))}>{t.text("previous")}</Button><Button disabled={!state.nextCursor || state.loading} onClick={() => { if (!state.nextCursor) return; const next = pageIndex + 1; setCursors((current) => { const values = current.slice(0, next); values[next] = state.nextCursor; return values; }); setPageIndex(next); }}>{t.text("next")}</Button></div></div>
		</section>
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
		setValues(policy ? { policyId: policy.policyId, scopeType: policy.scopeType, subjectId: policy.subjectId ?? "", period: policy.period, baseCreditUnits: policy.baseCreditUnits } : { policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 });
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
			if (policy) await updateUsagePolicy(host, { policyId: policy.policyId, expectedRevision: policy.revision, baseCreditUnits: values.baseCreditUnits, status });
			else await createUsagePolicy(host, values);
			onOpenChange(false); onComplete();
		} catch (error) { setFailure(toFailure(error)); }
		finally { setSubmitting(false); }
	}

		return <Dialog open={open} onOpenChange={(value) => { if (!submitting) onOpenChange(value); }}><ModalContent title={t.text(policy ? "editPolicy" : "createPolicy")} description={t.text(policy ? "policyEditDescription" : "policyCreateDescription")} closeLabel={t.text("close")} restoreFocusRef={restoreFocusRef}>
		<form className="pu-form" noValidate onSubmit={submit}>
			<FormErrorSummary ref={summaryRef} errors={errors} failure={failure} t={t} />
			<label>{t.text("policyId")}<Input name="policyId" disabled={Boolean(policy)} autoFocus={!policy} value={values.policyId} onChange={(event) => setValues({ ...values, policyId: event.target.value })} />{errors.policyId ? <small className="pu-field-error">{errors.policyId}</small> : null}</label>
			<div className="pu-form-grid"><label>{t.text("scope")}<Select disabled={Boolean(policy)} value={values.scopeType} onChange={(event) => setValues({ ...values, scopeType: event.target.value as "tenant" | "user", subjectId: "" })} options={[{ value: "tenant", label: t.text("scopeTenant") }, { value: "user", label: t.text("scopeUser") }]} /></label>
			<label>{t.text("period")}<Select disabled={Boolean(policy)} value={values.period} onChange={(event) => setValues({ ...values, period: event.target.value as "daily" | "monthly" })} options={[{ value: "daily", label: t.text("periodDaily") }, { value: "monthly", label: t.text("periodMonthly") }]} /></label></div>
			{values.scopeType === "user" ? <label>{t.text("subjectId")}<Input disabled={Boolean(policy)} value={values.subjectId} onChange={(event) => setValues({ ...values, subjectId: event.target.value })} />{errors.subjectId ? <small className="pu-field-error">{errors.subjectId}</small> : null}</label> : null}
			<label>{t.text("baseCredits")}<Input inputMode="numeric" value={values.baseCreditUnits || ""} onChange={(event) => setValues({ ...values, baseCreditUnits: Number(event.target.value) })} />{errors.baseCreditUnits ? <small className="pu-field-error">{errors.baseCreditUnits}</small> : null}</label>
			{policy ? <label>{t.text("status")}<Select value={status} onChange={(event) => setStatus(event.target.value as "active" | "disabled")} options={[{ value: "active", label: t.text("statusActive") }, { value: "disabled", label: t.text("statusDisabled") }]} /></label> : null}
			<div className="pu-modal-actions"><Button type="button" onClick={() => onOpenChange(false)} disabled={submitting}>{t.text("cancel")}</Button><Button variant="primary" type="submit" disabled={submitting}>{t.text(submitting ? "submitting" : policy ? "save" : "create")}</Button></div>
		</form>
	</ModalContent></Dialog>;
}

function AdjustmentDialog({ open, onOpenChange, host, t, policy, restoreFocusRef, onComplete }: { open: boolean; onOpenChange(open: boolean): void; host: PraxisUsageHost; t: Translator; policy?: UsagePolicy; restoreFocusRef: React.RefObject<HTMLElement | null>; onComplete(): void }) {
	const [delta, setDelta] = useState(0); const [reason, setReason] = useState(""); const [adjustmentId, setAdjustmentId] = useState("");
	const [errors, setErrors] = useState<FieldErrors>({}); const [failure, setFailure] = useState<ApiFailure>(); const [submitting, setSubmitting] = useState(false);
	const summaryRef = useRef<HTMLDivElement>(null);
	useEffect(() => { if (open) { setDelta(0); setReason(""); setAdjustmentId(newAdjustmentID()); setErrors({}); setFailure(undefined); setSubmitting(false); } }, [open]);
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
		<form className="pu-form" noValidate onSubmit={submit}><div className="pu-context-row"><code>{policy?.policyId}</code><span>{t.text("currentPeriodOnly")}</span></div><FormErrorSummary ref={summaryRef} errors={errors} failure={failure} t={t} />
			<label>{t.text("creditDelta")}<Input autoFocus inputMode="numeric" value={delta || ""} onChange={(event) => setDelta(Number(event.target.value))} />{errors.delta ? <small className="pu-field-error">{errors.delta}</small> : null}</label>
			<label>{t.text("adjustmentReason")}<Textarea rows={4} value={reason} onChange={(event) => setReason(event.target.value)} />{errors.reason ? <small className="pu-field-error">{errors.reason}</small> : null}</label>
			<div className="pu-modal-actions"><Button type="button" onClick={() => onOpenChange(false)} disabled={submitting}>{t.text("cancel")}</Button><Button variant="primary" type="submit" disabled={submitting}>{t.text(submitting ? "submitting" : "applyAdjustment")}</Button></div>
		</form>
	</ModalContent></Dialog>;
}

const FormErrorSummary = React.forwardRef<HTMLDivElement, { errors: FieldErrors; failure?: ApiFailure; t: Translator }>(function FormErrorSummary({ errors, failure, t }, ref) {
	const messages = Object.values(errors);
	if (!failure && messages.length === 0) return null;
	return <div className="pu-form-errors" role="alert" tabIndex={-1} ref={ref}><strong>{t.text("formProblem")}</strong><ul>{failure ? <li>{writeFailure(t, failure)}</li> : null}{messages.map((message) => <li key={message}>{message}</li>)}</ul></div>;
});

function validatePolicy(value: CreatePolicyInput, t: Translator): FieldErrors {
	const errors: FieldErrors = {};
	if (!identifier.test(value.policyId)) errors.policyId = value.policyId ? t.text("identifierInvalid") : t.text("fieldRequired");
	if (value.scopeType === "user" && !identifier.test(value.subjectId)) errors.subjectId = value.subjectId ? t.text("identifierInvalid") : t.text("fieldRequired");
	if (!Number.isSafeInteger(value.baseCreditUnits) || value.baseCreditUnits < 1) errors.baseCreditUnits = t.text("positiveCredits");
	return errors;
}

function newAdjustmentID(): string {
	const bytes = new Uint8Array(16); crypto.getRandomValues(bytes);
	return `adjustment-${Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function toFailure(error: unknown): ApiFailure { return error instanceof ApiFailure ? error : new ApiFailure(0, "request_failed"); }
function writeFailure(t: Translator, failure: ApiFailure): string {
	if (failure.status === 409) return t.text("conflictMessage");
	if (failure.status === 429) return t.text("rateLimitMessage");
	if (failure.status === 401 || failure.status === 403) return t.text("permissionDenied");
	if (failure.code === "identity_unavailable" || failure.code === "rate_limit_unavailable") return t.text("identityUnavailable");
	return t.text("unavailable");
}

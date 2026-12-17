import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { PolicyPage } from "./PolicyPage";
import type { PraxisUsageHost } from "./contracts";

const policy = {
	policy_id: "policy-a", scope_type: "tenant", period: "monthly",
	base_credit_units: 100, status: "active", revision: 1,
};

describe("Usage policy management work surface", () => {
	it("loads the compact policy table and creates through a modal without tenant input", async () => {
		const requests: Array<Parameters<PraxisUsageHost["request"]>[0]> = [];
		const host = policyHost(requests, false);
		render(<PolicyPage host={host} />);
		assert.equal(await screen.findByText("policy-a").then(Boolean), true);
		assert.equal(screen.queryByRole("button", { name: "Adjust credits" }), null);

		fireEvent.click(screen.getByRole("button", { name: "Create policy" }));
		assert.equal(await screen.findByRole("dialog").then(Boolean), true);
		assert.equal(screen.queryByLabelText(/tenant/i), null);
		fireEvent.change(screen.getByLabelText("Policy ID"), { target: { value: "policy-b" } });
		fireEvent.change(screen.getByLabelText("Base credits"), { target: { value: "250" } });
		const thresholds = screen.getByLabelText("Webhook thresholds (%)");
        fireEvent.change(thresholds,{target:{value:"80,80"}});
        fireEvent.click(screen.getByRole("button", { name: "Create" }));
        assert.ok(await screen.findByText(/Check thresholds/));
        assert.equal(requests.some(r=>r.path.endsWith("/create")),false);
        fireEvent.change(thresholds,{target:{value:"80,100"}});
        fireEvent.click(screen.getByRole("button", { name: "Create" }));

		await waitFor(() => assert.equal(requests.some((request) => request.path.endsWith("/tenant/policies/create")), true));
		const write = requests.find((request) => request.path.endsWith("/tenant/policies/create"));
		assert.equal(new Headers(write?.init?.headers).get("Idempotency-Key"), "policy-b");
		assert.equal(JSON.parse(String(write?.init?.body)).alert_thresholds, "80,100");
        assert.equal(String(write?.init?.body).includes("tenant_id"), false);
	});

	it("shows adjustment only with the exact capability", async () => {
		render(<PolicyPage host={policyHost([], true)} />);
		assert.equal(await screen.findByRole("button", { name: "Adjust credits" }).then(Boolean), true);
	});

	it("keeps dialog focus inside errors and restores the invoking action on Escape", async () => {
		render(<PolicyPage host={policyHost([], true)} />);
		await screen.findByText("policy-a");
		const trigger = screen.getByRole("button", { name: "Create policy" });
		trigger.focus();
		fireEvent.click(trigger);
		const dialog = await screen.findByRole("dialog");
		fireEvent.click(screen.getByRole("button", { name: "Create" }));
		await waitFor(() => assert.equal(document.activeElement === screen.getByRole("alert"), true));
		fireEvent.keyDown(dialog, { key: "Escape", code: "Escape" });
		await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
		assert.equal(document.activeElement === trigger, true);
	});
});

function policyHost(requests: Array<Parameters<PraxisUsageHost["request"]>[0]>, canAdjust: boolean): PraxisUsageHost {
	return {
		locale: "en-US",
		hasCapability: (capability) => capability === "usage.policy.manage" || canAdjust && capability === "usage.credit.adjust",
		async request(input) {
			requests.push(input);
			if (input.init?.method === "POST") {
				const body = JSON.parse(String(input.init.body)) as Record<string, unknown>;
				return new Response(JSON.stringify({ ...policy, policy_id: body.policy_id, base_credit_units: body.base_credit_units, replayed: false }), { status: 201, headers: { "Content-Type": "application/json" } });
			}
			return new Response(JSON.stringify({ items: [policy] }), { status: 200, headers: { "Content-Type": "application/json" } });
		},
	};
}

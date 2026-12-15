# Usage module visual contract

The Usage module is a quiet, evidence-first enterprise work area inside the Praxis Console shell. It owns no sidebar or top bar.

- Use the Console semantic font stack and neutral surface hierarchy.
- Keep one thin-bordered workspace, one compact summary strip, and one active data table.
- Reserve green, amber, and red for a labeled status; never communicate state by color alone.
- Use tabular numerals for credits, costs, token counts, and timestamps.
- Open invocation and ledger evidence in a right drawer. Do not create duplicate detail routes.
- At narrow widths, reflow controls and summary facts before allowing the table boundary to scroll horizontally.
- Do not add a chart until the Usage backend owns and returns an authorized time-series projection.

The detailed product, interaction, security, accessibility, and state contract is in `docs/ui-design/usage.md`.

- Place the invoicing period next to its selector. Use four metrics for personal usage and five for organizations. Missing cost has no numeric value.
- Both record views use the same Console tabs above the workspace. Preserve visible column choices, localized field names and row details in the compact layout. Keep policy search scoped to the loaded page.

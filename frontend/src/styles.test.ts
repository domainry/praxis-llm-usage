import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const css = readFileSync(new URL("./styles.css", import.meta.url), "utf8");

describe("Usage visual contract", () => {
  it("keeps modal and drawer content above their shared overlay", () => {
    const overlay = numericDeclaration(".pu-overlay", "z-index");
    const modal = numericDeclaration(".pu-modal", "z-index");
    const drawer = numericDeclaration(".pu-drawer", "z-index");
    assert.ok(modal > overlay);
    assert.ok(drawer > overlay);
    assert.ok(numericDeclaration(".pu-select-content", "z-index") > Math.max(modal, drawer));
    assert.ok(numericDeclaration(".pu-popover", "z-index") > Math.max(modal, drawer));
  });

  it("defines every module-scoped CSS custom property it consumes", () => {
    const defined = new Set(Array.from(css.matchAll(/--(pu-[a-z0-9-]+)\s*:/g), (match) => match[1]));
    const used = new Set(Array.from(css.matchAll(/var\(--(pu-[a-z0-9-]+)\)/g), (match) => match[1]));
    for (const property of used) assert.ok(defined.has(property), `undefined CSS custom property --${property}`);
  });
});

function numericDeclaration(selector: string, property: string): number {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rule = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(rule?.[1], `missing CSS rule ${selector}`);
  const declaration = rule[1].match(new RegExp(`${property}\\s*:\\s*(\\d+)`));
  assert.ok(declaration?.[1], `missing numeric ${property} in ${selector}`);
  return Number(declaration[1]);
}

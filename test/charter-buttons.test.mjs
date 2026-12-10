// ha-* charter: no filled button. A button is an outline on a see-through face; the main action of a block (and a
// popup's validation) has an accent outline and accent text, the delete action the same in red; the list tabs are
// text tabs, the active one underlined; tiles have a 10 px radius.
import assert from "node:assert/strict";
import { test } from "node:test";
import { todoCardSource, todoPanelSource } from "./source.mjs";

const source = `${todoCardSource}\n${todoPanelSource}`;

const rule = (sel) => source.match(new RegExp(`(?:^|[}\\s])${sel.replace(/[.()[\]"=]/g, "\\$&")} \\{([^}]*)\\}`))?.[1] ?? "";

test("charter: no filled button", () => {
  for (const sel of [".btn", ".preset", ".sort"]) {
    assert.match(rule(sel), /background: transparent/, sel);
    assert.match(rule(sel), /border: 1px solid color-mix\(in srgb, var\(--primary-text-color, #212121\) 18%, transparent\)/, sel);
    assert.match(rule(sel), /border-radius: 18px/, sel);
    assert.match(rule(sel), /font-weight: 500/, sel);
  }
  for (const sel of [".btn.primary", ".btn.active", ".btn.danger", ".preset.on", '.sort[aria-pressed="true"]']) {
    assert.doesNotMatch(rule(sel), /background/, sel);
    assert.match(rule(sel), /border-color: color-mix\(in srgb, var\(--td-\w+\) 60%, transparent\)/, sel);
  }
});

test("charter: text tabs, tiles with a 10 px radius", () => {
  assert.match(rule(".tab"), /background: transparent/);
  assert.doesNotMatch(rule('.tab[aria-selected="true"]'), /background/);
  assert.match(rule('.tab[aria-selected="true"]'), /border-bottom-color: var\(--td-accent\)/);
  assert.match(rule(".tile"), /border-radius: 10px/);
  assert.match(rule(".ptile"), /border-radius: 10px/);
});

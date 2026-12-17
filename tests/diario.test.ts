import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, demoSummary, level } from "../src/diario.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo diary averages and trend", () => {
  const s = demoSummary();
  assert.equal(s.count, 6);
  assert.equal(s.averages.mood, 6.08);
  assert.equal(s.averages.sleep, 6.83);
  assert.equal(s.bestDay, "2026-12-15");
  assert.equal(s.hardestDay, "2026-12-12");
  assert.ok(s.topTags.includes("home"));
  assert.ok(s.tips.includes("protect_sleep"));
});
test("levels", () => {
  assert.equal(level(1), "rising");
  assert.equal(level(0), "steady");
  assert.equal(level(-1), "dipping");
});
test("errors", () => {
  assert.throws(() => analyze({ entries: [] }));
  assert.throws(() => analyze({ entries: [{ date: "x", mood: 1, energy: 1, sensory: 1, sleep_hours: 7, tags: [] }] }));
  assert.throws(() => analyze({ entries: [{ date: "2026-01-01", mood: 99, energy: 1, sensory: 1, sleep_hours: 7, tags: [] }] }));
});
test("example file", () => {
  const raw = JSON.parse(readFileSync(new URL("../exemplo/diario.json", import.meta.url), "utf-8"));
  assert.equal(analyze(raw).count, 6);
});
test("chart deterministic", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("2026-12-15"));
});

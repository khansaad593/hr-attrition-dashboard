import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { toEmployees, filterEmployees, rate, groupBy, band, INCOME_BANDS, TENURE_BANDS } from "../docs/stats.js";

const all = toEmployees(JSON.parse(readFileSync(new URL("../docs/data.json", import.meta.url))));

test("overall attrition", () => {
  const r = rate(all);
  assert.equal(r.employees, 1470);
  assert.equal(r.leavers, 237);
});
test("every grouping counts each employee once", () => {
  for (const g of [groupBy(all, "JobRole"), band(all, "MonthlyIncome", INCOME_BANDS), band(all, "YearsAtCompany", TENURE_BANDS)])
    assert.equal(g.reduce((n, x) => n + x.employees, 0), 1470);
});
test("filters combine", () => {
  const f = filterEmployees(all, { department: "Sales", overtime: "Yes" });
  assert.ok(f.length > 0 && f.every((e) => e.Department === "Sales" && e.OverTime === "Yes"));
});
test("an empty group has no rate", () => assert.equal(rate([]).pct, null));

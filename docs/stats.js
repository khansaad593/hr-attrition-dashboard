// Pure calculations, kept apart from the page so they can be tested.
export const INCOME_BANDS = [["Under 3k", 0, 3000], ["3k to 5k", 3000, 5000], ["5k to 10k", 5000, 10000], ["10k and over", 10000, Infinity]];
export const TENURE_BANDS = [["0 to 1 year", 0, 2], ["2 to 5 years", 2, 6], ["6 to 10 years", 6, 11], ["11+ years", 11, Infinity]];

export function toEmployees({ columns, rows }) {
  return rows.map((row) => Object.fromEntries(columns.map((c, i) => [c, row[i]])));
}

export function filterEmployees(employees, { department, overtime }) {
  return employees.filter((e) =>
    (department === "All" || e.Department === department) && (overtime === "All" || e.OverTime === overtime));
}

export function rate(employees) {
  const leavers = employees.filter((e) => e.Attrition === "Yes").length;
  return { employees: employees.length, leavers, pct: employees.length ? (100 * leavers) / employees.length : null };
}

export function groupBy(employees, key) {
  const groups = new Map();
  for (const e of employees) groups.set(e[key], [...(groups.get(e[key]) ?? []), e]);
  return [...groups].map(([label, list]) => ({ label, ...rate(list) })).sort((a, b) => b.pct - a.pct);
}

export function band(employees, key, bands) {
  return bands.map(([label, low, high]) => ({ label, ...rate(employees.filter((e) => e[key] >= low && e[key] < high)) }))
    .filter((g) => g.employees > 0);
}

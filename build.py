"""Validate the HR data, summarise it with SQL and write the small file the dashboard reads."""
import json
import sqlite3
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).parent
COLUMNS = ["Attrition", "Department", "JobRole", "OverTime", "MonthlyIncome", "YearsAtCompany"]

SUMMARY_SQL = """
SELECT Department AS department,
       COUNT(*) AS employees,
       SUM(Attrition = 'Yes') AS leavers,
       ROUND(100.0 * AVG(Attrition = 'Yes'), 1) AS attrition_pct,
       ROUND(100.0 * AVG(CASE WHEN OverTime = 'Yes' THEN Attrition = 'Yes' END), 1) AS overtime_attrition_pct,
       ROUND(100.0 * AVG(CASE WHEN OverTime = 'No'  THEN Attrition = 'Yes' END), 1) AS no_overtime_attrition_pct
FROM employees
GROUP BY Department
UNION ALL
SELECT 'All', COUNT(*), SUM(Attrition = 'Yes'), ROUND(100.0 * AVG(Attrition = 'Yes'), 1),
       ROUND(100.0 * AVG(CASE WHEN OverTime = 'Yes' THEN Attrition = 'Yes' END), 1),
       ROUND(100.0 * AVG(CASE WHEN OverTime = 'No'  THEN Attrition = 'Yes' END), 1)
FROM employees
"""


def load():
    df = pd.read_csv(ROOT / "data" / "hr_attrition.csv", encoding="utf-8-sig")
    assert df["EmployeeNumber"].is_unique, "duplicate employees"
    assert df[COLUMNS].notna().all().all(), "missing values"
    return df


def summarise(df):
    with sqlite3.connect(":memory:") as con:
        df.to_sql("employees", con, index=False)
        return pd.read_sql(SUMMARY_SQL, con)


def main():
    df = load()
    print(summarise(df).to_string(index=False))
    payload = {"columns": COLUMNS, "rows": df[COLUMNS].values.tolist()}
    (ROOT / "docs" / "data.json").write_text(json.dumps(payload, separators=(",", ":")))


if __name__ == "__main__":
    main()

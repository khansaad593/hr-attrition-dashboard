# HR Attrition Dashboard

An interactive web dashboard showing which employees leave, with filters for department and overtime.

![Dashboard](screenshot.png)

## Findings

- **16.1% of 1,470 employees left.**
- **Overtime:** 30.5% of people working overtime left, compared with 10.4% of those who did not.
- **Sales Representatives** had the highest rate of any role, at 39.8%.
- **Early exits:** 34.9% of people with 0 to 1 year at the company left.

These are patterns, not proof of cause. Roles, pay and overtime overlap.

## How it works

- `build.py` checks the data, summarises it with SQL and writes a small data file.
- `docs/` holds the dashboard, in plain HTML, CSS and JavaScript with no libraries.
- `docs/stats.js` holds the calculations, so they can be tested separately from the page.

It adapts to phones and dark mode.

## Run it

```
pip install -r requirements.txt
python build.py
python -m http.server 8000 -d docs
```

Then open http://localhost:8000. To run the tests, use `npm test` (Node 20 or later).

**Tools:** Python, SQL, JavaScript, HTML, CSS
**Data:** IBM HR Analytics sample data (fictional employees), from [IBM's repository](https://github.com/IBM/employee-attrition-aif360)

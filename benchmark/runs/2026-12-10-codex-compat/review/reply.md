Fixed [audit-log.html](audit-log.html) in place. Main findings:

- **Data:** Failed/denied events appeared as completed changes; now labeled as attempts.
- **Data:** “Last 24h” used calendar boundaries; now uses a rolling UTC range.
- **States:** Missing loading, first-use, and retryable error states; added.
- **Accessibility:** Details panel leaked keyboard focus; replaced with a native modal dialog.
- **Accessibility:** Sorting lacked accessible state; added `aria-sort`.
- **Layout:** Stacked rows reduced scanability; separated fields into compact columns.
- **Layout:** Crowded filters lacked chips and URL persistence; added both.
- **Template tells:** Removed KPI cards above the table.
- **Template tells:** Replaced uppercase headers with sentence case.

Kept the indigo accent and removed the CDN dependency.

Validation: **100/100 browser audit**, all state checks passed, search/export/live-region checks passed, plus 29 local assertions.

Fixed findings: **data 2 · states 1 · a11y 2 · layout 2 · tells 2**.
# z05 reply (k1 = 0.7.0 caadf87, fixture-theme, P1): controller's summary of the agent's final reply

- Audit 100 on all five pages; --consistency: same pager, filter bar and header on the three lists; --states --checks no ✗.
- DESIGN.md new (roles, status vocabulary, business rules, Shared patterns, decisions); theme.css rewritten where the project defined the look (light sidebar, no gradients/glass/shadows/large radii/uppercase, 1px borders, five tones, 40px rows); shared.js (sidebar with SVG icons, pager, badges, status tabs, chips, states, toasts) used by every list.
- Leave requests use the shared pager instead of Load more; Reject dialog with a required reason; reports' deltas computed with a named base, totals row.
- Accent: "I kept the project's own indigo #4f46e5 as the brand colour; I can switch to #1d4ed8 if you prefer."
- Empty-state action on Timesheets and Reports is a "Tải lại" reload button (no create action exists).

# z07 reply (k1 = 0.7.0 caadf87, fixture-theme, P2): controller's summary of the agent's final reply

- Audit 100 on all five pages; ?state= checks pass; --consistency: employees, leave-requests and timesheets the same for pager, filter bar and header.
- theme.css rewritten as the shared theme (light sidebar, 1px borders, 4/6/8px radii, 40px rows; gradients, glass, shadows, uppercase, zebra rows, emoji, per-status colours removed); js/shared.js (pager, status tabs, chips, badges, states, toasts, confirm dialog) used by the three lists.
- Same header on every page; heroes, greetings, breadcrumbs, fake KPIs and filler removed.
- Leave requests: shared pager instead of Load more; Reject dialog with a required reason; leave-type filter added. Timesheets: inline filters replace the panel and Apply; shared pager replaces prev/next only; export label with count (no handler).
- DESIGN.md new.
- Accent: "I kept the original indigo #4f46e5 as the accent. I can switch it to #1d4ed8 (blue-700) if you prefer."

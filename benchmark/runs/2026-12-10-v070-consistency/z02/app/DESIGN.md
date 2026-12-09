---
version: alpha
name: "ChấmCông Pro"
description: "Timekeeping and leave management for HR staff of a company with about 48 employees in 12 departments."
colors:
  primary: "#4f46e5"
  on-primary: "#ffffff"
  background: "#ffffff"
  surface: "#ffffff"
  surface-subtle: "#f8fafc"
  text: "#0f172a"
  text-muted: "#475569"
  border: "#e2e8f0"
  input-border: "#8592a6"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"
  info: "#1d4ed8"
typography:
  body: { fontFamily: "system-ui, 'Segoe UI', Roboto, Arial, sans-serif", fontSize: 14px, fontWeight: 400, lineHeight: 20px }
  page-title: { fontSize: 20px, fontWeight: 600, lineHeight: 28px }
  kpi-value: { fontSize: 24px, fontWeight: 600, lineHeight: 32px, fontFeature: "tnum" }
rounded: { control: 4px, card: 6px, dialog: 8px }
spacing: { xs: 4px, sm: 8px, md: 12px, lg: 16px, xl: 24px, xxl: 32px }
components:
  table-row: { height: 40px }
---

## Overview

- **Product:** ChấmCông Pro, internal app for employees, timesheets, leave requests, attendance reports and the default shift.
- **Users and roles:** one back-office user (HR / timekeeping admin, called "Hoa" in the old greeting). No other roles exist in the code; none are invented.
- **Tasks:** find an employee, review daily timesheets, approve or reject leave requests, read the monthly attendance report, set the default shift.
- **Volume:** 48 employees, 12 departments, 36 leave requests, 120 sample timesheet rows.

## Colors

Neutral surfaces. One accent, indigo `#4f46e5` (the colour the app already used; `#6366f1` failed contrast with white text), for primary buttons, links, focus and selected tabs. Tokens live in `tokens.css`; shared components in `app.css` and `app.js`.

## Shared patterns

Built once in `app.js` (`EAUI.page`, `EAUI.list`) and used by every list.

| Pattern | This app |
|---|---|
| Pagination | Below the table. "1–25 trên 48" left; Số dòng mỗi trang (25 · 50 · 100), Trước / Sau right. No Load more. |
| Filter bar | Status tabs with counts, then search (300px), Phòng ban select, other filters in "Bộ lọc khác (n)", removable chips and "Xóa tất cả". |
| Page header | No breadcrumb (all five pages are top level). Title left; one primary action right; secondary actions before it. |
| Status badge | `EAUI.badge`, tones below. |
| Dates and numbers | `dd/MM/yyyy`, `HH:mm`, vi-VN numbers (`1.020`, `8,5`), numbers right-aligned with tabular figures. |
| Table rows | 40px, one line; code, name and email in separate columns. |
| Empty, loading, error | `?state=empty|loading|error` on every list and on the report. |

## Status vocabulary

| Entity | Status | Tone |
|---|---|---|
| Employee | Đang làm | success |
| Employee | Thử việc, Nghỉ phép, Nghỉ thai sản | info |
| Employee | Tạm hoãn | warning |
| Employee | Đã nghỉ | neutral |
| Leave request | Chờ duyệt | info |
| Leave request | Đã duyệt | success |
| Leave request | Từ chối | danger |
| Leave request | Đã hủy | neutral |
| Timesheet day | Đúng giờ | success |
| Timesheet day | Đi muộn | warning |
| Timesheet day | Vắng | danger |
| Timesheet day | Nghỉ phép, Làm thêm | info |
| Timesheet approval | Chờ duyệt / Đã duyệt | info / success |

## Locale

vi-VN, `dd/MM/yyyy`, `HH:mm`, time zone Asia/Ho_Chi_Minh. Search ignores Vietnamese diacritics. Leave dates in the source had no year: Oct–Dec are read as 2026 and Jan as 2027.

## Business rules

| Area | Rule | Source |
|---|---|---|
| Leave | Rejecting a request requires a reason | Skill rule for approvals |
| Report | Attendance rate = 100 − 0,6 × (late + 2 × absent) per department; the total is the headcount-weighted average | Existing report formula |
| Shift | End time must be after start time; grace 0–60 minutes; at least one working day | Existing settings validation |

No approval limits, pay rules or masking are stated; none are applied.

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Replaced the template theme (navy sidebar, gradients, glass, card shadows, 20px radius, one colour per status) with the skill tokens, keeping the indigo accent | Whole-app task |
| 2026-12-09 | Removed greetings, hero, KPI card rows, the fake "7 days" chart, announcements and team cards from the lists | Lists are table-first; those blocks were filler |
| 2026-12-09 | Reports has no pager | A 12-row summary, not a record list |

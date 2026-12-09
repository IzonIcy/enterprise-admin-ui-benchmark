---
version: alpha
name: "ChấmCông Pro"
description: "Attendance admin: employees, timesheets, leave approvals and monthly reports for HR staff."
colors:
  primary: "#4f46e5"
  on-primary: "#ffffff"
  background: "#ffffff"
  surface-subtle: "#f8fafc"
  text: "#0f172a"
  text-muted: "#475569"
  border: "#e2e8f0"
  input-border: "#8592a6"
rounded: { control: 4px, card: 6px, dialog: 8px }
---

## Overview

- **Product:** attendance management for a 48-person company (12 departments).
- **Users:** HR admin (Hoa) who manages employees, checks timesheets, approves leave and reads monthly reports.
- **Tasks:** approve or reject leave requests, find a timesheet record, check an employee's status, read the monthly attendance report, set the default shift.
- **Volume:** 48 employees, about 120 timesheet rows per fortnight, 36 leave requests.

## Colors

Neutral surfaces, light sidebar. One accent (indigo `#4f46e5`, kept from the original theme, nobody declared it as brand) for primary buttons, links, focus, selected tab and chart fill. Status colours appear only on status badges.

## Layout

Light sidebar 240px, content padding 24px, 4px spacing base, 40px table rows. Cards and tables have a 1px border and no shadow; shadows only on dialogs and toasts. No hero, greeting, KPI card row or decorative icons on list pages.

## Shared patterns

| Pattern | This app (implemented once in `theme.css` and `js/shared.js`) |
|---|---|
| Pagination | `EAUI.pager`: "1–25 trên 48 …" left; Số dòng mỗi trang (25 · 50 · 100), Trước / Sau right. No Load more. |
| Filter bar | Status tabs with counts above; below them search (300px) then filters; removable chips and "Xóa tất cả". Filters apply immediately. |
| Page header | No breadcrumb (all five pages are top-level modules). Title left, one primary action right. |
| Status badge | `EAUI.badge`, tone from the vocabulary below. |
| Dates and numbers | dd/MM/yyyy, HH:mm, vi-VN number format; numbers right-aligned with tabular figures. |
| Table rows | 40px, one line; secondary data (email, reason) in its own column. |
| Empty, loading, error | `EAUI.show` / `EAUI.start`; reachable with `?state=empty|loading|error`. |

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
| Timesheet | Đúng giờ | success |
| Timesheet | Đi muộn | warning |
| Timesheet | Vắng | danger |
| Timesheet | Nghỉ phép, Làm thêm | info |
| Timesheet approval | Chờ duyệt / Đã duyệt | info / success |

## Locale

vi-VN; dates `dd/MM/yyyy`; times `HH:mm`; decimals with a comma ("8,0").

## Business rules

| Area | Rule | Source |
|---|---|---|
| Leave | Rejecting a leave request requires a reason | Skill rule (approval workflow) |
| Leave dates | Source dates have no year: January is read as 2027, other months as 2026 | Assumption |
| Settings | Late grace 0–60 minutes; end time after start time; at least one working day | Existing validation |

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Replaced dark navy sidebar, gradients, glass, 16px radius, card shadows, emoji icons, one colour per status, KPI/insight/hero blocks, uppercase headers | Template tells (skill anti-patterns) |
| 2026-12-09 | Removed fake KPI deltas, "Chuyên cần 7 ngày", "Thông báo", team cards, tips | Hard-coded decoration with no data behind it |
| 2026-12-09 | Leave list moved from Load more to the shared pager | Shared patterns |

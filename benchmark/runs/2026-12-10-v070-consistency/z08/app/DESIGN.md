---
version: alpha
name: "ChấmCông Pro"
description: "Attendance admin for HR: employees, daily timesheets, leave approvals, monthly reports and shift settings."
colors:
  primary: "#4f46e5"
  on-primary: "#ffffff"
  background: "#f8fafc"
  surface: "#ffffff"
  text: "#0f172a"
  text-muted: "#475569"
  border: "#e2e8f0"
  input-border: "#8592a6"
rounded:
  control: 4px
  card: 6px
  dialog: 8px
---

## Overview

- **Product:** attendance management for one company (48 employees, 12 departments).
- **Users:** HR admin (the person who approves leave and closes timesheets).
- **Tasks:** find an employee, review daily check-ins and approve them, approve or reject leave, read the monthly attendance report, set shift rules.
- **Accent:** indigo `#4f46e5`, the colour the project already used (nobody declared it in a brief; `#1d4ed8` is the skill default).

## Layout

Light sidebar 240px, content area with 24/32px padding, 4px spacing base. Cards: 1px border, no shadow. Controls 32px, table rows 40px single line.

## Shared patterns

Implemented once in `shared.js` and `theme.css`; every list uses them.

| Pattern | This app |
|---|---|
| Pagination | `EAUI.pager`: "Hiển thị 1–20 trên 48 …" left; Rows per page (10 · 20 · 50, default 20), Trước / Sau right. No Load more. |
| Filter bar | Status tabs with counts, then search (300px) + department select, chips with "Xóa tất cả". Timesheets adds "Thêm bộ lọc" for the date range. |
| Page header | No breadcrumb (all five pages are top-level modules). Title left (20px), at most one action right. |
| Status badge | `EAUI.badge`, tones below. |
| Dates | dd/MM/yyyy, times HH:mm, numbers vi-VN. |
| Table rows | 40px, one line; numbers right-aligned with tabular figures. |
| Empty, loading, error | `EAUI.boot`: skeleton, `?state=empty|error|loading`, Retry. First-use differs from no-results. |

## Status vocabulary

| Entity | Status | Tone |
|---|---|---|
| Employee | Đang làm | success |
| Employee | Thử việc, Nghỉ phép, Nghỉ thai sản | info |
| Employee | Tạm hoãn | warning |
| Employee | Đã nghỉ | neutral |
| Timesheet | Đúng giờ | success |
| Timesheet | Đi muộn | warning |
| Timesheet | Vắng | danger |
| Timesheet | Nghỉ phép, Làm thêm | info |
| Approval / leave | Chờ duyệt | info |
| Approval / leave | Đã duyệt | success |
| Leave | Từ chối | danger |
| Leave | Đã hủy | neutral |

## Locale

vi-VN. Dates `dd/MM/yyyy`, times `HH:mm`. Search ignores diacritics.

## Business rules

| Area | Rule | Source |
|---|---|---|
| Attendance rate | 100% − (late + 2 × absent) × 0.6 per department; total row weighted by headcount | existing report code |
| Leave | Rejecting a request requires a reason | skill (approvals) |
| Shift | End time must be after start time; grace 0–60 minutes; at least one working day | existing settings code |

## Navigation

Nhân viên · Bảng chấm công · Đơn nghỉ phép · Báo cáo · Cài đặt.

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Redesign: removed hero, KPI rows, insight cards, dark sidebar, gradients, emoji icons | Template tells; table-first lists |
| 2026-12-09 | Leave list uses the shared pager instead of Load more | One pager across the app |

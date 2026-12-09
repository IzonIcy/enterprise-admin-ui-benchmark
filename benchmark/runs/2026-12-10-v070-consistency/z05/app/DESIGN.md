---
version: alpha
name: "ChấmCông Pro"
description: "Timekeeping and leave management for company HR staff and approvers."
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
rounded:
  control: 4px
  card: 6px
  dialog: 8px
components:
  table-row:
    height: 40px
---

## Overview

- **Product:** timekeeping, leave requests and monthly attendance reports for one company (48 employees, 12 departments).
- **Users and roles:** HR staff (Hoa) who maintain employees and settings and approve leave. No other roles exist in the code.
- **Tasks:** find an employee, check daily time records, approve or reject leave requests, read the monthly attendance report, set the default shift.
- **Volume:** 48 employees, 120 time records and 36 leave requests in the mock data.

## Colors

Light neutral shell. Accent `#4f46e5` (the indigo the project already used) marks primary buttons, links, focus and selection. It was never declared as a brand colour; `#1d4ed8` is the suggested alternative. Status colours are used only for status.

## Typography

System UI stack. 14px body and tables, 12px captions and badges, 16px section titles, 20px page titles, 24px KPI values (reports only).

## Layout

Light sidebar 240px. Spacing on a 4px base. Rows are 40px and one line.

## Shared patterns

Implemented once in `shared.js` and `theme.css`; every list uses them.

| Pattern | This app |
|---|---|
| Pagination | `EAUI.pager`: "1–20 / 48 nhân viên" on the left; Rows per page (10 · 20 · 50) with Trước / Sau on the right. No Load more. |
| Filter bar | Search (300px) and the list's filters, then chips for applied filters with "Xóa tất cả". Status is a tab strip with counts on every list whose records have a status. |
| Page header | No breadcrumb on top-level lists. Title on the left, one primary action on the right. No greeting. |
| Status badge | `EAUI.badge`, see Status vocabulary. |
| Dates and numbers | dd/MM/yyyy, vi-VN decimals (8,5). Numbers right-aligned with tabular figures. |
| Table rows | 40px, one line; name, code, email in separate columns. |
| Empty, loading, error | `EAUI.boot` / `EAUI.result` / `EAUI.box`; `?state=empty`, `?state=error`, `?state=loading`. |

## Status vocabulary

| Entity | Status | Tone |
|---|---|---|
| Employee | Đang làm | success |
| Employee | Thử việc, Nghỉ phép | info |
| Employee | Tạm hoãn | warning |
| Employee | Nghỉ thai sản, Đã nghỉ | neutral |
| Leave request | Chờ duyệt | info |
| Leave request | Đã duyệt | success |
| Leave request | Từ chối | danger |
| Leave request | Đã hủy | neutral |
| Time record | Đúng giờ | success |
| Time record | Đi muộn | warning |
| Time record | Vắng | danger |
| Time record | Làm thêm, Nghỉ phép | info |
| Time record approval | Chờ duyệt / Đã duyệt | info / success |

## Business rules

| Area | Rule | Source |
|---|---|---|
| Shift settings | End time must be after start time; late grace 0–60 minutes; at least one working day | Existing validation in settings.html |
| Leave | Approving or rejecting applies to "Chờ duyệt" requests; rejecting requires a reason | Skill rule |
| Leave dates | Leave dates in the data had no year; 2026 is assumed | Assumption |
| Attendance rate | Report rate per department as computed in reports.html | Existing code |

## Navigation

Nhân viên, Bảng chấm công, Đơn nghỉ phép, Báo cáo, Cài đặt.

## Locale

vi-VN. Dates `dd/MM/yyyy`, times `HH:mm`. Search ignores diacritics.

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Replaced the dark sidebar, gradients, glass, shadows, 16px radius and rainbow statuses defined in theme.css | Template tells (skill, whole-app task) |
| 2026-12-09 | Removed KPI strips, fake charts, notices and tips from list pages | Not data the product holds; tab counts carry the figures |

---
version: alpha
name: "ChấmCông Pro"
description: "Attendance admin for HR staff: employees, daily timesheets, leave approvals, monthly reports and shift settings."
colors:
  primary: "#1d4ed8"
  on-primary: "#ffffff"
  background: "#f8fafc"
  surface: "#ffffff"
  text: "#0f172a"
  text-muted: "#475569"
  border: "#e2e8f0"
  input-border: "#8592a6"
  danger: "#b91c1c"
rounded:
  control: 4px
  card: 6px
  dialog: 8px
---

## Overview

- **Product:** attendance for a 48-person company in 12 departments.
- **Users:** HR admin (Hoa). Roles beyond that are not defined in the product.
- **Tasks:** find an employee, review daily check-ins and approve timesheets, approve or reject leave requests, read the monthly report, set shift rules.
- **Volume:** 48 employees, about 120 timesheet rows a fortnight, 36 leave requests.

## Visual rules

Light neutral sidebar, one accent (#1d4ed8, chosen by the redesign because none was declared), 1px bordered cards without shadow, 4px controls, sentence case, no greeting or hero, no KPI row on list pages. Code: `shared.css`, `shared.js`.

## Shared patterns

| Pattern | This app |
|---|---|
| Pagination | `EAUI.pager`: "1–20 trên 48 nhân viên" left; Số dòng mỗi trang (10, 20, 50), Trước, Sau right. No Load more. |
| Filter bar | Status tabs with counts, then search (300px) and Phòng ban, extra filters under "Thêm bộ lọc", applied chips with "Xóa tất cả". |
| Page header | No breadcrumb (all five are top-level modules). Title and one-line summary left, primary action right. |
| Status badge | `EAUI.badge`, tone map below. |
| Dates and numbers | dd/MM/yyyy, 24h times, vi-VN numbers; numeric columns right-aligned. |
| Table rows | 40px, one line. |
| States | `EAUI.flow`: skeleton, first use, error with Retry; `?state=empty|error|loading`. No results shows "Xóa bộ lọc". |

## Status vocabulary

| Status | Tone |
|---|---|
| Đang làm, Đúng giờ, Đã duyệt | success |
| Thử việc, Nghỉ phép, Nghỉ thai sản, Làm thêm, Chờ duyệt | info |
| Tạm hoãn, Đi muộn | warning |
| Vắng, Từ chối | danger |
| Đã nghỉ, Đã hủy | neutral |

## Business rules

| Area | Rule | Source |
|---|---|---|
| Leave | Rejecting a request needs a reason | Skill rule; no company policy given |
| Report | Attendance rate = mean of department rates; standard month = 22 days | Existing report formula |

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Removed hero, greetings, KPI rows, "7 days" chart, announcements and tips tiles | Invented or decorative content; lists are table-first |
| 2026-12-09 | Timesheets has no primary action | Its only action, Export, is secondary |
| 2026-12-09 | Settings has no ?state= variants | A form, not a data region |

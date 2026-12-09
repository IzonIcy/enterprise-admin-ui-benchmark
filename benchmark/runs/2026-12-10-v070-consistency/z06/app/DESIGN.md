---
version: alpha
name: "ChấmCông Pro"
description: "Attendance, timesheet and leave management for a company's HR staff."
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
  success: "#166534"
  warning: "#92400e"
  danger: "#991b1b"
  info: "#1e40af"
typography:
  body: { fontFamily: "system-ui, 'Segoe UI', Roboto, Arial, sans-serif", fontSize: 14px, fontWeight: 400, lineHeight: 20px }
  page-title: { fontFamily: "system-ui, 'Segoe UI', Roboto, Arial, sans-serif", fontSize: 20px, fontWeight: 600, lineHeight: 28px }
rounded: { control: 4px, card: 6px, dialog: 8px }
spacing: { xs: 4px, sm: 8px, md: 12px, lg: 16px, xl: 24px, xxl: 32px }
---

## Overview

- **Product:** attendance (timesheets), employees, leave requests and monthly attendance reports.
- **Users and roles:** HR staff (Hoa) who review attendance and approve leave. No other roles are defined in the code.
- **Tasks:** find an employee, review and export timesheets, approve or reject leave, read the monthly report, set the default shift.
- **Volume:** 48 employees, 12 departments, about 120 timesheet rows and 36 leave requests in the mock data.

## Colors

Neutral surfaces, one accent (indigo `#4f46e5`, kept from the original theme, never declared as brand: confirm or switch to `#1d4ed8`). Status colours only for status.

## Layout

Light sidebar 240px with a subtle active background. Table rows 40px, one line. Cards have a 1px border and no shadow; shadows only on dialogs and toasts. Radius 4/6/8px.

## Shared patterns

Built once in `theme.css` and `shared.js`; every list uses them.

| Pattern | This app |
|---|---|
| Pagination | `EAUI.pager`: "Hiển thị 1–10 trên 48 …", Rows per page (10 · 20 · 50), Trước / Sau. No Load more. |
| Filter bar | Status tabs with counts, then search + filters, then removable chips with "Xóa tất cả". |
| Page header | Title left, one primary action right. Breadcrumb only on pages with a parent (Reports). |
| Status badge | `EAUI.badge`, five tones (below). |
| Dates and numbers | dd/MM/yyyy, vi-VN numbers, right-aligned tabular figures. |
| Table rows | 40px, one line, name and code in separate columns. |
| Empty, loading, error | `EAUI.stateHtml` and `EAUI.skeleton`; reach them with `?state=empty|error|loading`. |

## Do's and Don'ts

- Do keep list pages table-first; summary figures go into tab counts or one text line.
- Don't use ALL-CAPS labels, a dark sidebar, gradients, glass, shadows on cards, emoji icons or a colour per status.

## Locale

vi-VN. Dates `dd/MM/yyyy`, times `HH:mm`, decimal comma. Search ignores diacritics.

## Status vocabulary

| Entity | Status | Tone |
|---|---|---|
| Employee | Đang làm | success |
| Employee | Thử việc | info |
| Employee | Tạm hoãn | warning |
| Employee | Nghỉ phép, Nghỉ thai sản, Đã nghỉ | neutral |
| Attendance | Đúng giờ | success |
| Attendance | Đi muộn | warning |
| Attendance | Vắng | danger |
| Attendance | Làm thêm | info |
| Approval | Chờ duyệt | info |
| Approval | Đã duyệt | success |
| Leave request | Chờ duyệt / Đã duyệt / Từ chối / Đã hủy | info / success / danger / neutral |

## Business rules

| Area | Rule | Source |
|---|---|---|
| Leave | Rejecting a request requires a reason | Skill default |
| Reports | Standard working days per month: 22 (from the mock data) | Code |
| Shift | Default shift 08:00–17:00, 5 minutes of grace | Settings page defaults |

Not stated anywhere and therefore not built: leave balance deduction, overtime pay, approval limits.

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Removed greeting hero, KPI rows, insights and tip cards from list pages | List pages are table-first |
| 2026-12-09 | Leave requests use the shared pager instead of Load more | One pager for every list |

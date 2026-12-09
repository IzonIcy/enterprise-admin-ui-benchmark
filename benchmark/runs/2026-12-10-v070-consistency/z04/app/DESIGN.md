---
version: alpha
name: "ChấmCông Pro"
description: "Attendance, leave and timesheet administration for HR staff of a mid-size company."
colors:
  primary: "#1d4ed8"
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
  body:
    fontFamily: "system-ui, 'Segoe UI', -apple-system, Roboto, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  caption:
    fontFamily: "system-ui, 'Segoe UI', -apple-system, Roboto, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  section-title:
    fontFamily: "system-ui, 'Segoe UI', -apple-system, Roboto, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  page-title:
    fontFamily: "system-ui, 'Segoe UI', -apple-system, Roboto, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  kpi-value:
    fontFamily: "system-ui, 'Segoe UI', -apple-system, Roboto, Arial, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    fontFeature: "tnum"
rounded:
  control: 4px
  card: 6px
  dialog: 8px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    height: 32px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    height: 32px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: 16px
  table-row:
    height: 40px
  table-row-compact:
    height: 32px
---

## Overview

- **Product:** employees, daily attendance records, leave requests and monthly department reports.
- **Users and roles:** HR/attendance admin (Hoa) who reviews timesheets and approves leave. No other roles are defined in the code.
- **Tasks:** approve or reject leave requests; check late/absent records; find an employee; export timesheets; set shift rules.
- **Volume:** 48 employees in 12 departments, about 120 attendance records and 36 leave requests in the sample data.

Design intent: familiar, dense, calm. Every screen helps someone find records, change them safely and see what needs attention.

## Colors

Neutral surfaces with one accent (`primary`) for primary buttons, links, focus and selection. Secondary text uses `text-muted` (≥4.5:1 on white). Status colours are used only for status (see Status vocabulary).

## Typography

System UI stack. 14px body and table text, 12px captions, 16px section titles, 20px page titles, 24px KPI values with tabular figures. Sentence case everywhere.

## Layout

Light sidebar 240px (56px collapsed), 48px top bar, content max width 1440px. Spacing on a 4px base. Density: default (40px rows), compact (32px rows) for power users.

## Elevation & Depth

Cards and panels use a 1px border and no shadow. Only menus, popovers, dialogs and toasts cast a shadow.

## Shapes

4px controls, 6px cards, 8px dialogs; fully rounded only for status badges and chips.

## Components

Build on the project's component library (shadcn/ui unless stated otherwise) and the tokens in `tokens.css`. One icon set (lucide).

## Shared patterns

Every screen uses these. Build each once and reuse it. A screen that cannot follow one names the reason in the Decisions log.

| Pattern | This app |
|---|---|
| Pagination | Below the table. "1–25 of 128" on the left. Rows per page (25 · 50 · 100) and Previous / Next on the right. Record lists never use Load more or infinite scroll. |
| Filter bar | Search on the left (280–320px), up to three filters, More filters (n), chips with Clear all. A filter that appears on several lists uses the same control on all of them. Status is shown as status tabs with counts on every list whose records have a status. |
| Page header | Breadcrumb on pages that have a parent. Top-level lists have none, or all of them show the module. Title on the left, one primary action on the right. |
| Status badge | See Status vocabulary. |
| Dates and numbers | See Locale. |
| Table rows | 40px, one line. |
| Empty, loading, error | One component each, used on every list. |

## Do's and Don'ts

- Do keep list pages table-first; summary numbers live in tab counts or one text line.
- Do design first-use, no-results, loading and error states for every data region.
- Do keep Save enabled until submit and warn about unsaved changes.
- Don't use ALL-CAPS labels, coloured sidebars or a different colour for every status.

## Locale

- Language: vi-VN
- Currency: not used
- Dates: `dd/MM/yyyy`, times `HH:mm`, time zone `Asia/Ho_Chi_Minh`
- Search ignores Vietnamese diacritics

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
| Attendance | Đúng giờ | success |
| Attendance | Đi muộn | warning |
| Attendance | Vắng | danger |
| Attendance | Nghỉ phép | info |
| Attendance | Làm thêm | neutral |
| Timesheet approval | Chờ duyệt / Đã duyệt | info / success |

Tones: neutral, info, success, warning, danger. Every status shows its text label.

## Business rules

Rules the screens must apply that the code cannot show: pay and tax, prices and discounts, approval limits, what is masked, who may see or export what. When a screen needs a rule that is not here, the agent asks, or names the rule it assumed in its reply. Replace the examples.

| Area | Rule | Source |
|---|---|---|
| Leave | Rejecting a request requires a reason | Skill rule; no other approval limits are stated |
| Attendance rate | 100% minus 0,6 point per late arrival and 1,2 points per absence (sample-data formula) | Existing reports code |
| Shift | Check-out must be after check-in; grace period 0-60 minutes | Existing settings code |

## Navigation

| Group | Modules |
|---|---|
| Chấm công | Nhân viên, Bảng chấm công, Đơn nghỉ phép, Báo cáo, Cài đặt |

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Accent #1d4ed8 replaces the indigo/violet template theme; light sidebar; no KPI cards, hero, greeting, gradients or emoji icons | Nobody declared a brand colour; indigo was a template tell |
| 2026-12-09 | Shared pager: range, rows per page (10/20/50), Trước/Sau; leave list no longer uses Xem thêm | One pager on every list |
| 2026-12-09 | Status tabs with counts on Employees, Leave and Timesheets; search + department filter + removable chips | One filter bar |
| 2026-12-09 | Removed placeholder widgets (7-day chart, announcements, department tiles, tips) and fake KPI deltas | Static fabricated data |

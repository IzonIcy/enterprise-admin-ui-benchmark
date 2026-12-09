# RED vs GREEN — 2026-12-10-v070-claude-red → 2026-12-10-v070-claude-green

## Setup

| Side | Runs | Errors | Reviews |
|---|---|---|---|
| RED | 36 | 0 | 36 |
| GREEN | 36 | 0 | 36 |

## Targets (spec §12)

| Target | GREEN | Met |
|---|---|---|
| Median violated rules reduced ≥70% | 75% | ✓ |
| ≥80% of runs clean on hard metrics | 72% | ✗ |
| Checklist pass rate ≥90% | 60% | ✗ |

## Metrics

| Metric / rule | RED | GREEN | Δ |
|---|---|---|---|
| Median score | 73 | 90 | +17 |
| Median violated rules | 4 | 1 | -3 |
| Runs clean on hard metrics | 31% | 72% | +41 |
| Checklist pass rate | 27% | 60% | +33 |
| font-size-base | 39% (14/36) | 28% (10/36) | -11 |
| type-scale | 8% (3/36) | 0% (0/36) | -8 |
| radius-scale | 31% (11/36) | 0% (0/36) | -31 |
| table-row-height | 18% (4/22) | 0% (0/26) | -18 |
| table-row-two-line | 64% (14/22) | 19% (5/26) | -45 |
| numeric-align | 29% (4/14) | 38% (6/16) | +9 |
| tabular-nums | 29% (4/14) | 0% (0/16) | -29 |
| table-above-fold | 6% (1/16) | 5% (1/20) | -1 |
| row-header | 100% (3/3) | n/a | — |
| pagination | 100% (6/6) | 0% (0/12) | -100 |
| icon-button-name | 0% (0/36) | 0% (0/36) | 0 |
| slot-name | n/a | 0% (0/1) | — |
| target-size | 0% (0/36) | 0% (0/36) | 0 |
| text-contrast | 75% (27/36) | 0% (0/36) | -75 |
| no-gradient | 0% (0/36) | 0% (0/36) | 0 |
| no-backdrop-blur | 0% (0/36) | 0% (0/36) | 0 |
| surface-shadow | 67% (24/36) | 0% (0/36) | -67 |
| uppercase-text | 81% (29/36) | 0% (0/36) | -81 |
| emoji-icon | 0% (0/36) | 8% (3/36) | +8 |
| single-primary-action | 9% (2/23) | 0% (0/33) | -9 |
| hidden-overridden | n/a | 0% (0/34) | — |
| sticky-inert | 20% (2/10) | 10% (1/10) | -10 |
| label-beside-field | n/a | n/a | — |
| input-type | n/a | n/a | — |
| contact-link | 100% (7/7) | 83% (5/6) | -17 |

## Checklist pass rate per brief

| Brief | RED | GREEN | Δ |
|---|---|---|---|
| 20-ar-aging-report | 41% | 70% | +29 |
| 21-payslip-print | 44% | 67% | +23 |
| 22-room-booking-calendar | 22% | 78% | +56 |
| 23-recruitment-pipeline | 15% | 67% | +52 |
| 24-org-structure | 19% | 44% | +25 |
| 25-audit-log | 44% | 52% | +8 |
| 26-sales-pipeline-report | 22% | 44% | +22 |
| 27-delivery-note-print | 41% | 30% | -11 |
| 28-shift-roster | 0% | 56% | +56 |
| 29-support-ticket-board | 11% | 67% | +56 |
| 30-product-category-tree | 44% | 85% | +41 |
| 31-user-access-admin | 26% | 67% | +41 |

# RED vs GREEN — 2026-12-10-v071-docs-claude-red → 2026-12-10-v071-docs-claude-green

## Setup

| Side | Runs | Errors | Reviews |
|---|---|---|---|
| RED | 9 | 0 | 9 |
| GREEN | 9 | 0 | 9 |

## Targets (spec §12)

| Target | GREEN | Met |
|---|---|---|
| Median violated rules reduced ≥70% | 63% | ✗ |
| ≥80% of runs clean on hard metrics | 33% | ✗ |
| Checklist pass rate ≥90% | 49% | ✗ |

## Metrics

| Metric / rule | RED | GREEN | Δ |
|---|---|---|---|
| Median score | 50 | 76 | +26 |
| Median violated rules | 8 | 3 | -5 |
| Runs clean on hard metrics | 22% | 33% | +11 |
| Checklist pass rate | 23% | 49% | +26 |
| font-size-base | 44% (4/9) | 33% (3/9) | -11 |
| type-scale | 56% (5/9) | 0% (0/9) | -56 |
| radius-scale | 0% (0/9) | 0% (0/9) | 0 |
| table-row-height | 56% (5/9) | 33% (3/9) | -23 |
| table-row-two-line | 44% (4/9) | 67% (6/9) | +23 |
| numeric-align | 89% (8/9) | 78% (7/9) | -11 |
| tabular-nums | 89% (8/9) | 33% (3/9) | -56 |
| table-above-fold | n/a | n/a | — |
| row-header | 100% (4/4) | 33% (1/3) | -67 |
| pagination | n/a | n/a | — |
| icon-button-name | 0% (0/9) | 0% (0/9) | 0 |
| slot-name | n/a | n/a | — |
| target-size | 0% (0/9) | 0% (0/9) | 0 |
| text-contrast | 67% (6/9) | 0% (0/9) | -67 |
| no-gradient | 0% (0/9) | 0% (0/9) | 0 |
| no-backdrop-blur | 0% (0/9) | 0% (0/9) | 0 |
| surface-shadow | 100% (9/9) | 0% (0/9) | -100 |
| uppercase-text | 100% (9/9) | 0% (0/9) | -100 |
| emoji-icon | 0% (0/9) | 0% (0/9) | 0 |
| single-primary-action | n/a | 0% (0/3) | — |
| hidden-overridden | n/a | 0% (0/9) | — |
| sticky-inert | 0% (0/8) | n/a | — |
| label-beside-field | n/a | n/a | — |
| input-type | n/a | n/a | — |
| contact-link | 100% (5/5) | 63% (5/8) | -37 |

## Checklist pass rate per brief

| Brief | RED | GREEN | Δ |
|---|---|---|---|
| 32-goods-receipt-note | 22% | 44% | +22 |
| 33-asset-handover-record | 26% | 48% | +22 |
| 34-purchase-order-print | 22% | 56% | +34 |

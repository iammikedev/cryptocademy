# Badges

Primitive: `components/ui/badge.tsx` with domain variants.

## Learning

| Variant | Token | Meaning |
|---------|-------|---------|
| `beginner` | `--badge-beginner` | Intro difficulty |
| `intermediate` | `--badge-intermediate` | Mid difficulty |
| `advanced` | `--badge-advanced` | Advanced difficulty |
| `completed` | `--badge-completed` | Finished |
| `locked` | `--badge-locked` | Unavailable |
| `progress` | `--badge-progress` | In progress |

## Market / trade

| Variant | Token | Meaning |
|---------|-------|---------|
| `bullish` | `--badge-bullish` | Bullish bias |
| `bearish` | `--badge-bearish` | Bearish bias |
| `long` | `--badge-long` | Long side |
| `short` | `--badge-short` | Short side |
| `profit` | `--badge-profit` | Positive PnL |
| `loss` | `--badge-loss` | Negative PnL |

## Base variants

`default` · `secondary` · `outline` · `destructive` · `success` · `warning`

## Visual

- Height compact: `px-2 py-0.5 text-xs font-medium`
- Radius: `rounded-md` or `rounded-full` for status pills in tables
- Always include text — color is secondary encoding

## Accessibility

Do not convey difficulty or PnL by color alone; keep the label text.

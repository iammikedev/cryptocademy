# Elevation

Depth via shadows, borders, and z-index. Tokens: `--elevation-*`, `--z-*`.

## Shadow scale

| Token / class | Use |
|---------------|-----|
| `--elevation-subtle` / `.elevation-subtle` | Resting cards, subtle lift |
| `--elevation-medium` / `.elevation-medium` | Dropdowns, popovers |
| `--elevation-large` / `.elevation-large` | Modals |
| `--elevation-floating` / `.elevation-floating` | FAB, command palette, floating panels |
| `--elevation-glow` / `.elevation-glow` | Focused premium accent (rare) |
| `--elevation-hover-glow` / `.elevation-hover-glow` | Interactive highlight (accent) |
| `--elevation-glass` / `.elevation-glass` | Glass panels (with inset highlight) |
| `--elevation-chart` | Chart shell — hairline only, no heavy shadow |

Tailwind bridge: `shadow-subtle`, `shadow-medium`, `shadow-large`, `shadow-floating`, `shadow-glow`, `shadow-hover-glow`, `shadow-glass`, `shadow-chart`.

## Dark mode

Shadows alone disappear on dark canvases. Always pair elevated surfaces with `border border-border` (or `--glass-border`).

## Borders vs shadows

| Prefer border | Prefer shadow |
|---------------|---------------|
| Dense chart layouts | Floating over scroll |
| Nested panels | Light-mode card separation |
| Table rows | Modals / toasts |

## Z-index

| Token | Value | Layer |
|-------|-------|-------|
| `--z-base` | 0 | Page, chart |
| `--z-raised` | 1 | Raised within context |
| `--z-sticky` | 10 | Header, sticky table head |
| `--z-dropdown` | 20 | Menus, selects |
| `--z-overlay` | 30 | Scrim |
| `--z-modal` | 40 | Dialog |
| `--z-popover` | 45 | Popover above modal chrome if needed |
| `--z-toast` | 50 | Toasts |
| `--z-tooltip` | 60 | Tooltips |
| `--z-max` | 9999 | Escape hatch only |

## Focus

Focus uses outline (`--ring`), not shadow — see [colors.md](./colors.md).

## Chart overlays

Zones use fill opacity (`--chart-fvg`, etc.), **not** box-shadow.

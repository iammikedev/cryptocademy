# Border Radius

| Token | Value | Use |
|-------|-------|-----|
| `--radius-xs` | 4px | Checkboxes, tiny chips, inline code |
| `--radius-sm` | 6px | Compact inputs, badges (dense) |
| `--radius-md` | 8px | **Default** — buttons, inputs, menus |
| `--radius-lg` | 12px | Cards, chart shells, dialogs |
| `--radius-xl` | 16px | Large panels, feature cards |
| `--radius-2xl` | 20px | Hero media frames (rare) |
| `--radius-pill` | 9999px | Pills, progress tracks, toggles |
| `--radius-circle` | 50% | Avatars, icon FAB |

`--radius` aliases `--radius-md` for shadcn compatibility.

## Usage guidance

| Surface | Radius |
|---------|--------|
| Button / Input | `md` |
| Badge / Status pill | `sm` or `pill` |
| Card | `lg` or `xl` |
| Modal | `lg` |
| Chart container | `lg` |
| Tooltip | `sm` |
| Skeleton blocks | match target component |

## Rules

- Prefer consistent radius within a region (don't mix `xs` and `xl` in one card)
- Pills are for status and filters — not for primary buttons (keep buttons `rounded-md`)
- Circles only for truly circular affordances

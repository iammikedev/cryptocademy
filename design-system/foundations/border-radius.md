# Border Radius

Corner radius tokens derived from `--radius` in `app/globals.css`.

## Base token

```css
:root {
  --radius: 0.5rem; /* 8px */
}
```

## Derived radii (`@theme inline`)

| Token | Calculation | Value (default) | Use |
|-------|-------------|-----------------|-----|
| `--radius-sm` | `calc(var(--radius) - 4px)` | 4px | Badges, small chips |
| `--radius-md` | `calc(var(--radius) - 2px)` | 6px | Inputs, buttons |
| `--radius-lg` | `var(--radius)` | 8px | Cards, dialogs |
| `--radius-xl` | `calc(var(--radius) + 4px)` | 12px | Large panels, modals |

## Tailwind mapping

Use Tailwind radius utilities that reference theme tokens:

- `rounded-sm` → `--radius-sm`
- `rounded-md` → `--radius-md`
- `rounded-lg` → `--radius-lg`
- `rounded-xl` → `--radius-xl`
- `rounded-full` → pills, avatars, icon buttons

## Component guidance

| Component | Radius |
|-----------|--------|
| Button | `rounded-md` |
| Input / Select | `rounded-md` |
| Card | `rounded-lg` |
| Dialog | `rounded-lg` or `rounded-xl` |
| Chart overlay box | `rounded-sm` |
| Tooltip | `rounded-md` |

## Chart UI

Chart drawing overlays (order blocks, FVG zones) use minimal radius (`rounded-sm`) or square edges to align with price levels. Decorative UI around charts uses standard tokens.

## Changing the base

To shift the entire app's feel, update `--radius` in `:root` only. Derived tokens update automatically. Document significant changes in an ADR if it affects brand perception.

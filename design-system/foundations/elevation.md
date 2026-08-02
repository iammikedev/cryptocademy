# Elevation

Depth and layering for cards, popovers, and chart overlays.

## Shadow scale

Use Tailwind shadow utilities consistently:

| Level | Class | Use |
|-------|-------|-----|
| 0 | `shadow-none` | Flat chart canvas, inline elements |
| 1 | `shadow-sm` | Cards at rest, sidebar items hover |
| 2 | `shadow` | Dropdown menus, popovers |
| 3 | `shadow-md` | Floating toolbars, sticky headers |
| 4 | `shadow-lg` | Modals, dialogs |
| 5 | `shadow-xl` | Command palette, major overlays |

## Z-index layers

Establish a fixed stacking order:

| Layer | z-index | Examples |
|-------|---------|----------|
| Base content | `z-0` | Page, chart |
| Sticky chrome | `z-10` | Header, chart toolbar |
| Dropdown | `z-20` | Select, menu |
| Overlay | `z-30` | Drawer backdrop |
| Modal | `z-40` | Dialog |
| Toast | `z-50` | Notifications |

Document exceptions in component files when chart crosshairs need `z-10` within an isolated stacking context.

## Borders vs shadows

Prefer **border** (`border border-border`) for:

- Cards in dense dark chart layouts
- Nested panels where shadow stacking looks muddy

Prefer **shadow** for:

- Floating elements over scrollable content
- Light mode card separation

## Dark mode

Shadows are less visible on dark backgrounds. Combine `shadow-md` with subtle `border border-border` for modals in `.dark`.

## Chart overlays

Semantic zones (FVG, order blocks) use **fill opacity**, not elevation:

- `--chart-fvg` and `--chart-ob` include alpha in oklch
- Do not add box-shadow to zone rectangles — obscures price action

## Focus rings

Focus uses outline, not shadow:

```css
:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

See [colors.md](./colors.md) for `--ring` token.

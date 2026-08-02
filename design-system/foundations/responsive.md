# Responsive Design

Breakpoints and adaptive layouts for lessons and chart-heavy views.

## Breakpoints (Tailwind v4 defaults)

| Prefix | Min width | Typical layout |
|--------|-----------|----------------|
| (default) | 0px | Single column, collapsed nav |
| `sm` | 640px | Larger phones |
| `md` | 768px | Tablet — sidebar visible |
| `lg` | 1024px | Desktop — multi-column chart + lesson |
| `xl` | 1280px | Wide desktop |
| `2xl` | 1536px | Max content width |

## Layout strategies

### Mobile first

Write base styles for mobile, add complexity with `md:` and `lg:`:

```html
<div class="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
```

### Chart + lesson split

| Viewport | Layout |
|----------|--------|
| `< md` | Stacked: chart above lesson, or tab switcher |
| `md–lg` | Side-by-side 50/50 or 40/60 |
| `≥ lg` | Fixed sidebar + fluid chart + optional right panel |

### Navigation

| Viewport | Pattern |
|----------|---------|
| Mobile | Sheet/drawer sidebar, bottom-safe padding |
| Desktop | Persistent sidebar ([sidebar.md](../components/sidebar.md)) |

## Touch vs pointer

- Minimum tap target: 44×44px on touch devices
- Hover-only affordances must have keyboard/focus equivalents
- Chart crosshair: pointer fine on desktop; simplified tap mode on mobile

## Typography scaling

| Element | Mobile | Desktop |
|---------|--------|---------|
| H1 | `text-2xl` | `text-3xl` |
| Hero | `text-3xl` | `text-4xl md:text-5xl` |
| Chart axis | `text-xs` | `text-xs` (unchanged — density) |

## Data density

Charts prioritize information density. Do not scale chart text up on mobile — reduce chrome instead (collapse legend into menu).

## Testing

- Resize in browser devtools
- Playwright viewports: 375, 768, 1280 (human QA reference)
- Storybook viewport addon for components

## Related

- [grid.md](./grid.md)
- [container.md](./container.md)

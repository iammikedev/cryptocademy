# Responsive Behavior

## Device matrix

| Device | Width | Behavior |
|--------|-------|----------|
| Mobile portrait | 320–767 | Single column; sheet sidebar; stacked chart/lesson |
| Mobile landscape | — | Collapse chrome; prioritize chart height |
| Tablet | 768–1023 | Optional persistent sidebar; 2-col cards |
| Laptop | 1024–1439 | Full app shell |
| Desktop | 1440–1919 | Comfortable multi-panel |
| Ultra-wide | ≥1920 | Cap at `--container-2xl`; center |
| Foldables | vary | Use safe areas; avoid fixed split that breaks hinge |

## Rules

1. **Mobile-first** CSS — enhance with `md:` / `lg:`
2. **No horizontal scroll** — test long mono prices with truncate/`min-w-0`
3. **Touch targets** ≥44px
4. **Hover ≠ only affordance** — provide focus/active equivalents
5. **Charts** — reduce chrome on small screens; keep data density; tab-switch lesson vs chart if needed
6. **Typography** — clamp display/headings; keep body 16px; chart labels fixed `xs`

## Navigation

| Viewport | Pattern |
|----------|---------|
| `< md` | Drawer / sheet |
| `≥ md` | Collapsible sidebar |
| `≥ lg` | Expanded sidebar default |

## Orientation

- Portrait: vertical learning flow
- Landscape mobile: chart-dominant; hide secondary panels behind toggles

## Testing viewports

375 · 768 · 1024 · 1280 · 1920

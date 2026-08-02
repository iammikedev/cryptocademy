# Tooltips

Primitive: `components/ui/tooltip.tsx` (Radix).

## Spec

| Property | Value |
|----------|-------|
| Surface | `--tooltip` / `--tooltip-foreground` |
| Type | caption / body-sm |
| Radius | `sm` |
| Arrow | Yes (Radix arrow) |
| Delay | ~200–400ms open; 0–100ms close |
| Motion | Fade + 2px slide, `--duration-quick` |
| Positioning | Smart collision (Radix) |

## Rules

- Prefer tooltips for icon-only controls and collapsed sidebar
- Do not put critical info only in tooltips
- Keyboard focus shows tooltip
- Mobile: prefer visible labels; tooltips unreliable on touch

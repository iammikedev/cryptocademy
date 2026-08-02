---
name: generate-charts
description: Creates chart components and chart animations for the trading education platform. Use when building price charts, sparklines, progress charts, or animated data visualizations; triggers include "chart", "graph", "sparkline", "candlestick", "chart animation".
---

# Generate Charts

## Purpose

Build reusable, accessible chart components with optional Motion-driven reveal animations. Charts display educational data — price series, progress metrics, quiz stats — using a consistent API and design tokens.

## When to use

- Candlestick or line price charts for lessons
- Dashboard sparklines and stat charts
- Animated chart reveals on scroll or mount
- User mentions: "chart", "graph", "plot", "visualization", "candlestick"

## Thinking process

1. Check `design-system/charts/` and existing chart components before creating new ones.
2. Choose renderer: SVG (default) vs Canvas (high point count) — document choice.
3. Data shape: normalized `{ x, y }[]` or OHLCV arrays; adapter layer separates from render.
4. Animation: enter reveal only; respect reduced motion.
5. Provide non-visual summary (table or screen reader text).

## Implementation steps

1. Create base in `components/charts/chart-container.tsx` — responsive wrapper, title, legend slot.
2. Implement chart type in `components/charts/[type]-chart.tsx` (e.g., `line-chart`, `candlestick-chart`).
3. Add coordinate helpers in `lib/charts/scale.ts` (linear/time scales).
4. Props interface:

```tsx
interface ChartProps<T> {
  data: T[];
  width?: number;
  height?: number;
  ariaLabel: string;
  animate?: boolean;
}
```

5. Integrate Motion for path/ bar reveal using `pathLength` or staggered opacity.
6. Theme: read CSS variables for stroke/fill; support dark mode.
7. Tooltip: shadcn Tooltip or custom accessible tooltip on focus/hover.
8. Export from `components/charts/index.ts`.
9. Support empty, single-point, and large series datasets.
10. Keep scale functions and data adapters pure and unit-friendly for later human testing.

## Best practices

- Require `ariaLabel` on every chart; include `<figcaption>` or `aria-describedby`.
- Provide data table fallback or `sr-only` summary for screen readers.
- Memoize expensive path calculations with `useMemo`.
- Downsample large datasets for display; keep raw data for tooltip detail.
- Do not fetch market data inside chart components — pass data as props.
- Chart animations ≤ 800ms; disable when `prefers-reduced-motion`.
- Use `tabular-nums` for axis labels.

## Output format

```
## Chart: [Type]

**Component**
- `components/charts/[name].tsx`

**Data contract**
```ts
interface ...
```

**Animation**
- Trigger: [mount/scroll]
- Reduced motion: [behavior]

**Accessibility**
- aria-label: [pattern]
- Fallback: [table/sr-only]

**Stories**
- `components/charts/[name].stories.tsx`

**Files**
- [list]
```

# Animation System

Motion principles for pages, charts, and educational UI. Tokens in `app/globals.css`, specs in [design-system/tokens/animation.md](../design-system/tokens/animation.md) and [motion-patterns.md](../design-system/tokens/motion-patterns.md).

**Engine:** [`lib/motion/`](../lib/motion/) · [`components/motion/`](../components/motion/) · [`hooks/motion/`](../hooks/motion/) · showcase [`/motion`](../app/(system)/motion/page.tsx) · docs [design-system/motion/README.md](../design-system/motion/README.md).

## Principles

1. **Purposeful** — Motion explains state change, not decoration
2. **Fast by default** — Most UI uses `--duration-fast` or `--duration-normal`
3. **Respectful** — Honor `prefers-reduced-motion`
4. **Performant** — Animate `transform` and `opacity` primarily
5. **Consistent** — Use token durations and easing curves
6. **No bounce on money** — Spring/elastic/bounce never on prices or PnL

## Token reference

| Token | Value |
|-------|-------|
| `--duration-instant` | 100ms |
| `--duration-fast` | 150ms |
| `--duration-quick` | 200ms |
| `--duration-normal` | 300ms |
| `--duration-moderate` | 400ms |
| `--duration-slow` | 600ms |
| `--duration-slower` | 1000ms |

Easing: `--ease-linear`, `--ease-out`, `--ease-in`, `--ease-in-out`, `--ease-standard`, `--ease-emphasized`, `--ease-decelerate`, `--ease-accelerate`, plus spring/elastic/bounce for rare non-financial delight.

## Page transitions

Lesson-to-lesson navigation:

- Content fade: opacity 0 → 1 over `--duration-normal`
- Optional subtle Y translate (8px) with `--ease-out` / decelerate
- Prefer Next.js soft navigation without full page flash

Implementation: Motion `AnimatePresence` on client layout wrapper (minimal scope). See `design-system/examples/interaction-patterns.tsx`.

## Hover interactions

| Element | Animation |
|---------|-----------|
| Button | `background-color` `--duration-fast` |
| Card (interactive) | `bg-card-hover` + optional 1px lift `--duration-fast` |
| Nav item | `background-color` `--duration-fast` |
| Chart toolbar icon | `background-color` only |

No scale bounce on financial UI — maintain professional tone.

## Loading states

| Pattern | Motion |
|---------|--------|
| Skeleton | `.skeleton` pulse |
| Shimmer | `.shimmer` |
| Chart loading | Staggered bar heights, `--duration-slow` loop |
| Spinner | Rotate continuous; pause under reduced motion |

## Chart animations

| Event | Behavior |
|-------|----------|
| Initial load | Candles draw left-to-right over `--duration-slower` (education mode) |
| Live update | Last candle `--duration-instant` |
| Overlay reveal (FVG, OB) | Zone opacity over `--duration-slow` |
| Zoom/pan | Labels `--duration-fast`; data instant |

## Implementation

```tsx
import { useReducedMotion } from "motion/react";
import { DURATION, EASE } from "@/lib/motion";

const shouldReduceMotion = useReducedMotion();

<motion.div
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: shouldReduceMotion ? 0 : DURATION.normal,
    ease: EASE.out,
  }}
/>
```

## Related

- ADR-005 (Motion), ADR-008 (token system)
- [design-system/tokens/motion-patterns.md](../design-system/tokens/motion-patterns.md)

# Animation Tokens

Motion tokens from `app/globals.css`. Patterns: [motion-patterns.md](./motion-patterns.md). Runtime: [docs/animation-system.md](../../docs/animation-system.md), [`lib/motion.ts`](../../lib/motion.ts).

## Duration

| Token | Value | Use |
|-------|-------|-----|
| `--duration-instant` | 100ms | Opacity flickers, toggle knobs, candle tick |
| `--duration-fast` | 150ms | Hover, focus color, button feedback |
| `--duration-quick` | 200ms | Tooltips, icon morphs |
| `--duration-normal` | 300ms | Dropdowns, accordion, card enter |
| `--duration-moderate` | 400ms | Modal present, sidebar expand |
| `--duration-slow` | 600ms | Section reveal, overlay draw |
| `--duration-slower` | 1000ms | Hero orchestration, lesson timeline |

## Easing

| Token | Curve | Use |
|-------|-------|-----|
| `--ease-linear` | linear | Progress bars, determinate loaders |
| `--ease-out` | cubic-bezier(0.16, 1, 0.3, 1) | Exits to rest — preferred UI enter |
| `--ease-in` | cubic-bezier(0.4, 0, 1, 1) | Elements leaving |
| `--ease-in-out` | cubic-bezier(0.4, 0, 0.2, 1) | Symmetric moves |
| `--ease-standard` | cubic-bezier(0.2, 0, 0, 1) | General UI |
| `--ease-emphasized` | same family | Important state change |
| `--ease-decelerate` | cubic-bezier(0, 0, 0, 1) | Enter / settle |
| `--ease-accelerate` | cubic-bezier(0.3, 0, 1, 1) | Exit |
| `--ease-spring` | overshoot | Rare playful moments — **not** on prices |
| `--ease-elastic` | elastic | Avoid on trading data |
| `--ease-bounce` | bounce | Avoid on trading data |

## CSS

```css
.button {
  transition: background-color var(--duration-fast) var(--ease-standard);
}
```

## Motion (React)

```ts
import { DURATION, EASE } from "@/lib/motion";
```

## Reduced motion

All duration tokens → `0ms` under `prefers-reduced-motion`. Also short-circuit in Motion via `useReducedMotion()`.

## Properties

| Prefer | Avoid |
|--------|-------|
| opacity, transform | width/height layout thrash |
| translate, scale | top/left |
| | box-shadow animation at list scale |

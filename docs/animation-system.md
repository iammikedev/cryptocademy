# Animation System

Motion principles for pages, charts, and educational UI. Tokens in `app/globals.css` and [design-system/tokens/animation.md](../design-system/tokens/animation.md).

## Principles

1. **Purposeful** — Motion explains state change, not decoration
2. **Fast by default** — Most UI uses `--duration-fast` or `--duration-normal`
3. **Respectful** — Honor `prefers-reduced-motion`
4. **Performant** — Animate `transform` and `opacity` primarily
5. **Consistent** — Use token durations and easing curves

## Token reference

| Token | Value |
|-------|-------|
| `--duration-instant` | 100ms |
| `--duration-fast` | 150ms |
| `--duration-normal` | 250ms |
| `--duration-slow` | 400ms |
| `--duration-slower` | 600ms |

Easing: `--ease-standard`, `--ease-emphasized`, `--ease-decelerate`, `--ease-accelerate`

## Page transitions

Lesson-to-lesson navigation:

- Content fade: opacity 0 → 1 over `--duration-normal`
- Optional subtle Y translate (8px) with `--ease-decelerate`
- Prefer Next.js soft navigation without full page flash

Implementation: Motion `AnimatePresence` on client layout wrapper (minimal scope).

## Hover interactions

| Element | Animation |
|---------|-----------|
| Button | `background-color` `--duration-fast` |
| Card (interactive) | `shadow` + `translateY(-1px)` `--duration-fast` |
| Nav item | `background-color` `--duration-fast` |
| Chart toolbar icon | `background-color` only |

No scale bounce on financial UI — maintain professional tone.

## Loading states

| Pattern | Motion |
|---------|--------|
| Skeleton | Pulse opacity (Tailwind `animate-pulse`) |
| Chart loading | Staggered bar heights, `--duration-slow` loop |
| Spinner | Rotate continuous; pause under reduced motion |

Replace skeleton with content using crossfade `--duration-normal`.

## Chart animations

| Event | Behavior |
|-------|----------|
| Initial load | Candles draw left-to-right over `--duration-slower` (education mode) |
| Live update | Last candle width/height `--duration-instant` |
| Overlay reveal (FVG, OB) | Zone opacity 0 → target over `--duration-slow` |
| Zoom/pan | `--duration-fast` ease on axis labels only; data instant |

Disable candle draw animation when `prefers-reduced-motion: reduce`.

## Card animations

- Enter: opacity + `y: 8` → `0`, stagger children 50ms
- Exit: opacity only, `--duration-fast`
- Use for lesson catalog grid, not chart panels

## Timeline / hero (education)

**Timeline scrubber** — stepping through BOS/CHOCH events:

- Scrub head moves with `--ease-standard`
- Active annotation fades in `--duration-normal`
- Sync narration text crossfade

**Hero (marketing):**

- Headline: opacity + Y over `--duration-slower`
- Subhead delay 100ms stagger
- Chart preview loop subtle — avoid distracting motion

## Implementation

- Library: Motion (ADR-005)
- Client components only
- `useReducedMotion()` → skip or set `duration: 0`

```tsx
const shouldReduceMotion = useReducedMotion();

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{
    duration: shouldReduceMotion ? 0 : 0.25,
    ease: [0.2, 0, 0, 1],
  }}
/>
```

## Related

- [design-system/tokens/animation.md](../design-system/tokens/animation.md)
- [performance.md](./performance.md)

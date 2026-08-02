# Animation Tokens

Motion design tokens from `app/globals.css`. Implementation details in [docs/animation-system.md](../../docs/animation-system.md).

## Duration tokens

```css
:root {
  --duration-instant: 100ms;
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 400ms;
  --duration-slower: 600ms;
}
```

| Token | Value | Use |
|-------|-------|-----|
| `--duration-instant` | 100ms | Opacity micro-feedback |
| `--duration-fast` | 150ms | Hover, focus transitions |
| `--duration-normal` | 250ms | Panel expand, dropdown |
| `--duration-slow` | 400ms | Page section reveal |
| `--duration-slower` | 600ms | Hero, timeline orchestration |

## Easing tokens

```css
:root {
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-emphasized: cubic-bezier(0.2, 0, 0, 1);
  --ease-decelerate: cubic-bezier(0, 0, 0, 1);
  --ease-accelerate: cubic-bezier(0.3, 0, 1, 1);
}
```

| Token | Use |
|-------|-----|
| `--ease-standard` | General UI transitions |
| `--ease-emphasized` | Important state changes |
| `--ease-decelerate` | Elements entering (move to rest) |
| `--ease-accelerate` | Elements exiting |

## CSS usage

```css
.button {
  transition: background-color var(--duration-fast) var(--ease-standard);
}
```

## Motion (React) usage

```tsx
import { motion } from 'motion/react';

<motion.div
  transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
/>
```

Map Motion durations to token values (250ms = `--duration-normal`).

## Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-instant: 0ms;
    --duration-fast: 0ms;
    --duration-normal: 0ms;
    --duration-slow: 0ms;
    --duration-slower: 0ms;
  }
}
```

Motion components should also check `useReducedMotion()` and skip or simplify animations.

## Transition properties

Animate only compositor-friendly properties when possible:

| Preferred | Avoid |
|-----------|-------|
| `opacity` | `width` / `height` (layout) |
| `transform` | `top` / `left` |
| `background-color` | `box-shadow` (expensive at scale) |

## Related

- ADR-005 in [architecture/decision-records.md](../../architecture/decision-records.md)
- [docs/animation-system.md](../../docs/animation-system.md)

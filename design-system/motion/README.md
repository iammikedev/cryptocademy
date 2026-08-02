# Motion System

Runtime animation engine for Crypto Futures Academy. Tokens live in `app/globals.css`; typed helpers in [`lib/motion/`](../../lib/motion/); components in [`components/motion/`](../../components/motion/); hooks in [`hooks/motion/`](../../hooks/motion/).

**Live catalog:** [`/motion`](../../app/(system)/motion/page.tsx)

## Principles

1. Purposeful — explain state change, do not decorate
2. Physical — prefer springs (`SPRING.gentle` / `smooth`) over linear
3. Respectful — honor `prefers-reduced-motion` via `AnimationProvider`
4. Performant — animate `transform` + `opacity` (GPU); avoid layout thrash
5. No bounce on money — counters / PnL use decelerate only, never `SPRING.bouncy`

## Folder map

```
lib/motion/           # constants, transitions, variants, reduce helpers
components/motion/    # AnimationProvider + reusable UI primitives
hooks/motion/         # useInViewAnimation, useStagger, useParallax, …
app/(system)/motion/  # developer showcase
```

## Quick start

```tsx
import { FadeIn, MotionCard, TextReveal } from "@/components/motion";
import { DURATION, fadeUp, SPRING } from "@/lib/motion";
import { useStagger } from "@/hooks/motion";

<FadeIn>
  <MotionCard lighting glow>Lesson card</MotionCard>
</FadeIn>
```

`AnimationProvider` is wired in `components/providers.tsx` (root layout).

## Constants

| Export | Use |
|--------|-----|
| `DURATION` / `DURATION_MS` | FAST→SLOWER + `exit` / `entrance` aliases |
| `EASE` | Cubic beziers from design tokens |
| `SPRING` | `gentle`, `bouncy`, `smooth`, `snappy`, `playful` |
| `SPRING_GENTLE` / `_BOUNCY` / `_SMOOTH` | Aliases |
| `STAGGER` | `tight` · `normal` · `relaxed` · `slow` |
| `TRANSITION` | Named Motion transitions |
| `VIEWPORT` | Default once-in-view config |
| `PAGE` | Route transition timing |

## Variants

Factories accept `{ distance, scale, blur, rotate, delay, transition, staggerChildren }`.

| Group | Examples |
|-------|----------|
| Entrance | `fadeIn`, `fadeUp/Down/Left/Right`, `scaleIn/Out`, `zoom`, `rotateIn`, `flip`, `blurIn` |
| Reveal | `heroReveal`, `pageReveal`, `sectionReveal`, `imageReveal`, `glassReveal`, `glowReveal` |
| Stagger | `listStagger`, `gridStagger`, `createStagger()` |
| Overlay | `modalVariants`, `drawerVariants`, `toastVariants`, `tooltipVariants` |
| Interaction | `buttonHover`, `cardHover`, `magneticHover` |
| Text | `wordReveal`, `letterReveal`, `headingReveal` |
| Infinite | `floating`, `pulse`, `breathing`, `shimmer`, `loadingDots` |

## Hooks

| Hook | Role |
|------|------|
| `useReducedMotion` | Provider-aware reduced motion |
| `useAnimationConfig` | Durations, springs, `d()` helper |
| `useInViewAnimation` | Once-in-view controls |
| `useStagger` | Container + item variants |
| `useScrollReveal` | Scroll effect presets |
| `usePageTransition` | App Router pathname transitions |
| `useMousePosition` | Pointer + spring values |
| `useParallax` | Scroll-linked offset |
| `useFloatingAnimation` | Infinite float |
| `useCounterAnimation` | Count-up (decelerate) |
| `useTypingAnimation` | Typewriter |
| `useSmoothScroll` | Smooth scroll helper |

## Components

Import from `@/components/motion`:

- **Shell:** `AnimationProvider`, `PageTransition`, `Reveal`, `FadeIn`, `SectionReveal`, `StaggerGroup`
- **Chrome:** `MotionButton`, `MotionCard`, `Magnetic`, `CursorGlow`, `Spotlight`
- **Text:** `TextReveal`, `TypingText`, `AnimatedCounter`, `GradientWipe`
- **FX:** backgrounds (`AnimatedGrid`, `Aurora`, …), loading, progress, `KpiCard`, `MotionTimeline`, `FlowDiagram`
- **Depth:** `Parallax`, `Floating`, `ScrollProgress`

## Page transitions

```tsx
import { PageTransition } from "@/components/motion";

// Inside a client layout segment — chrome stays outside
<PageTransition style="fade-up">{children}</PageTransition>
```

Styles: `fade` | `fade-up` | `slide` | `scale`. Pathname key supports back/forward. Avoid wrapping persistent shells to prevent white flashes.

## Best practices

- Keep UI feedback ≤ 300ms; section reveals ≤ 600ms
- Lazy-mount heavy backgrounds (particles / aurora) only where needed
- Prefer `transform-gpu` + short-lived `will-change`
- Magnetic / cursor glow = marketing surfaces only
- Pair motion with text/icon state — never communicate by animation alone
- Under reduced motion: duration 0, disable infinite loops

## Related

- [docs/animation-system.md](../../docs/animation-system.md)
- [tokens/animation.md](../tokens/animation.md)
- [tokens/motion-patterns.md](../tokens/motion-patterns.md)
- ADR-005 (Motion)

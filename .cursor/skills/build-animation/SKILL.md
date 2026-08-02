---
name: build-animation
description: Implements Motion animations with prefers-reduced-motion support for the Next.js app. Use when adding transitions, micro-interactions, page enters, chart reveals, or motion polish; triggers include "animate", "motion", "transition", "micro-interaction".
---

# Build Animation

## Purpose

Add purposeful Motion (`motion` package) animations that enhance comprehension without harming performance. All animations must respect `prefers-reduced-motion`.

## When to use

- Page/section enter transitions, staggered lists, modal open/close
- Chart draw-in, tooltip fades, progress indicators
- User mentions: "animate", "motion", "transition", "spring", "fade"

## Thinking process

1. Read `design-system/motion/` for duration, easing, and stagger tokens.
2. Ask: Does motion communicate state change or is it decorative? Prefer the former.
3. Check reduced-motion path before writing keyframes.
4. Prefer `transform` and `opacity` only (GPU-friendly); avoid animating `width`/`height`.
5. Client component required — wrap minimal subtree.

## Implementation steps

1. Create or reuse motion utilities in `lib/motion/`:
   - `useReducedMotion()` hook wrapping `window.matchMedia('(prefers-reduced-motion: reduce)')`
   - Preset variants: `fadeIn`, `slideUp`, `staggerContainer`, `staggerItem`
2. Import from `motion/react` (not `framer-motion`).
3. Wrap animated element: `<motion.div variants={...} initial="hidden" animate="visible" />`.
4. For lists, use `staggerChildren` on parent variant.
5. Layout animations: `layout` prop sparingly; test perf on large lists.
6. Page transitions: coordinate with App Router — animate within page component, not layout unless documented.
7. Exit animations: `AnimatePresence` with stable `key` props.
8. Confirm reduced-motion fallback is wired.
9. Verify no animation blocks interaction; keep durations ≤ 300ms for UI feedback, ≤ 600ms for reveals.

## Best practices

```tsx
// Reduced-motion pattern
const prefersReducedMotion = useReducedMotion();
const transition = prefersReducedMotion ? { duration: 0 } : { duration: 0.3, ease: "easeOut" };
```

- Never animate essential information solely through motion; pair with text/icon changes.
- Disable infinite animations when reduced motion is on.
- Use `will-change` sparingly; remove after animation completes if set.
- Do not animate during SSR — render static first frame.
- Document preset names in `design-system/motion/README.md` when adding new variants.

## Output format

```
## Animation: [Name]

**Target**
- Component: [path]
- Trigger: [mount/hover/state change]

**Variants**
- [variant names and key values]

**Reduced motion**
- Fallback: [instant / opacity-only / disabled]

**Performance notes**
- Properties animated: [transform, opacity]
- Duration: [ms]

**Files**
- [list]
```

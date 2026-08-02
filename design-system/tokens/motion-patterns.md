# Motion Patterns

Specifications for page transitions, micro-interactions, scroll, and cursor effects.

## Page transitions

| Type | Behavior | Duration |
|------|----------|----------|
| Fade | opacity 0→1 | normal (300ms) |
| Slide | opacity + translateX/Y 12px | normal + ease-out |
| Scale | opacity + scale 0.98→1 | normal (modals) |
| Shared element | layoutId sparingly | moderate |
| Blur | backdrop / content blur 0→8px | moderate (modal open) |
| Depth | shadow + y lift | fast–normal |

Lesson navigation: fade + 8px Y with `--ease-decelerate`. Prefer soft Next.js navigation without full white flash.

## Micro-interactions

| Target | Motion |
|--------|--------|
| Button hover | bg `--duration-fast`; no scale bounce |
| Button press | translateY(0.5px) or brightness |
| Card hover (interactive) | bg → `--card-hover`; optional 1px lift |
| Sidebar expand | width `--duration-moderate` + ease-standard |
| Nav item | bg wash fast |
| Chart tool | bg only |
| Checklist complete | check draw 200–300ms; opacity |
| Timeline scrub | head ease-standard; annotation fade normal |
| Simulator step | crossfade panel normal |
| Quiz select | border/ring fast; correct/incorrect color after submit |
| Journal save | success toast slide |
| Trade entry/exit markers | opacity + scale 0.9→1 quick; use chart colors |

## Scroll animations

| Effect | Use | Notes |
|--------|-----|-------|
| Reveal | Section enter | opacity + Y 16px; once |
| Parallax | Hero atmosphere only | subtle; disable if reduced motion |
| Fade | Footers / fades | |
| Scale | Feature callouts | 0.96→1 |
| Rotate | Avoid for data | decorative only |
| Progress bar | Lesson reading | linear |
| Section indicators | Dot nav | |

## Cursor effects (optional enhancement)

| Effect | Guidance |
|--------|----------|
| Soft glow | Accent glow under pointer on hero — low opacity |
| Magnetic buttons | Marketing CTAs only; not chart tools |
| Interactive cards | Hover lighting via `--hover-overlay` |
| Hover lighting | CSS gradient follow — performance budget aware |

Never apply magnetic/cursor FX inside dense trading panels.

## Loading motion

| Pattern | Spec |
|---------|------|
| Skeleton | `.skeleton` pulse |
| Shimmer | `.shimmer` |
| Animated candles | Staggered rects, candle-pulse |
| Progress ring | SVG stroke dashoffset, linear |
| Chart loading | Slow stagger left→right; disable if reduced motion |

## Spring / elastic / bounce

Reserved for non-financial delight (achievement unlock). **Forbidden** on price ticks, PnL, and order-ticket numbers.

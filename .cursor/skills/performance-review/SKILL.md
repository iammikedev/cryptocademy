---
name: performance-review
description: Runs a performance audit workflow for Next.js pages and components — Core Web Vitals, bundle size, and render cost. Use when optimizing speed, investigating slow pages, or when the user mentions performance, LCP, bundle, or lighthouse.
---

# Performance Review

## Purpose

Identify and fix performance bottlenecks in the Next.js App Router app — server/client boundaries, bundle size, render waterfalls, chart/dashboard cost — following `architecture/performance.md` and `.cursor/rules/performance.md`.

## When to use

- Slow page load or interaction reported
- Before shipping chart-heavy or dashboard features
- User mentions: "performance", "slow", "LCP", "CLS", "bundle size", "lighthouse", "optimize"

## Thinking process

1. Define the target: page URL, component, or user flow.
2. Classify issue: network, JS bundle, render, animation, or data fetching.
3. Prefer measurement before optimization — avoid premature memoization.
4. Server Components first; client JS only where needed.
5. Trading charts and Motion are common hotspots.

## Implementation steps

1. **Baseline**
   - `pnpm build` — inspect route sizes in output
   - Lighthouse or Web Vitals in devtools on target page
   - React DevTools Profiler for interaction jank

2. **Server/client audit**
   - Remove unnecessary `"use client"` directives
   - Dynamic import heavy modules: `next/dynamic` with loading skeleton
   - Split chart/simulator code from page shell

3. **Data fetching**
   - Parallelize independent React Query fetches
   - Avoid request waterfalls in RSC (fetch in parallel at page level)
   - Set appropriate `staleTime` for educational content

4. **Rendering**
   - Memoize expensive chart path calculations
   - Virtualize long lists (trade history, lesson lists)
   - Avoid context providers high in tree when only subtree needs state

5. **Assets**
   - `next/image` with explicit sizes for illustrations
   - Font subsetting via `next/font`
   - Lazy-load below-fold sections

6. **Animation**
   - Animate transform/opacity only
   - Disable heavy animations on reduced motion and low-end devices if detected

7. **Verify**
   - Re-run build + Lighthouse; compare metrics
   - Document trade-offs if optimization limits functionality

## Best practices

- Measure LCP element — often hero image or large chart; prioritize its load.
- Keep client bundle for dashboard widgets isolated per widget where possible.
- Do not blanket `useMemo`/`useCallback` — profile first.
- Prefetch critical routes with `<Link prefetch>`.
- Stream RSC with Suspense boundaries for slow widgets.
- Record before/after numbers in review output.

## Output format

```markdown
# Performance Review: [Target]

## Baseline
| Metric | Before |
|--------|--------|
| LCP    | ...    |
| INP    | ...    |
| Bundle (route) | ... |

## Issues
1. **[Severity]** [Description]
   - Cause: ...
   - Fix: ...

## Changes applied
- [file]: [change summary]

## After
| Metric | After |
|--------|-------|
| ...    | ...   |

## Follow-ups
- [ ] ...
```

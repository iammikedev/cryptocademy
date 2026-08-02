# Performance

Performance guidelines for an education platform with interactive charts.

## Goals

| Metric | Target (guideline) |
|--------|-------------------|
| LCP | < 2.5s on lesson pages |
| INP | < 200ms on interactions |
| CLS | < 0.1 |
| Client JS (lesson page) | Minimize — RSC first |

Measure with Lighthouse and Vercel Analytics (future).

## React Server Components

- Fetch lesson content on server — zero client fetch for static prose
- Stream HTML with Suspense boundaries
- Avoid `"use client"` at layout roots

## Bundle optimization

From `next.config.ts`:

```typescript
experimental: {
  optimizePackageImports: ['lucide-react', 'motion'],
},
```

Additional practices:

- Dynamic import heavy chart libraries: `next/dynamic({ ssr: false })`
- Tree-shake Lucide — named imports only
- Analyze bundle: `@next/bundle-analyzer` (when needed)

## React Query caching

| Data | staleTime guidance |
|------|-------------------|
| Lesson catalog | 1 hour+ |
| Static glossary | Infinity (until invalidate) |
| Demo market data | 30–60 seconds |
| User progress | 0 on focus refetch |

Prefetch critical queries in RSC for faster TTI.

## Chart performance

- Limit visible bars/candles (viewport + buffer)
- Decimate for zoomed-out views
- Use canvas/WebGL for large datasets (future decision)
- Throttle pan/zoom handlers with `requestAnimationFrame`
- Avoid React state updates on every mousemove — use refs + single rAF commit

## Images

- `next/image` with avif/webp (`next.config.ts`)
- Explicit width/height to prevent CLS
- SVG for diagrams where possible

## Fonts

- Geist via `next/font` — subset, self-hosted
- `font-display: swap` handled by Next font loader

## Memoization

Apply selectively on chart client components after profiling. See [coding-standards.md](./coding-standards.md).

## Animation

- Prefer `transform` and `opacity`
- Honor reduced motion — zero duration tokens
- Don't animate layout properties on chart resize

## Third-party scripts

Avoid analytics/chat widgets on chart-heavy routes until lazy-loaded.

## Monitoring

Future:

- Vercel Speed Insights
- Error tracking (Sentry) with performance spans

## Checklist for new features

- [ ] Can this be a Server Component?
- [ ] Is chart code split from lesson routes?
- [ ] Are query keys and staleTime appropriate?
- [ ] Loading skeletons match final dimensions?
- [ ] Lighthouse run on affected routes

## Related

- [architecture/rendering.md](../architecture/rendering.md)
- [animation-system.md](./animation-system.md)

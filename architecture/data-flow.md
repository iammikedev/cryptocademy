# Data Flow

Boundaries between server rendering, client interactivity, React Query, Zustand, and Server Actions.

## State ownership matrix

| Data kind | Owner | Mechanism | Example |
|-----------|-------|-----------|---------|
| Static content / SEO | Server | RSC fetch, cache | Lesson markdown, metadata |
| Remote async data | Server → Client | React Query | OHLCV candles, lesson list |
| UI ephemeral | Client | React `useState` | Open dropdown, hover index |
| Cross-component UI | Client | Zustand | Chart zoom, active tool, sidebar collapse |
| Form draft (local) | Client | React Hook Form | Settings form |
| Mutations | Server | Server Actions + RQ invalidation | Save progress (future) |
| Theme | Client | `next-themes` + CSS vars | Dark mode toggle |

## Request lifecycle (typical page)

```
1. Browser requests /lessons/market-structure
2. Next.js runs RSC tree on server
   ├── layout.tsx (server) — shell, fonts
   └── page.tsx (server) — prefetch lesson metadata
3. HTML streamed to client with RSC payload
4. Client hydrates interactive islands ("use client")
5. React Query hydrates/dehydrates prefetched queries (if configured)
6. User interaction updates Zustand / local state
7. React Query refetches on interval or user action
```

## Server vs client boundaries

### Server (default)

- Data fetching for initial render
- Accessing secrets and env vars
- Heavy computation not needed interactively
- SEO-critical content

### Client (`"use client"`)

- Event handlers (click, drag, zoom)
- Browser APIs (localStorage, ResizeObserver)
- Motion animations
- Chart canvas/SVG manipulation
- Zustand stores

**Rule:** Push `"use client"` to the smallest subtree that needs it.

## React Query boundaries

Use TanStack React Query for:

- Market data snapshots
- Lesson/catalog lists
- Any data backed by HTTP or Server Actions with cache semantics

```typescript
// Pattern: query key factory in feature or lib
const chartKeys = {
  all: ['chart'] as const,
  candles: (symbol: string, tf: string) => [...chartKeys.all, 'candles', symbol, tf] as const,
};
```

**Do not** store React Query results in Zustand. Selectors and `queryClient.setQueryData` are sufficient for optimistic updates.

### Prefetching (RSC → client)

1. Server component creates `QueryClient`
2. `prefetchQuery` for known keys
3. Dehydrate and pass to `HydrationBoundary` in client provider
4. Client picks up cached data without loading flash

## Zustand boundaries

Use Zustand for **client-only, synchronous UI state** shared across components:

- Active drawing tool on chart
- Sidebar collapsed state
- Selected timeframe (if not URL-driven)
- Playback/scrub position in educational animations

**Do not** use Zustand for:

- Server-fetched lists (use React Query)
- Form state (use React Hook Form)
- URL-routable state (use searchParams / route params)

## Server Actions

Use for mutations that should run on the server:

- Persist user progress
- Submit feedback
- Trigger revalidation

Pattern:

```
Server Action → DB/API → revalidatePath / queryClient.invalidateQueries
```

Keep actions in `features/<name>/actions/` or `app/actions/`.

## URL as state

Prefer URL for shareable/bookmarkable state:

| State | URL mechanism |
|-------|---------------|
| Active lesson | `/lessons/[slug]` |
| Symbol + timeframe | `?symbol=BTC&tf=1h` |
| Chart module tab | parallel route or `?view=structure` |

Zustand complements URL state; it does not replace routable state.

## Error and loading flow

```
RSC loading.tsx     → route-level skeleton
Suspense boundary   → component-level fallback
React Query         → isPending, isError, error, retry
error.tsx           → route-level error boundary
Client ErrorBoundary → chart/widget isolation (optional)
```

## Anti-patterns

| Anti-pattern | Why | Fix |
|--------------|-----|-----|
| Fetch in `useEffect` + Zustand | No cache, duplicate requests | React Query |
| Global store for all data | Stale, untyped | Split RQ + Zustand |
| Server Action for read-heavy data | No SWR/cache | RSC fetch + RQ |
| Prop drilling 5+ levels | Fragile | Context or Zustand (UI only) |

## Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     Server (RSC)                         │
│  fetch lesson meta ──► render HTML ──► prefetch RQ keys │
└────────────────────────────┬────────────────────────────┘
                             │ hydrate
                             ▼
┌─────────────────────────────────────────────────────────┐
│                     Client                               │
│                                                          │
│  ┌─────────────┐    ┌──────────────┐    ┌────────────┐  │
│  │ React Query │◄──►│ Server Action│    │  Zustand   │  │
│  │ (async data)│    │ (mutations)  │    │ (UI state) │  │
│  └──────┬──────┘    └──────────────┘    └─────┬──────┘  │
│         │                                       │        │
│         └───────────────┬───────────────────────┘        │
│                         ▼                                │
│                   Chart / Lesson UI                      │
└─────────────────────────────────────────────────────────┘
```

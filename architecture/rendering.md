# Rendering Strategy

React Server Components, streaming, Suspense, parallel routes, and dynamic routes in the App Router.

## Defaults

| Concern | Default |
|---------|---------|
| Component type | Server Component |
| Data fetching | Server-side in RSC or React Query on client leaves |
| Navigation | Client-side via `<Link>` |
| Metadata | `export const metadata` or `generateMetadata` in layouts/pages |

## React Server Components (RSC)

**Use RSC for:**

- Lesson content pages
- Static marketing pages
- Layout shells without client interactivity
- Initial data assembly before streaming

**Mark `"use client"` only when the module uses:**

- `useState`, `useEffect`, `useReducer`, etc.
- Event handlers on native elements
- Browser-only APIs
- Motion, chart interactivity, or third-party client libraries

### Composition pattern

```
LessonPage (RSC)
├── LessonHeader (RSC)
├── LessonBody (RSC) — markdown content
└── ChartDemo (client) — interactive chart island
    └── ChartToolbar (client)
```

Pass serializable props from server to client. No functions unless using Server Actions.

## Streaming

Next.js streams RSC output by default.

### Route-level

- `loading.tsx` — instant skeleton while segment loads
- Nested layouts stream independently

### Component-level

Wrap async server components or client data boundaries in `<Suspense>`:

```tsx
<Suspense fallback={<ChartSkeleton />}>
  <ChartPanel symbol="BTC" />
</Suspense>
```

**Guideline:** One Suspense boundary per independently loading widget (chart, sidebar stats, related lessons).

## Parallel routes

Use `@slot` folders for simultaneously rendered regions:

```
app/(learn)/layout.tsx
app/(learn)/@sidebar/default.tsx
app/(learn)/@sidebar/lessons/page.tsx
app/(learn)/lessons/[slug]/page.tsx
```

**Use cases:**

- Persistent sidebar while main content navigates
- Multi-panel chart layout (price + order flow + lesson notes)
- Modal slots (`@modal`) for intercepting routes

### Conventions

- Each slot needs `default.tsx` for soft navigation fallbacks
- Slot names reflect UI role: `@sidebar`, `@chart`, `@modal`
- Layout receives `{ children, sidebar }` props

## Dynamic routes

| Pattern | Example | Use |
|---------|---------|-----|
| `[slug]` | `/lessons/[slug]` | Lesson pages |
| `[...catchAll]` | `/docs/[...slug]` | Nested doc paths |
| `[[...optional]]` | `/chart/[[...params]]` | Optional deep linking |

### `generateStaticParams`

Pre-render known lesson slugs at build time; fallback to dynamic for new content.

### Dynamic segment config

```typescript
export const dynamic = 'force-static'; // marketing
export const dynamic = 'force-dynamic'; // live market demo (rare)
export const revalidate = 3600; // ISR for lesson catalog
```

Prefer ISR/revalidate over force-dynamic for education content.

## Intercepting routes (future)

For in-context modals (e.g. glossary term overlay):

```
app/(learn)/lessons/[slug]/page.tsx
app/(learn)/lessons/(.)glossary/[term]/page.tsx
```

## Metadata and OG

- Static metadata in layouts
- `generateMetadata` for dynamic lesson pages (title, description, OG image)

## Performance notes

- Minimize client JS at route root — keep `"use client"` leaves small
- `next/dynamic` with `{ ssr: false }` only for browser-only libraries (heavy chart libs)
- `optimizePackageImports` for `lucide-react` and `motion` (see `next.config.ts`)

## Checklist for new routes

- [ ] Is the page mostly static? → RSC
- [ ] Interactive chart/form? → Client island
- [ ] Multiple independent panels? → Parallel routes
- [ ] Shareable URL state? → Dynamic segment or searchParams
- [ ] Loading UX? → `loading.tsx` + Suspense
- [ ] Error UX? → `error.tsx` + optional widget boundary

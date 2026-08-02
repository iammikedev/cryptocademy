# System Architecture Overview

## Purpose

The platform teaches trading concepts — market structure, liquidity, order blocks, fair value gaps, risk management — through interactive charts, lessons, and visual explanations. It is **not** a trading terminal or exchange client.

## High-level diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │ RSC Pages    │  │ Client       │  │ Chart / Interactive    │ │
│  │ (lessons,    │  │ Components   │  │ Widgets (Motion,       │ │
│  │  layouts)    │  │ (forms, nav) │  │  canvas/SVG overlays)  │ │
│  └──────┬───────┘  └──────┬───────┘  └───────────┬────────────┘ │
│         │                 │                       │              │
│         └─────────────────┼───────────────────────┘              │
│                           ▼                                      │
│              React Query (server/async state)                    │
│              Zustand (UI / session ephemeral state)              │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Next.js App Router (Node)                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │ RSC         │  │ Server      │  │ Route Handlers /        │  │
│  │ Layouts     │  │ Actions     │  │ API routes (future)     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
              External data (market APIs, CMS, auth — future)
```

## Layer responsibilities

### Presentation (`app/`, `components/`)

- **App Router** defines routes, layouts, loading/error UI, and metadata.
- **RSC pages** fetch and render static or cacheable content on the server.
- **Client components** handle user input, animations, and chart interactivity.

### Features (`features/`)

Self-contained domain modules. Each feature may include:

- Route segments (or be imported into `app/`)
- Feature-specific components, hooks, stores, and types
- Co-located tests

Examples (planned): `features/chart`, `features/lessons`, `features/glossary`.

### Shared (`shared/`)

Cross-feature code that is not generic enough for `components/ui` but reused by multiple features.

### Infrastructure (`lib/`, `hooks/`, `types/`, `utils/`)

App-wide utilities: query client setup, `cn()` helper, shared hooks, global types.

### Design system (`design-system/`)

Documentation for tokens and components. Source of truth for CSS variables is `app/globals.css`.

### Domain knowledge (`docs/trading/`)

Concept definitions for agents and developers. Not executable code.

## Technology choices

See [decision-records.md](./decision-records.md) for ADRs on pnpm, App Router, Zustand+React Query, shadcn, and Motion.

## Deployment target

Vercel-compatible Next.js deployment:

- Static and dynamic RSC output
- Edge middleware (future: auth, geo)
- Image optimization via `next/image`

## Security posture (planned)

- No private keys or exchange credentials in client bundles
- Environment variables server-side only
- CSP and security headers via Next.js config (to be hardened)

## Scalability considerations

- Chart data fetched incrementally; avoid shipping full history to client
- React Query caching and stale-while-revalidate for market snapshots
- Code-split client chart libraries at feature boundaries
- Parallel routes for independent chart panels (see [rendering.md](./rendering.md))

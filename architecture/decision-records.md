# Architecture Decision Records (ADRs)

## Template

Use this template for new decisions:

```markdown
## ADR-NNN: Title

**Status:** Proposed | Accepted | Deprecated | Superseded by ADR-XXX
**Date:** YYYY-MM-DD
**Context:** What problem are we solving?
**Decision:** What did we choose?
**Consequences:** Positive and negative outcomes
**Alternatives considered:** What else was evaluated?
```

---

## ADR-001: pnpm as package manager

**Status:** Accepted  
**Date:** 2026-08-02  
**Context:** Need fast, disk-efficient dependency management with strict node_modules layout for reproducible CI and agent environments.

**Decision:** Use **pnpm** (v9+) with `packageManager` field pinned in `package.json`.

**Consequences:**

- Faster installs and less disk usage via content-addressable store
- Strict dependency resolution reduces phantom dependency bugs
- All agents and CI must use pnpm, not npm/yarn

**Alternatives considered:**

- **npm** — slower, flat hoisting can hide missing deps
- **yarn berry** — stronger PnP mode adds compatibility friction with some tools

---

## ADR-002: Next.js App Router

**Status:** Accepted  
**Date:** 2026-08-02  
**Context:** Platform needs SEO for educational content, streaming layouts, and server-first data loading with selective client interactivity for charts.

**Decision:** Use **Next.js 15 App Router** with React Server Components as the default rendering model.

**Consequences:**

- Server components reduce client JS for lesson pages
- Parallel routes and streaming enable multi-panel chart layouts
- Team must understand RSC/client boundaries and `"use client"` discipline
- Pages Router patterns are out of scope

**Alternatives considered:**

- **Pages Router** — mature but lacks first-class RSC and parallel routes
- **Remix** — strong data model; less alignment with Vercel deployment defaults and existing Next ecosystem

---

## ADR-003: Zustand + React Query state split

**Status:** Accepted  
**Date:** 2026-08-02  
**Context:** Application mixes server-fetched market/lesson data with ephemeral UI state (chart tools, sidebar). A single store creates cache invalidation and stale data problems.

**Decision:**

- **TanStack React Query** — all async/server-backed data (fetch, cache, invalidate, prefetch)
- **Zustand** — client-only UI and session ephemeral state
- **React state / URL** — local component state and shareable route state

**Consequences:**

- Clear ownership reduces bugs from duplicated fetch logic
- React Query DevTools aid debugging market data flows
- Agents must not store query results in Zustand

**Alternatives considered:**

- **Redux Toolkit + RTK Query** — heavier boilerplate for current scope
- **Zustand only** — no built-in cache/stale/retry semantics for server data
- **Jotai** — fine-grained atoms; steeper learning curve for chart-wide state

---

## ADR-004: shadcn/ui component foundation

**Status:** Accepted  
**Date:** 2026-08-02  
**Context:** Need accessible, customizable components without a opaque component library lock-in. Trading UI requires consistent forms, dialogs, and navigation.

**Decision:** Use **shadcn/ui** pattern — Radix UI primitives, copied into `components/ui/`, styled with Tailwind v4 and project tokens from `app/globals.css`.

**Consequences:**

- Full source ownership of components; easy customization
- Radix provides accessibility baseline
- Components must stay aligned with `design-system/` docs
- Manual updates when upstream shadcn recipes change

**Alternatives considered:**

- **MUI / Chakra** — opinionated theming, harder to match custom chart-dense UI
- **Raw Radix** — more assembly work per component

---

## ADR-005: Motion for animation

**Status:** Accepted  
**Date:** 2026-08-02  
**Context:** Educational UI needs page transitions, chart reveal animations, timeline scrubbing, and micro-interactions. Animations must respect `prefers-reduced-motion`.

**Decision:** Use **Motion** (formerly Framer Motion) v12+ for client-side animation. Durations and easing come from CSS variables in `app/globals.css`.

**Consequences:**

- Declarative animation API integrates well with React client components
- `optimizePackageImports: ['motion']` in Next config reduces bundle size
- Animations live in client components only
- Must gate or zero-out motion tokens when reduced motion is preferred (see globals.css)

**Alternatives considered:**

- **CSS only** — sufficient for simple hovers; insufficient for orchestrated chart timelines
- **react-spring** — smaller community momentum; less documentation for agents

---

## Index

| ADR | Title | Status |
|-----|-------|--------|
| 001 | pnpm as package manager | Accepted |
| 002 | Next.js App Router | Accepted |
| 003 | Zustand + React Query split | Accepted |
| 004 | shadcn/ui component foundation | Accepted |
| 005 | Motion for animation | Accepted |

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

## ADR-006: Dark-mode-only product theme

**Status:** Accepted  
**Date:** 2026-08-03  
**Context:** Crypto Futures Academy targets a premium desktop trading-education aesthetic (terminal-like calm). Supporting light and dark doubles token QA surface and dilutes brand cohesion for a product that will never need marketing light-mode landing inside the app shell.

**Decision:** Ship the **product shell dark-only**. Force `class="dark"` on `<html>` via `next-themes` (`forcedTheme="dark"`, `enableSystem={false}`). Keep light token definitions in `globals.css` for Storybook/docs isolation only; the app does not offer a theme toggle.

**Consequences:**

- Single visual universe; faster design iteration
- `design-system/foundations/dark-mode.md` documents forced dark for product
- Marketing surfaces outside `(app)` may later opt into separate theming without changing the product shell

**Alternatives considered:**

- **System light/dark** — more inclusive; conflicts with premium terminal brand
- **User toggle** — flexibility at cost of dual QA and weaker brand

---

## ADR-007: Process-scored simulator

**Status:** Accepted  
**Date:** 2026-08-03  
**Context:** Beginners equate trading skill with P&L. Rewarding profit in a gamified simulator encourages recklessness and contradicts the product pillars of risk management and process over outcomes.

**Decision:** Simulator and practice scoring use a **process score** as the primary grade:

`processScore = weighted(riskAdherence, planCompleteness, ruleCompliance, reviewDepth)`

P&L is shown as contextual feedback only and must not be the sole unlock criterion for curriculum gates. XP and badges weight process metrics; there are no profit leaderboards.

Mistake taxonomy (no stop, oversized, moved stop away, FOMO entry, revenge re-entry, ignored daily limit, no invalidation) feeds remediation lesson links.

**Consequences:**

- Scoring logic lives in pure `shared/scoring/` (no React)
- UI copy always labels sessions as simulated
- Psychology interrupts (FOMO/revenge) can adjust coaching without changing P&L math

**Alternatives considered:**

- **P&L-first scoring** — intuitive but teaches wrong incentives
- **Pass/fail binary** — too coarse for skill diagnostics

---

## ADR-008: Complete design token system

**Status:** Accepted  
**Date:** 2026-08-03  
**Context:** Product UI needs a single, production-grade visual language (Crypto Futures Academy) so every future page reuses tokens and primitives instead of inventing styles. Early `globals.css` covered only a minimal shadcn subset.

**Decision:**

- Expand `app/globals.css` as the **sole token source of truth** (surfaces, text, feedback, glass, elevation, spacing, radius, motion, chart semantics, badges, z-index, layout)
- Document the system under `design-system/` (philosophy, principles, inventory, foundations, components, motion)
- Expose typed Motion helpers in `lib/motion.ts`
- Ship a reference gallery at `/design-system` (noindex) composed from `shared/components/design-system-gallery.tsx`
- Keep light `:root` tokens complete for Storybook/docs; product shell remains dark-only per ADR-006

**Consequences:**

- Features must consume semantic tokens / `components/ui` / shared composites — no forked themes
- New tokens require `:root` + `.dark` + foundation doc update
- Gallery is a development/reference surface, not a marketing page

**Alternatives considered:**

- **Tailwind config-only tokens** — weaker runtime theming and poorer documentation linkage
- **Separate CSS package** — premature for a single Next app
- **Standalone HTML design kit** — would diverge from React/shadcn stack

---

## ADR-009: Candlestick Engine as platform chart core

**Status:** Accepted  
**Date:** 2026-08-03  
**Context:** Lessons, quizzes, replay, and paper trading need one reusable chart surface. Prompt layouts suggested top-level `chart/` folders; the repo already standardizes feature modules. A second scenario engine (`trading-engine`) already covers checkpointed lesson sims.

**Decision:**

- Ship the production chart platform as `features/candlestick-engine/` (Canvas, replay, drawings, indicators, SMC, trade mode, lesson/quiz/simulation APIs)
- Keep `features/trading-engine/` for scripted scenario/checkpoint playback
- Compose both only in thin `app/` routes — no cross-feature imports
- Mock data: deterministic generators + `public/mock-data/btcusdt-5k.json`
- Document in [module-14-candlestick-engine.md](./module-14-candlestick-engine.md)

**Consequences:**

- Curriculum features consume `@/features/candlestick-engine` for general charts
- Scenario-heavy lessons may still use `trading-engine` checkpoints
- Shared contracts, if needed later, move to `shared/`

**Alternatives considered:**

- **Expand only `trading-engine`** — overloaded with scenario semantics
- **Top-level `chart/` package** — breaks feature-folder conventions
- **Third-party charting SDK** — fights education/replay/animation goals and visual originality

---

## Index

| ADR | Title | Status |
|-----|-------|--------|
| 001 | pnpm as package manager | Accepted |
| 002 | Next.js App Router | Accepted |
| 003 | Zustand + React Query split | Accepted |
| 004 | shadcn/ui component foundation | Accepted |
| 005 | Motion for animation | Accepted |
| 006 | Dark-mode-only product theme | Accepted |
| 007 | Process-scored simulator | Accepted |
| 008 | Complete design token system | Accepted |
| 009 | Candlestick Engine as platform chart core | Accepted |

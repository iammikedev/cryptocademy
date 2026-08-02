# Project Overview

## Mission

Build an **AI-native trading education and visualization platform** that teaches crypto and traditional trading concepts through interactive lessons, simulations, charts, and guided practice.

## Product pillars

1. **Learn** — structured lessons, quizzes, and glossaries grounded in real trading mechanics
2. **Visualize** — charts, timelines, and replay engines that make abstract concepts tangible
3. **Practice** — calculators, paper-trading simulations, and scenario replays without real capital risk
4. **Explore** — dashboards and data views that connect theory to market behavior

## Architecture summary

```
app/                    # Next.js App Router — routes, layouts, API handlers
components/             # Shared UI (shadcn/ui + custom primitives)
features/<name>/        # Feature modules (domain logic, local components, hooks)
hooks/                  # Cross-feature React hooks
lib/                    # Utilities, clients, shared config
shared/                 # Types, constants, cross-cutting helpers
types/                  # Global TypeScript types
```

### Conventions

- **Feature-first**: new product surfaces live under `features/<name>/`
- **Server vs client**: default to Server Components; `"use client"` only when required
- **State**: local UI state in components; feature state in Zustand; server/async via TanStack Query
- **Styling**: Tailwind CSS 4 + CSS variables; use `cn()`; prefer shadcn/ui
- **Animation**: Motion (`motion/react`); honor `prefers-reduced-motion`
- **Validation**: Zod schemas at boundaries (forms, API routes, external data)

### Cursor agent focus

Product · Architecture · UI · Frontend · Animation · Performance · Trading domain

**Manual (not agent):** testing · accessibility · code review · documentation generation

## Current status

Crypto Futures Academy product shell and Phases 0–5 scaffolds are implemented under `app/(app)/` and `features/`. See [architecture/crypto-futures-academy.md](../../architecture/crypto-futures-academy.md).

## Key references

- Stack: `.cursor/context/stack.md`
- Terminology: `.cursor/context/glossary.md`
- Hard rules: `.cursor/context/do-not.md`
- Agents: `.cursor/agents/README.md`
- Prompts: `.cursor/prompts/README.md`
- Pipeline: `architecture/ai-collaboration.md`

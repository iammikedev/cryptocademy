# AGENTS.md — AI Agent Entry Point

**Read this file first** before making any changes to the crypto platform.

## Mission

Build and maintain an AI-native trading **education and visualization** platform. Teach market structure, liquidity, and risk concepts through interactive UI — not live trading execution.

## Non-negotiables

1. **Strict TypeScript** — No `any`. See [coding-standards.md](./docs/coding-standards.md).
2. **RSC by default** — Client components only when interactivity requires it.
3. **Domain separation** — Trading docs in `docs/trading/` are concept references; do not embed indicator logic in prose.
4. **Design tokens** — Use CSS variables from `app/globals.css`; document token changes in `design-system/` when you change them.
5. **State boundaries** — Zustand for UI/client ephemeral state; React Query for server/async data. See [state-management.md](./docs/state-management.md).
6. **Manual quality tracks** — Testing, accessibility, code review, and documentation generation are **out of Cursor scope**. Do not produce those as agent deliverables.

## Development pipeline

```
Product Manager → Software Architect → UI Architect → Frontend Engineer → Animation Engineer → Performance Engineer
```

## Session workflow

```
1. Read AGENTS.md (this file)
2. Read .cursor/context/do-not.md
3. Select agent from the pipeline (or a specialist)
4. Read relevant architecture/ + docs/ + design-system/ sections
5. Read target folder README.md
6. Implement minimal diff matching conventions + .cursor/rules/
7. Run lint + typecheck
```

## Cursor AI workspace

| Path | Use for |
|------|---------|
| [`.cursor/rules/`](./.cursor/rules/) | Persistent standards |
| [`.cursor/skills/`](./.cursor/skills/) | Product/UI/trading/perf workflows |
| [`.cursor/agents/`](./.cursor/agents/) | Pipeline + specialist roles |
| [`.cursor/prompts/`](./.cursor/prompts/) | Build prompts with acceptance criteria |
| [`.cursor/templates/`](./.cursor/templates/) | File scaffolds |
| [`.cursor/context/`](./.cursor/context/) | Overview, stack, glossary, bans |

Full map: [`.cursor/README.md`](./.cursor/README.md) · Collaboration: [`architecture/ai-collaboration.md`](./architecture/ai-collaboration.md)

## Where to look

| Task | Read first |
|------|------------|
| New route or page | [architecture/rendering.md](./architecture/rendering.md), [app/README.md](./app/README.md) |
| Architecture / folders | [`.cursor/agents/software-architect.md`](./.cursor/agents/software-architect.md), [architecture/folder-conventions.md](./architecture/folder-conventions.md) |
| New feature module | [`.cursor/skills/create-feature`](./.cursor/skills/create-feature/SKILL.md), [features/README.md](./features/README.md) |
| UI component | [design-system/README.md](./design-system/README.md), [`.cursor/skills/design-ui-section`](./.cursor/skills/design-ui-section/SKILL.md) |
| Chart / trading UI | [docs/trading/](./docs/trading/), [`.cursor/skills/trading-visualization`](./.cursor/skills/trading-visualization/SKILL.md) |
| State / data fetching | [docs/state-management.md](./docs/state-management.md), [`.cursor/skills/state-store`](./.cursor/skills/state-store/SKILL.md) |
| Animation | [docs/animation-system.md](./docs/animation-system.md), [`.cursor/skills/build-animation`](./.cursor/skills/build-animation/SKILL.md) |
| Performance | [docs/performance.md](./docs/performance.md), [`.cursor/agents/performance-engineer.md`](./.cursor/agents/performance-engineer.md) |

## Completion checks

Before marking work complete:

- [ ] `pnpm lint` passes
- [ ] `pnpm typecheck` passes
- [ ] No new `any` types
- [ ] Client components have `"use client"` only when necessary
- [ ] Trading terminology matches `docs/trading/` definitions
- [ ] Did **not** generate test suites, a11y audits, review reports, or docs as agent output

## Handoffs between agents

1. Leave a concise summary (what, why, what's next in the pipeline).
2. Non-obvious architectural decisions → ADR in [decision-records.md](./architecture/decision-records.md).
3. Prefer small, reviewable diffs.

## Collaboration with humans

- Ask before adding dependencies — check ADRs and existing stack.
- Do not commit secrets (`.env`, API keys).
- Humans own testing, accessibility, code review, and documentation.

## Stack reference

- **Next.js 15** App Router, Turbopack dev
- **pnpm** package manager
- **shadcn/ui** + Radix + Tailwind v4
- **Zustand** + **TanStack React Query**
- **Motion** for animation

## Anti-patterns

- Putting fetch logic in Zustand stores
- Marking entire pages `"use client"` for one interactive widget
- Hardcoding chart colors instead of `--chart-*` tokens
- Implementing trading indicators in markdown domain docs
- Creating files outside documented folder conventions without updating architecture docs
- Spawning testing / a11y / review / documentation agent work

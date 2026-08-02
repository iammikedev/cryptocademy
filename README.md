# Crypto — AI-Native Trading Education Platform

An AI-native Next.js platform for teaching market structure, liquidity concepts, and trading visualization. Optimized for solo Cursor-driven product development.

## Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, CSS variables in `app/globals.css` |
| Components | shadcn/ui (Radix primitives) |
| Client state | Zustand |
| Server/async state | TanStack React Query |
| Animation | Motion |
| Forms | React Hook Form + Zod |
| Package manager | pnpm |

## Quick start

```bash
pnpm install
cp .env.example .env.local
pnpm dev                     # http://localhost:3000
```

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Documentation map

| Area | Path | Purpose |
|------|------|---------|
| **AI agents** | [AGENTS.md](./AGENTS.md) | Primary entry — read first |
| Architecture | [architecture/](./architecture/) | System design, data flow, ADRs, AI pipeline |
| Design system | [design-system/](./design-system/) | Tokens, components, patterns |
| Engineering | [docs/](./docs/) | Coding standards, state, performance, animation |
| Trading domain | [docs/trading/](./docs/trading/) | Concept references (no implementation) |

## Project structure

```
app/           # Next.js App Router — routes, layouts, RSC pages
components/    # Shared UI (shadcn), layout shells
features/      # Domain modules
shared/        # Cross-cutting code
lib/ hooks/ types/ utils/
public/        # Static assets
.cursor/       # AI workspace (rules, skills, agents, prompts)
```

## AI development pipeline

```
Product Manager → Software Architect → UI Architect → Frontend Engineer → Animation Engineer → Performance Engineer
```

Testing, accessibility, code review, and documentation generation are handled **manually** — not by Cursor agents.

### Example invoke

```
Act as frontend-engineer (.cursor/agents/frontend-engineer.md).
Use skill .cursor/skills/create-feature/SKILL.md.
Follow .cursor/prompts/build-dashboard.md.
Respect AGENTS.md and .cursor/context/do-not.md.
```

## License

Private — all rights reserved.

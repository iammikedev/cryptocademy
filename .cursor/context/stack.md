# Tech Stack

## Runtime & framework

| Layer | Choice | Notes |
|-------|--------|-------|
| Runtime | Node.js ≥ 20 | Enforced via `engines` |
| Package manager | pnpm ≥ 9 | Use `pnpm`, not npm/yarn |
| Framework | Next.js 15 (App Router) | Turbopack in dev (`pnpm dev`) |
| UI library | React 19 | Server Components by default |
| Language | TypeScript 5.8 | `strict: true`, no `any` |

## Styling & components

| Layer | Choice | Notes |
|-------|--------|-------|
| CSS | Tailwind CSS 4 | Config via PostCSS; tokens in `app/globals.css` |
| Component kit | shadcn/ui (new-york) | Radix primitives; add via CLI when needed |
| Icons | lucide-react | Consistent stroke icons |
| Theming | next-themes + CSS variables | Dark/light via `class` strategy |
| Class merging | `cn()` in `@/lib/utils` | clsx + tailwind-merge |

## Data & state

| Layer | Choice | Notes |
|-------|--------|-------|
| Server/async state | TanStack Query v5 | Queries, mutations, devtools |
| Client global state | Zustand v5 | Feature-scoped stores preferred |
| Forms | react-hook-form + Zod | `@hookform/resolvers` for validation |
| Validation | Zod v3 | Shared schemas in feature or `shared/` |

## Animation & motion

| Layer | Choice | Notes |
|-------|--------|-------|
| Animation | Motion v12 (`motion/react`) | Layout, gesture, scroll animations |
| Reduced motion | `prefers-reduced-motion` | Required for Motion surfaces |

## Tooling

| Layer | Choice | Notes |
|-------|--------|-------|
| Lint | ESLint 9 + eslint-config-next | `--max-warnings=0` in lint-staged |
| Format | Prettier 3 + tailwind plugin | Run via `pnpm format` |
| Git hooks | Husky + lint-staged | Pre-commit lint/format |

Testing, Storybook, and related tooling may exist in the repo for human use — they are **out of Cursor agent scope**.

## Path aliases

```
@/*           → project root
@/components/* → ./components/*
@/features/*   → ./features/*
@/shared/*     → ./shared/*
@/lib/*        → ./lib/*
@/hooks/*      → ./hooks/*
@/types/*      → ./types/*
@/utils/*      → ./utils/*
```

## Version philosophy

1. **Pin major frameworks** — stay on current Next/React majors; upgrade deliberately
2. **Prefer stable APIs** — avoid experimental Next flags unless approved
3. **Minimal dependencies** — justify every new package; check bundle impact
4. **Strict TypeScript** — no escape hatches; fix types at the source

## Scripts (agent-relevant)

```bash
pnpm dev          # Next dev (Turbopack)
pnpm build        # Production build
pnpm typecheck    # tsc --noEmit
pnpm lint         # ESLint
```

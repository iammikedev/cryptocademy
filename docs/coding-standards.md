# Coding Standards

Conventions for TypeScript, React, and Next.js in this codebase.

## TypeScript

### Strict mode (required)

`tsconfig.json` enables:

- `strict: true`
- `noUncheckedIndexedAccess: true`
- `noImplicitOverride: true`
- `allowJs: false`

### No `any`

- Never use `any`. Use `unknown` + narrowing, generics, or proper types.
- Avoid `as` assertions unless narrowing from validated input (Zod).
- Prefer `satisfies` for const objects preserving literal types.

### Types location

- Feature-specific: `features/<name>/types/`
- Shared across features: `shared/types/` or `types/`
- Infer from Zod schemas where possible: `z.infer<typeof schema>`

## React components

### RSC default

- Files are Server Components unless `"use client"` is the first statement.
- Keep server components async when fetching data.
- Pass serializable props to client children.

### Client components

Add `"use client"` only when needed:

- Hooks, events, browser APIs, Motion, chart interactivity

Smallest subtree rule — don't mark parent layouts client for one child.

### Composition over configuration

- Prefer children and slots over boolean prop explosion
- Extract when component exceeds ~150 lines or multiple responsibilities

### Memoization guidelines

| Hook | When |
|------|------|
| `memo()` | Client component re-renders on stable props but expensive render |
| `useMemo` | Expensive derived data from props/state |
| `useCallback` | Stable callback passed to memoized child |

Do not memoize by default. Profile first for chart paths.

## Import ordering

1. React / Next.js
2. External packages
3. `@/lib`, `@/hooks`, `@/types`, `@/utils`
4. `@/shared/*`, `@/components/*`
5. `@/features/*`
6. Relative imports (`./`, `../`)
7. Types-only imports (`import type`)
8. Styles (if any)

Separate groups with blank lines. ESLint + Prettier enforce formatting.

## Hooks

- One hook per file in `hooks/` or feature `hooks/`
- Prefix with `use`
- Document side effects and cleanup
- Custom hooks return stable shapes (objects ok; memoize if consumers depend on referential equality)

## Error boundaries

| Level | Mechanism |
|-------|-----------|
| Route | `error.tsx` in App Router segment |
| Widget | Client `ErrorBoundary` wrapping chart islands |
| Query | React Query `isError` + retry UI |

Log errors server-side in production (future integration).

## Suspense and streaming

- Route-level: `loading.tsx`
- Component-level: `<Suspense fallback={...}>`
- One boundary per independently loading region
- Fallbacks match final layout dimensions (avoid CLS)

## Parallel and dynamic routes

- Dynamic: `[slug]` for lessons; validate params
- Parallel: `@sidebar`, `@modal` slots with `default.tsx`
- Prefer URL state for shareable chart views

See [architecture/rendering.md](../architecture/rendering.md).

## File naming

- Components: `PascalCase.tsx`
- Utilities/hooks: `camelCase.ts`
- Tests: `*.test.ts(x)` colocated or in `tests/`

## Styling

- Tailwind utility classes; use `cn()` from `@/lib/utils` for merges
- Design tokens via CSS variables — no arbitrary hex in components
- Chart colors: `--chart-*` only

## Lint and format

```bash
pnpm lint
pnpm typecheck
pnpm format:check
```

Pre-commit: husky + lint-staged runs ESLint and Prettier.

## Comments

- Explain **why**, not **what**
- No commented-out code in merged PRs
- TODO format: `// TODO(username): description`

## Related

- [state-management.md](./state-management.md)
- [AGENTS.md](../AGENTS.md)

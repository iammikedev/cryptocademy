# Do Not — Hard Rules for Agents

These rules apply to **all agents** working on this repository.

## Product & scope

- **Do not build product UI in `app/page.tsx`** without an explicit feature request — it is a foundation placeholder
- **Do not create pages, routes, or features** unless scoped by a prompt, ticket, or direct user request
- **Do not invent product requirements** — ask or defer to `product-manager` when scope is unclear
- **Do not ship half-finished features** — complete the scoped slice or document what remains for the next pipeline agent
- **Do not hand off incomplete specs** — Product Manager must produce full acceptance criteria

## TypeScript & code quality

- **Do not use `any`** — use `unknown`, generics, or proper types; narrow with type guards
- **Do not use `@ts-ignore` or `@ts-expect-error`** without a comment explaining why and a plan to remove
- **Do not disable ESLint rules** file-wide unless approved; fix the underlying issue
- **Do not commit secrets** — no API keys, tokens, or `.env.local` contents
- **Do not leave `console.log` in production code** — use structured logging or remove

## Performance

- **Do not import heavy libraries** into Server Components or root layouts without code-splitting
- **Do not fetch in Client Components** what can be fetched on the server
- **Do not re-render large lists** without virtualization when count exceeds ~100 items
- **Do not block the main thread** with synchronous heavy computation — use workers or chunking
- **Do not animate without `prefers-reduced-motion` fallbacks** when using Motion

## Architecture

- **Do not put business logic in `app/` route files** — delegate to `features/<name>/`
- **Do not create circular dependencies** between feature modules
- **Do not duplicate shadcn components** — extend via composition or variants
- **Do not add global Zustand state** for data that belongs in TanStack Query
- **Do not bypass Zod validation** at API or form boundaries

## Dependencies & tooling

- **Do not add npm packages** without checking bundle size and existing alternatives
- **Do not switch package managers** — use pnpm only
- **Do not modify git config, skip hooks, or force-push** unless explicitly requested
- **Do not commit** unless the user explicitly asks

## Out of Cursor scope

- **Do not generate test suites, a11y audits, code reviews, or documentation** as agent deliverables — those are handled manually
- **Do not invoke removed agents/skills** for testing, accessibility, code review, or documentation

## Trading domain

- **Do not present simulated data as live market data** — label simulations clearly
- **Do not give financial advice** — educational content only; include disclaimers where appropriate
- **Do not invent market mechanics** — validate with `trading-domain-expert` for accuracy

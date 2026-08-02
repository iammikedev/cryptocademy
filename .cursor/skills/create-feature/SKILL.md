---
name: create-feature
description: Scaffolds a full feature module under features/ with components, hooks, and types. Use when adding a new product feature, module, or vertical slice; when the user says "new feature", "scaffold", or "feature module".
---

# Create Feature

## Purpose

Add a self-contained feature module following the project's feature-sliced architecture. Each feature owns its UI, state, hooks, and types while sharing primitives from `shared/` and `components/`.

## When to use

- New user-facing capability (lessons, watchlist, progress tracker, quiz)
- Vertical slice spanning UI + state + API integration
- User mentions: "feature", "module", "scaffold", "vertical slice"

## Thinking process

1. Read `architecture/` and `.cursor/rules/` for module boundaries.
2. Name the feature in kebab-case directory, PascalCase exports.
3. Decide: client-only vs server data (React Query vs server components).
4. Identify shared types in `types/` vs feature-local types.
5. Plan public API: barrel export from `features/[name]/index.ts`.

## Implementation steps

1. Create directory structure:

```
features/[feature-name]/
├── index.ts              # Public exports
├── components/           # Feature-specific UI
├── hooks/                # useFeature*, data hooks
├── store/                # Zustand slice (if client state)
├── types/                # Feature types
├── utils/                # Feature helpers
└── README.md             # Purpose of the feature
```

2. Define types in `types/index.ts` aligned with domain docs in `docs/trading/` when relevant.
3. Add Zustand store only if UI-local ephemeral state is needed; server state via React Query.
4. Create primary container component and wire to app route under `app/`.
5. Add React Query hooks in `hooks/use-[feature].ts` with query keys when needed.
6. Form flows: RHF + Zod schema co-located with form component.
7. Export only public surface from `index.ts`; keep internals private.
8. Update route/navigation if needed.

## Best practices

- Features must not import from sibling features directly; use `shared/`.
- Server actions/API calls live in `features/[name]/api/` or `app/api/` per architecture.
- Keep feature folders flat; nest only when subdomains are distinct.
- Use `@/features/[name]` path alias consistently.
- Do not scaffold test suites as part of this skill (manual concern).

## Output format

```
## Feature: [feature-name]

**Structure**
[tree of created files]

**Public API**
- Exports from index.ts: [list]

**Routes**
- `app/...` path: [path]

**State**
- React Query keys: [keys]
- Zustand: [yes/no, store name]

**Next pipeline agent**
- animation-engineer | performance-engineer | done
```

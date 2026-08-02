---
name: state-store
description: Creates Zustand stores following project patterns for client UI state. Use when adding global or feature-local state, UI preferences, or simulator session state; triggers include "zustand", "store", "state management", "global state".
---

# State Store

## Purpose

Implement predictable client-side state with Zustand — UI preferences, simulator sessions, modal visibility, chart overlay toggles — while keeping server state in React Query per `architecture/state.md`.

## When to use

- Cross-component UI state within a feature
- Global preferences (theme-adjacent UI, chart settings)
- Simulator or wizard multi-step state
- User mentions: "zustand", "store", "state", "persist", "global state"

## When NOT to use

- Server/async data → React Query
- Form draft state → RHF
- URL-shareable state → search params
- One-component `useState` suffices

## Thinking process

1. Read `architecture/state.md` for store placement and naming.
2. Scope store: feature-local (`features/[name]/store/`) vs global (`lib/stores/`).
3. Define minimal state shape; actions as methods on store.
4. Persistence: `persist` middleware only for user preferences, not sensitive data.
5. Selectors to prevent unnecessary re-renders.

## Implementation steps

1. Create store file `features/[name]/store/[name]-store.ts` or `lib/stores/[name]-store.ts`.

2. Pattern:

```ts
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface ChartUIState {
  showFvg: boolean;
  showOb: boolean;
  toggleFvg: () => void;
  toggleOb: () => void;
}

export const useChartUIStore = create<ChartUIState>()(
  devtools(
    persist(
      (set) => ({
        showFvg: true,
        showOb: true,
        toggleFvg: () => set((s) => ({ showFvg: !s.showFvg })),
        toggleOb: () => set((s) => ({ showOb: !s.showOb })),
      }),
      { name: "chart-ui" },
    ),
    { name: "ChartUIStore" },
  ),
);
```

3. Export typed hook; optionally export selector hooks:

```ts
export const useShowFvg = () => useChartUIStore((s) => s.showFvg);
```

4. For complex slices, use `combine` or separate slices merged — keep single store per domain.
5. Wire in components via selector hooks — never destructure entire store.
6. Keep actions pure and typed; avoid side effects in the store.
7. Document store purpose in feature README if non-obvious.

## Best practices

- One store per domain; avoid mega-store.
- Actions mutate via `set`; keep logic in actions, not components.
- Do not store server data copies that React Query already caches.
- `persist` partialized state only — exclude ephemeral flags.
- Use `devtools` in development; tree-shakes in prod if configured.
- Name stores `use[Domain]Store`; file `[domain]-store.ts`.
- Reset action for simulators: `reset: () => set(initialState)`.

## Output format

```markdown
# Store: [Name]

## Scope
- Feature-local | Global

## State shape
```ts
interface ...
```

## Actions
- `actionName`: [description]

## Persistence
- Key: [name] | None

## Selectors
- `useX`: [purpose]

## Files
- [path]

## Tests
- [path]

## Consumers
- [components using store]
```

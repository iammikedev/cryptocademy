# Zustand Store Template

## File: `features/{{FEATURE}}/store/{{FEATURE}}-store.ts`

```ts
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export type {{STORE_NAME}}State = {
  // state fields
  count: number;
};

export type {{STORE_NAME}}Actions = {
  increment: () => void;
  reset: () => void;
};

export type {{STORE_NAME}}Store = {{STORE_NAME}}State & {{STORE_NAME}}Actions;

const initialState: {{STORE_NAME}}State = {
  count: 0,
};

export const use{{STORE_NAME}}Store = create<{{STORE_NAME}}Store>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        increment: () => set((state) => ({ count: state.count + 1 })),
        reset: () => set(initialState),
      }),
      { name: "{{FEATURE}}-store" },
    ),
    { name: "{{FEATURE}}Store" },
  ),
);
```

## Selector usage (recommended)

```tsx
const count = use{{STORE_NAME}}Store((s) => s.count);
const increment = use{{STORE_NAME}}Store((s) => s.increment);
```

## Checklist

- [ ] State and actions typed separately
- [ ] Persist only non-sensitive UI preferences
- [ ] Pure transitions — no fetch inside store (use Query)
- [ ] Reset action for simulations/lessons
- [ ] Feature-scoped — avoid global mega-store

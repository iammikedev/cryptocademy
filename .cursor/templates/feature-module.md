# Feature Module: {{FEATURE_NAME}}

Scaffold for `features/{{FEATURE_SLUG}}/`.

## Directory structure

```
features/{{FEATURE_SLUG}}/
├── index.ts                 # Public exports
├── README.md                # Feature overview
├── types.ts                 # Feature-specific types
├── schema.ts                # Zod schemas
├── components/
│   └── {{FEATURE_PASCAL}}Root.tsx
├── hooks/
│   └── use{{FEATURE_PASCAL}}.ts
├── store/
│   └── {{FEATURE_SLUG}}-store.ts   # optional Zustand
├── lib/
│   └── {{FEATURE_SLUG}}-utils.ts   # pure functions
└── __tests__/
    └── {{FEATURE_SLUG}}-utils.test.ts
```

## Route wrapper (thin)

Create `app/(app)/{{ROUTE_SEGMENT}}/page.tsx`:

```tsx
import { {{FEATURE_PASCAL}}Root } from "@/features/{{FEATURE_SLUG}}";

export default function Page() {
  return <{{FEATURE_PASCAL}}Root />;
}
```

## index.ts

```ts
export { {{FEATURE_PASCAL}}Root } from "./components/{{FEATURE_PASCAL}}Root";
export type { {{FEATURE_PASCAL}}Props } from "./types";
```

## Checklist

- [ ] Feature name matches folder slug (kebab-case)
- [ ] No business logic in `app/` route file
- [ ] Zod schemas for external data
- [ ] README describes purpose and dependencies
- [ ] Exported API minimal and typed

## Agents

- Scope: `product-manager`
- Architecture: `software-architect`
- Layout: `ui-architect`
- Build: `frontend-engineer`
- Motion: `animation-engineer` (if needed)
- Perf: `performance-engineer`

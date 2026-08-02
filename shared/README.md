# Shared

Cross-feature code reused by multiple domain modules but not app-global enough for root `lib/` or generic enough for `components/ui/`.

## Purpose

Break circular dependencies between features by extracting shared logic here.

## Subdirectories

| Folder | Purpose |
|--------|---------|
| [ui/](./ui/) | Shared composite UI (non-shadcn) |
| [lib/](./lib/) | Shared non-UI utilities |
| [hooks/](./hooks/) | Shared React hooks |
| [types/](./types/) | Shared TypeScript types |
| [utils/](./utils/) | Shared pure functions |

## When to use shared vs other folders

| Code | Location |
|------|----------|
| Generic button | `components/ui/` |
| Chart + lesson split panel | `shared/ui/` |
| App query client | `lib/` |
| Candle type used by chart + lessons | `shared/types/` |

## Rules

- No feature-specific business logic
- No imports from `features/<specific-feature>/`

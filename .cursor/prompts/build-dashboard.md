# Build Dashboard

## Goal

Create a trading education dashboard layout with summary cards, a main content region, and optional sidebar — surfacing progress, watchlist placeholders, or lesson shortcuts.

## Constraints

- Feature module: `features/dashboard/` (or scoped name from PM)
- Thin route at `app/(app)/dashboard/page.tsx` importing feature entry
- Use CSS grid/flex; shadcn `Card`, `Separator`, `Tabs` as needed
- Data: mock fixtures or TanStack Query with typed placeholders — no live trading APIs unless scoped
- Virtualize any list expected to exceed 100 rows
- Server-fetch static shell where possible; client islands for interactive widgets
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Layout regions defined: header, main, optional aside
- [ ] Responsive: sidebar collapses or stacks on mobile
- [ ] Summary cards show skeleton loading state
- [ ] Keyboard navigable between major regions (landmarks or skip link)
- [ ] Zustand or Query used appropriately (no duplicate state)
- [ ] Typecheck and lint pass
- [ ] Unit tests for any data transformation helpers

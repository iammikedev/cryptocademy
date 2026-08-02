---
name: build-dashboard
description: Builds dashboard layouts, grids, and widgets for the trading education platform. Use when creating admin panels, learner dashboards, analytics views, or widget grids; triggers include "dashboard", "widget", "grid layout", "metrics panel".
---

# Build Dashboard

## Purpose

Create responsive dashboard experiences with consistent layout shells, draggable or fixed widget grids, and data-dense trading education metrics — readable at a glance, accessible, and performant.

## When to use

- Learner progress dashboard, market overview, lesson analytics
- Admin or instructor views
- User mentions: "dashboard", "widget", "grid", "metrics", "overview panel"

## Thinking process

1. Read `architecture/dashboard.md` and `design-system/layouts/` for shell patterns.
2. Classify widgets: stat card, chart, list, table, activity feed.
3. Choose layout: CSS grid (default), optional resizable panels later.
4. Data: server components for initial load; React Query for live/refetch widgets.
5. Empty, loading, and error states for every widget.

## Implementation steps

1. Create dashboard shell in `components/layouts/dashboard-shell.tsx` or extend existing.
2. Define grid in `components/layouts/dashboard-grid.tsx` using Tailwind grid (`grid-cols-1 md:grid-cols-2 xl:grid-cols-4`).
3. Create widget base in `components/dashboard/widget.tsx` with Card wrapper, title, actions slot, skeleton.
4. Implement widgets under `features/[feature]/components/widgets/` or `components/dashboard/widgets/`.
5. Page route: `app/(dashboard)/[name]/page.tsx` — compose shell + widgets.
6. Wire React Query with staggered loading; use `Suspense` boundaries per widget where RSC.
7. Add widget Storybook stories with mock data fixtures in `__fixtures__/`.
8. Ensure keyboard navigation between widgets; logical tab order.
9. Test responsive collapse: stack on mobile, 2-col tablet, full grid desktop.

## Best practices

- Widgets are presentational; data fetching in parent or dedicated hook.
- Use consistent widget heights or `min-h-*` to avoid layout shift.
- Debounce live metric updates; avoid re-rendering entire dashboard.
- Use `tabular-nums` for numeric metrics; format currency/percent consistently.
- Reference `docs/trading/` for metric labels and definitions — do not invent domain terms.
- Prefer skeleton loaders over spinners for dashboard widgets.

## Output format

```
## Dashboard: [Name]

**Layout**
- Shell: [file]
- Grid breakpoints: [cols per breakpoint]

**Widgets**
| Widget | File | Data source |
|--------|------|-------------|
| ...    | ...  | ...         |

**States**
- Loading: [approach]
- Empty: [copy/CTA]
- Error: [retry pattern]

**Files**
- [list]
```

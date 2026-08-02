# Build Cards

## Goal

Implement a set of reusable card components for dashboards and lessons — stat card, lesson card, tool card — with consistent spacing, hover/focus states, and optional actions.

## Constraints

- Location: `components/cards/` for shared cards or feature-local if specialized
- Extend shadcn `Card` via composition; use CVA for variants if needed
- Entire card clickable only when single action — otherwise separate buttons
- Hover states must not be the only affordance (visible title + action)
- Support loading skeleton variant
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Variants: `stat`, `lesson`, `tool` (or scoped subset) with typed props
- [ ] Focus visible when card or internal link focused
- [ ] Skeleton story/state for async loading
- [ ] Dark/light theme contrast passes AA for text
- [ ] Storybook stories for each variant
- [ ] No duplicate card markup across features — import shared cards
- [ ] Unit test for variant class logic if CVA used

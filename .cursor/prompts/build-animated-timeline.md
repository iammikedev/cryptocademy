# Build Animated Timeline

## Goal

Build an interactive, animated timeline component for educational narratives (market events, lesson history, trade lifecycle steps) with scrubbing or step-through controls.

## Constraints

- Feature-local component under `features/<name>/components/timeline/`
- Motion v12 (`motion/react`) for transitions; reduced-motion instant state
- Timeline data: array of `{ id, label, timestamp, description?, status? }` with Zod schema
- Keyboard: arrow keys or Tab between steps; `aria-current="step"` on active item
- Do not autoplay on load if motion is reduced or user hasn't interacted
- Performance: avoid animating >20 DOM nodes simultaneously without stagger budget
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Steps render in chronological order with accessible labels
- [ ] Active step visually distinct without color-only cue
- [ ] Reduced motion: instant step changes, no stagger
- [ ] Click/keyboard selection updates active step and optional detail panel
- [ ] Props typed; mock data fixture provided
- [ ] Storybook story with interaction test for step change
- [ ] Motion spec documented (duration, easing)

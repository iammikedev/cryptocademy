# Build Interactive Lesson

## Goal

Create a multi-step interactive lesson flow — intro, content steps, checkpoints, and completion state — for teaching a single trading concept.

## Constraints

- Feature module: `features/lessons/<lesson-slug>/`
- Lesson schema: steps with `type: 'content' | 'checkpoint' | 'quiz-ref'`, progress persisted in Zustand or localStorage
- Server Component for static step content where possible; client boundary for navigation
- Progress indicator with `aria-valuenow` / step semantics
- Domain content reviewed by `trading-domain-expert`; copy by `ux-writer`
- No financial advice; include educational disclaimer on first step
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] User can advance/back through steps with keyboard and buttons
- [ ] Progress persists across refresh (if persistence scoped)
- [ ] Checkpoint steps validate input before continue
- [ ] Completion state with clear next action
- [ ] Lesson metadata typed (title, estimatedMinutes, concept tags)
- [ ] Unit tests for progress reducer/store logic
- [ ] Route: `app/(learn)/lessons/[slug]/page.tsx` thin wrapper only

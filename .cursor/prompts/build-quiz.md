# Build Quiz

## Goal

Implement a quiz component for lesson checkpoints — multiple choice, true/false, or numeric answer with immediate feedback and score summary.

## Constraints

- Colocate under lesson feature or `features/quiz/`
- Zod-validated question schema; discriminated union per question type
- Feedback: explain correct answer using glossary terms where helpful
- No shaming copy on wrong answers — neutral, educational tone
- Accessible: radio groups with `fieldset`/`legend`; announce results via live region
- Randomize option order optionally but keep stable keys for scoring
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Submit validates all required answers
- [ ] Shows per-question feedback after submit (or per-step if configured)
- [ ] Score summary with retry option
- [ ] Full keyboard operation without mouse
- [ ] Screen reader announces score change
- [ ] Tests cover scoring logic and edge cases (empty quiz, all wrong)
- [ ] Questions load from typed fixture or CMS-shaped JSON

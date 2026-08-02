# Patterns

Composite UI patterns built from tokens + primitives.

| Pattern | Building blocks | Spec |
|---------|-----------------|------|
| App shell | Sidebar + glass nav + main | grid, sidebar, navigation |
| Lesson learn view | Chart shell + notes + progress | charts, cards, states |
| Lesson catalog | LessonCard grid | cards, badges |
| Quiz flow | QuizCard + feedback | cards, buttons, motion |
| Trade journal | Table + TradeCard | tables, cards, forms |
| Simulator HUD | Risk box + markers | charts, badges |
| Empty / error | Illustration + CTA | states |

When a pattern is used by 2+ features, extract to `shared/components/`.

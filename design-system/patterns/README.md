# UI Patterns

Composite patterns combining foundations and components.

## Catalog

Patterns will be documented here as they are implemented:

| Pattern | Description | Status |
|---------|-------------|--------|
| Learn shell | Sidebar + main + optional chart panel | Planned |
| Chart lesson | Split view: interactive chart + prose | Planned |
| Concept callout | Highlighted card in lesson flow | Planned |
| Timeline scrubber | Step through structure events on chart | Planned |
| Glossary drawer | Term definition without leaving lesson | Planned |
| Empty catalog | No lessons matching filter | Planned |

## Pattern template

When adding a pattern, include:

1. **Purpose** — user goal
2. **Anatomy** — ASCII or component list
3. **Responsive behavior**
4. **Accessibility notes**
5. **Related components** — links to `components/*.md`
6. **Example route** — app path when implemented

## Principles

- Compose from `components/ui/` primitives — no one-off styling
- Patterns live in `components/shared/` or `features/*/components/`
- Document trading semantics via links to `docs/trading/`, not inline definitions

## Contributing a pattern

1. Implement in codebase
2. Add Storybook story in `stories/`
3. Document here using the template above

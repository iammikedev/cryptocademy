# Shared Components

Composite widgets reused by multiple features but carrying mild domain context.

## Purpose

Bridge between generic `ui/` and feature-specific components.

## Examples

- `ConceptCallout` — links to glossary terms
- `LessonBreadcrumb`
- `ChartSkeleton`

## Does not belong

- Feature-only UI → `features/<name>/components/`
- Primitives → `components/ui/`

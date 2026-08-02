# Types

Global TypeScript type definitions.

## Purpose

Types used across app, features, and components when not owned by a single feature.

## Examples

- Environment variable types
- Generic utility types
- API envelope types

## Does not belong

- Feature-specific types → `features/<name>/types/`
- Shared multi-feature types → `shared/types/`

## Conventions

Prefer `import type` for type-only imports.

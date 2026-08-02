# Hooks

App-level React hooks used across the application.

## Purpose

Hooks that are not feature-specific and not limited to one component tree.

## Examples

- `useTheme` (may come from next-themes)
- `useMounted` for hydration-safe client checks

## Does not belong

- Feature hooks → `features/<name>/hooks/`
- Shared cross-feature hooks → `shared/hooks/`

## Conventions

See [docs/coding-standards.md](../docs/coding-standards.md).

# Lib

App-level infrastructure and configuration utilities.

## Purpose

Code that supports the entire application — not tied to a single feature.

## Current / planned

| Module | Purpose |
|--------|---------|
| `utils.ts` | `cn()` — Tailwind class merge |
| `query-client.ts` | TanStack Query client factory (future) |
| `constants.ts` | App-wide constants (future) |

## Does not belong

- Feature business logic → `features/`
- Generic pure math → `utils/`
- shadcn components → `components/ui/`

## Related

- [docs/state-management.md](../docs/state-management.md)

# Utils

Pure utility functions with no React or Next.js dependencies.

## Purpose

App-wide helpers: formatting, validation, math, date handling.

## Rules

- Pure functions preferred
- No imports from `features/` or `components/`
- Colocate tests as `*.test.ts`

## Current

| File | Purpose |
|------|---------|
| — | (see `lib/utils.ts` for `cn()` — shadcn convention) |

Note: `cn()` lives in `lib/utils.ts` per shadcn setup. Add new pure utils here.

## Does not belong

- React hooks → `hooks/`
- Feature-specific logic → `features/<name>/utils/`

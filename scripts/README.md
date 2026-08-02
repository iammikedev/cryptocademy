# Scripts

Build, codegen, and maintenance scripts.

## Purpose

Node/shell scripts for tasks not covered by `package.json` scripts.

## Examples (planned)

| Script | Purpose |
|--------|---------|
| `generate-types.ts` | API type codegen |
| `seed-lessons.ts` | Demo content seeding |
| `check-tokens.ts` | Validate CSS token usage |

## Conventions

- TypeScript preferred (`tsx` runner)
- Document usage in script header comment
- Add npm script alias in `package.json` when stable

## Does not belong

- One-off dev commands — use `package.json` scripts instead

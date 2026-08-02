---
name: refactor
description: Performs safe, incremental refactoring while preserving behavior and test coverage. Use when restructuring code, extracting modules, or reducing duplication; triggers include "refactor", "extract", "clean up", "reorganize".
---

# Refactor

## Purpose

Improve code structure, readability, and maintainability without changing external behavior. Refactors are small, verifiable steps with tests green at each stage.

## When to use

- Component or hook grown too large
- Duplication across features that belongs in `shared/`
- Renaming for clarity, moving files to match architecture
- User mentions: "refactor", "extract", "DRY", "reorganize", "simplify"

## Thinking process

1. Read `architecture/` for target structure before moving files.
2. Establish safety net: existing tests must pass; add characterization tests if missing.
3. One concern per refactor commit (conceptually — user controls git).
4. Prefer extract-and-replace over big-bang rewrites.
5. Update imports and barrel exports atomically.

## Implementation steps

1. **Baseline**
   - Run `pnpm typecheck`, `pnpm test`, `pnpm lint`
   - Note current behavior for manual spot-check if untested

2. **Plan**
   - List files affected and target structure
   - Identify public API that must not break

3. **Execute incrementally**
   - Extract pure functions first (easiest to test)
   - Extract hooks second
   - Extract components last (most coupling)
   - Move to new path; update `@/` imports via IDE/search

4. **Common extractions**
   - UI duplication → `components/` or `design-system/`
   - Cross-feature logic → `shared/lib/`
   - Feature-internal → subfolder under `features/[name]/`

5. **Rename**
   - Rename symbol + file together
   - Run typecheck to catch broken imports

6. **Cleanup**
   - Remove dead code only when proven unused (grep + tests)
   - Update Storybook imports and test paths

7. **Verify**
   - Full test + typecheck + lint pass
   - Manual smoke test of affected flows

## Best practices

- No behavior change mixed with refactor — separate concerns.
- Do not refactor and add features in one pass.
- Keep diffs reviewable (< 400 lines when possible).
- Preserve git history where meaningful (pure moves).
- Document new module boundaries in comment or architecture doc only if non-obvious.
- After moving to `shared/`, ensure no feature-specific imports leak in.

## Output format

```markdown
# Refactor: [Name]

## Goal
[What improves and why]

## Steps completed
1. [step]
2. [step]

## File moves
| From | To |
|------|-----|
| ...  | ... |

## API changes
- None (behavior preserved) OR [list breaking changes with migration]

## Verification
- [ ] typecheck
- [ ] lint
- [ ] unit tests
- [ ] e2e (if applicable)

## Files touched
- [list]
```

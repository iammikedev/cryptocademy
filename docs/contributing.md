# Contributing

How humans and AI agents contribute to the crypto platform.

## Before you start

1. Read [AGENTS.md](../AGENTS.md) (agents) or this doc (humans)
2. Read [getting-started.md](./getting-started.md) for environment setup
3. Check [architecture/folder-conventions.md](../architecture/folder-conventions.md) for file placement

## Branch naming

| Prefix | Use |
|--------|-----|
| `feat/` | New feature |
| `fix/` | Bug fix |
| `docs/` | Documentation only |
| `refactor/` | Code restructure |

Example: `feat/chart-toolbar`, `docs/trading-liquidity`

## Commit messages

Imperative mood, concise:

```
Add chart toolbar Zustand store

Document FVG domain definition
Fix lesson layout CLS on mobile
```

Agents: summarize scope in first line; body optional for handoff notes.

## Pull requests

### PR description template

```markdown
## Summary
- Bullet points of changes

## Test plan
- [ ] pnpm lint
- [ ] pnpm typecheck
- [ ] Manual verification steps

## Docs
- [ ] Updated README / ADR if needed
```

### Review expectations

- Small, focused diffs preferred
- No `any` types
- Trading copy matches `docs/trading/`
- Design tokens from `globals.css`

## AI agent contributions

Agents follow the same standards as humans:

1. Read AGENTS.md and relevant docs first
2. Run lint + typecheck before handoff
3. Record ADRs for architectural changes
4. Leave explicit handoff notes (see [ai-collaboration.md](../architecture/ai-collaboration.md))
5. Do not commit unless human requests

## Architecture / domain updates (when product work requires it)

| Change | Location |
|--------|----------|
| Architecture decision | `architecture/decision-records.md` |
| New trading concept | `docs/trading/` |
| Component spec | `design-system/components/` |
| Folder purpose | `<folder>/README.md` |

Trading docs: definitions only, no code. Documentation generation is a **manual** concern — not a Cursor agent deliverable.

## Code style

Enforced by ESLint, Prettier, and husky lint-staged. See [coding-standards.md](./coding-standards.md).

## Questions

Ambiguous placement? Default to smallest scope in `features/` and update folder README in the same PR.

# AI Collaboration

How the solo developer and Cursor agents collaborate on this codebase.

## Goals

1. **Predictable handoffs** — Resume from docs + agent definitions alone
2. **Minimal diffs** — Small, focused changes with clear boundaries
3. **Documented decisions** — ADRs for anything non-obvious
4. **Product-first pipeline** — Spec → architecture → UI → build → motion → performance

## Development pipeline

```
Product Manager
        ↓
Software Architect
        ↓
UI Architect
        ↓
Frontend Engineer
        ↓
Animation Engineer
        ↓
Performance Engineer
```

Specialists (on demand): `trading-domain-expert`, `motion-designer`, `typescript-expert`, `ux-writer`, `prompt-optimizer`, `refactoring-expert`.

**Out of Cursor scope (manual):** testing, accessibility, code review, documentation generation.

## Agent session workflow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  AGENTS.md   │ ──► │ Target docs  │ ──► │ Folder README│
└──────────────┘     └──────────────┘     └──────────────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             ▼
                    ┌──────────────┐
                    │  Implement   │
                    └──────┬───────┘
                           ▼
                    ┌──────────────┐
                    │ lint + tsc   │
                    └──────────────┘
```

## Roles (mapped to `.cursor/agents/`)

| Role | Agent file | Responsibility |
|------|------------|----------------|
| **Product Manager** | `product-manager.md` | Complete specs + acceptance criteria |
| **Software Architect** | `software-architect.md` | Architecture, folders, scalability, ADRs |
| **UI Architect** | `ui-architect.md` | Layouts, hierarchy, responsive, design consistency |
| **Frontend Engineer** | `frontend-engineer.md` | Implementation, conventions, self-review |
| **Animation Engineer** | `animation-engineer.md` | Motion system, micro-interactions, learning motion |
| **Performance Engineer** | `performance-engineer.md` | Rendering, animation perf, bundle size |
| **Trading Domain Expert** | `trading-domain-expert.md` | Market structure, accuracy, simulations |

## Handoff protocol

### Required in handoff note

1. **What was done** — files touched, behavior change
2. **What was not done** — explicit backlog items
3. **How to verify** — commands and manual steps
4. **Next agent** — who should pick up in the pipeline

### Example handoff

```markdown
## Handoff: Chart toolbar MVP

Done:
- Added `features/chart/components/ChartToolbar.tsx` (client)
- Zustand store for active tool in `features/chart/stores/chartUiStore.ts`

Not done:
- Wire toolbar to drawing overlay

Verify:
- pnpm dev → /chart-demo
- Toggle tools; state persists within session

Next:
- animation-engineer (toolbar transitions) → performance-engineer
```

## Completion checks

| Gate | Command |
|------|---------|
| Lint | `pnpm lint` |
| Types | `pnpm typecheck` |
| Format | Prettier via lint-staged on commit |

Frontend Engineer self-reviews for conventions. Performance Engineer signs off on heavy surfaces. Manual review/testing/docs happen outside Cursor.

## When to write an ADR

Write or update [decision-records.md](./decision-records.md) when:

- Adding a dependency
- Changing state management patterns
- Introducing a new top-level folder
- Choosing between RSC vs client for a major surface
- Changing design token semantics

## Conflict avoidance

| Scenario | Resolution |
|----------|------------|
| Two sessions edit same feature | Feature owner branch; merge sequentially |
| Unclear folder placement | Follow [folder-conventions.md](./folder-conventions.md); ask if ambiguous |

## Human-in-the-loop

Humans approve:

- New external dependencies
- Security-sensitive routes and env vars
- Breaking API changes to shared components
- Production deployment
- Testing, accessibility, code review, and documentation

Agents propose; humans merge.

## Cursor workspace (`.cursor/`)

See [.cursor/README.md](../.cursor/README.md).

## Anti-patterns for agents

- Large refactors without ADR
- Implementing trading logic in domain markdown files
- Generating test/a11y/review/docs deliverables as agent work
- Force-pushing or amending commits without explicit human request

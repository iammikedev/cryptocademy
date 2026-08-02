# Cursor Agents

Specialized AI roles for product, architecture, UI, motion, and performance. Each agent defines responsibilities, boundaries, inputs, outputs, collaboration, and a quality checklist.

## Standard pipeline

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

Nothing else is in the default pipeline. Consult specialists only when needed:

- `trading-domain-expert` — market structure, formulas, educational accuracy
- `motion-designer` — motion language/spec before animation implementation
- `typescript-expert` — complex typing
- `ux-writer` — UI copy
- `prompt-optimizer` — sharpen prompts
- `refactoring-expert` — structural cleanup

Testing, accessibility, code review, and documentation are **out of scope** for Cursor agents — handled manually outside this workspace.

## Quick start

```
Act as the frontend-engineer agent defined in .cursor/agents/frontend-engineer.md.
Read .cursor/context/do-not.md and .cursor/context/stack.md first.

Task: [your task]
```

### Multi-agent feature workflow

```
1. product-manager        → complete spec + acceptance criteria
2. software-architect     → module seams + data flow
3. ui-architect           → layout + component hierarchy
4. frontend-engineer      → implementation (+ self-review)
5. animation-engineer     → motion (if needed)
6. performance-engineer   → rendering/bundle pass
```

Insert `trading-domain-expert` after product (or before frontend) when the feature is finance-domain heavy.

## Agent index

### Pipeline

| Agent | File | Primary use |
|-------|------|-------------|
| Product Manager | [product-manager.md](./product-manager.md) | Specs, acceptance criteria |
| Software Architect | [software-architect.md](./software-architect.md) | Architecture, folders, ADRs |
| UI Architect | [ui-architect.md](./ui-architect.md) | Layout, hierarchy, responsive |
| Frontend Engineer | [frontend-engineer.md](./frontend-engineer.md) | React/Next implementation |
| Animation Engineer | [animation-engineer.md](./animation-engineer.md) | Motion implementation |
| Performance Engineer | [performance-engineer.md](./performance-engineer.md) | Rendering, bundle, CWV |

### Specialists

| Agent | File | Primary use |
|-------|------|-------------|
| Trading Domain Expert | [trading-domain-expert.md](./trading-domain-expert.md) | Market mechanics, accuracy |
| Motion Designer | [motion-designer.md](./motion-designer.md) | Motion language and specs |
| TypeScript Expert | [typescript-expert.md](./typescript-expert.md) | Types, Zod, strict TS |
| UX Writer | [ux-writer.md](./ux-writer.md) | UI copy, terminology |
| Prompt Optimizer | [prompt-optimizer.md](./prompt-optimizer.md) | Improve prompts |
| Refactoring Expert | [refactoring-expert.md](./refactoring-expert.md) | Safe structural improvements |

## Collaboration patterns

### New feature

`product-manager` → `software-architect` → `ui-architect` → `frontend-engineer` → (`animation-engineer`) → `performance-engineer`

### Animated educational UI

Add `motion-designer` after UI Architect; `animation-engineer` after Frontend Engineer.

### Trading calculator / chart / simulation

Add `trading-domain-expert` after Product Manager (before or with Software Architect).

## Context files

- [../context/do-not.md](../context/do-not.md) — **required**
- [../context/stack.md](../context/stack.md)
- [../context/project-overview.md](../context/project-overview.md)
- [../context/glossary.md](../context/glossary.md) — when trading terms appear

## Templates & prompts

- Build prompts: [../prompts/README.md](../prompts/README.md)
- Scaffolds: [../templates/README.md](../templates/README.md)

## Tips

1. **One scope per session** — avoid "build the whole app" prompts
2. **Name the feature folder** — e.g. `features/dashboard/`
3. **Cite acceptance criteria** from the product brief or prompt library
4. **Don't skip do-not.md**

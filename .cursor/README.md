# Cursor AI Workspace

Operational AI layer for solo Cursor-driven product development. Complements `AGENTS.md`, `architecture/`, `docs/`, and `design-system/`.

## Directory map

| Path | Purpose |
|------|---------|
| [rules/](./rules/) | Persistent coding conventions (`.mdc`) |
| [skills/](./skills/) | Reusable task workflows (`SKILL.md`) |
| [agents/](./agents/) | Specialized agent role definitions |
| [prompts/](./prompts/) | Build prompts with acceptance criteria |
| [templates/](./templates/) | Scaffold templates |
| [context/](./context/) | Overview, stack, glossary, do-not list |

## Out of scope for Cursor agents

The following are handled **manually** and must not drive agent reasoning or generated code:

- Testing
- Accessibility audits
- Code review
- Documentation generation

## Mandatory read order

1. [`AGENTS.md`](../AGENTS.md)
2. [`.cursor/context/do-not.md`](./context/do-not.md)
3. Relevant [rules](./rules/)
4. Matching [skill](./skills/) or [agent](./agents/)
5. Domain/docs as needed (`docs/`, `architecture/`, `design-system/`)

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

See [`architecture/ai-collaboration.md`](../architecture/ai-collaboration.md).

## Invoke pattern

```
Act as <agent> (.cursor/agents/<name>.md).
Use skill .cursor/skills/<skill>/SKILL.md.
Follow prompt .cursor/prompts/<prompt>.md.
Respect .cursor/rules/* and AGENTS.md.
```

## Relationship to repo docs

| Resource | Role |
|----------|------|
| `AGENTS.md` | Primary entry — always first |
| `architecture/` | System design, ADRs, data flow |
| `design-system/` | Visual tokens and component specs |
| `docs/` | Engineering standards + trading domain |
| `.cursor/` | Operational AI layer |

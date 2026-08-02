# Context Files

Shared background for Cursor agents working on this repository. Load these at the start of a session or reference them in agent prompts.

## Files

| File | Purpose |
|------|---------|
| [project-overview.md](./project-overview.md) | Mission, architecture, conventions |
| [stack.md](./stack.md) | Exact tech stack and version philosophy |
| [glossary.md](./glossary.md) | Trading + engineering terminology |
| [do-not.md](./do-not.md) | Hard rules all agents must follow |

## Usage

### In Cursor chat

```
Read .cursor/context/project-overview.md and .cursor/context/do-not.md before starting.
```

### In agent definitions

Agents reference context files in their **Input** section. Always treat `do-not.md` as non-negotiable.

### Keeping context current

When stack or architecture changes (new dependency, folder convention, etc.), update the relevant context file in the same PR as the code change.

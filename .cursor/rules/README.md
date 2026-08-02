# Cursor Rules

Persistent instructions that guide Cursor agents and enforce product/engineering conventions.

## How Rules Work

| Frontmatter | Behavior |
|-------------|----------|
| `alwaysApply: true` | Included in every agent conversation |
| `globs: pattern` | Auto-attached when editing matching files |
| `description: ...` | Shown in rule picker |

## Rule Index

| File | Scope | Description |
|------|-------|-------------|
| `project.mdc` | Always | Mission, stack, agent workflow |
| `folder-structure.mdc` | Always | Where code belongs |
| `nextjs.mdc` | `app/**`, `features/**` | App Router, RSC, streaming |
| `typescript.mdc` | All TS/TSX | Strict types, no `any` |
| `tailwind.mdc` | TSX, CSS | Utilities, tokens, `cn()` |
| `animation.mdc` | TS/TSX | Motion, reduced motion |
| `performance.mdc` | TS/TSX | Images, code split, caching |
| `design-system.mdc` | TSX, CSS | Tokens from `design-system/` |
| `security.mdc` | TS/TSX | XSS, secrets, validation |
| `forms.mdc` | TS/TSX | RHF + Zod patterns |
| `state-management.mdc` | TS/TSX | State tool selection |
| `api.mdc` | API routes, feature api | Route handlers, Server Actions |
| `naming.mdc` | All files | File and symbol naming |

## Removed from AI workspace

Testing, accessibility, code review, and documentation rules are intentionally absent — those concerns are handled manually.

## Adding or Editing Rules

1. Create or edit a `.mdc` file in this directory.
2. Include YAML frontmatter with `description` and either `globs` or `alwaysApply`.
3. Structure: **Purpose**, **Standards**, **Good Examples**, **Bad Examples**, **Checklist**.
4. Keep rules focused — one concern per file, ideally under ~120 lines.

## Related

- **`AGENTS.md`** — agent workflow
- **`architecture/ai-collaboration.md`** — pipeline
- **`design-system/`** — visual tokens

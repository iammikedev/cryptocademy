# Getting Started

Setup and first steps for local development.

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 20 |
| pnpm | ≥ 9 |

The project pins `pnpm@9.15.4` via `packageManager` in `package.json`. Enable Corepack:

```bash
corepack enable
```

## Installation

```bash
git clone <repository-url>
cd crypto
pnpm install
```

## Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` as needed. Never commit secrets.

## Development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Turbopack is enabled by default.

## Verify setup

```bash
pnpm lint
pnpm typecheck
pnpm build
```

All should pass on a clean checkout.

## Project orientation

| Path | Purpose |
|------|---------|
| [AGENTS.md](../AGENTS.md) | AI agent entry (read first if you're an agent) |
| [architecture/](../architecture/) | System design |
| [design-system/](../design-system/) | UI tokens and components |
| [docs/](../docs/) | Engineering guides |
| [docs/trading/](../docs/trading/) | Trading concept references |

## Common tasks

### Add a shadcn component

Follow shadcn CLI conventions; components land in `components/ui/`. Document in `design-system/components/`.

### Add a feature module

Create `features/<name>/` with README — see [features/README.md](../features/README.md).

## IDE setup

Recommended VS Code extensions are listed in `.vscode/extensions.json`:

- ESLint
- Prettier
- Tailwind CSS IntelliSense

## Next steps

- Read [contributing.md](./contributing.md)
- Read [coding-standards.md](./coding-standards.md)
- Explore [docs/trading/](./trading/) for domain vocabulary

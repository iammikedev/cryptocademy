# Architecture

System design documentation for the crypto trading education platform.

## Documents

| Document | Description |
|----------|-------------|
| [overview.md](./overview.md) | High-level system architecture |
| [folder-conventions.md](./folder-conventions.md) | Directory layout and naming |
| [data-flow.md](./data-flow.md) | Server/client, queries, stores |
| [rendering.md](./rendering.md) | RSC, streaming, parallel & dynamic routes |
| [ai-collaboration.md](./ai-collaboration.md) | AI agent workflows and handoffs |
| [decision-records.md](./decision-records.md) | ADR template and recorded decisions |
| [crypto-futures-academy.md](./crypto-futures-academy.md) | Product + technical blueprint for Crypto Futures Academy |

## Principles

1. **Education first** — Visualize concepts; no order execution or brokerage integration in core architecture.
2. **Server-first rendering** — Default to React Server Components; push interactivity to leaf client components.
3. **Clear state ownership** — Server data via React Query; UI/ephemeral state via Zustand or local React state.
4. **Feature isolation** — Domain logic lives in `features/`; shared primitives in `shared/` and `components/`.
5. **AI-readable structure** — Every major folder has a README; decisions are recorded as ADRs.

## Related

- [docs/coding-standards.md](../docs/coding-standards.md)
- [docs/state-management.md](../docs/state-management.md)
- [AGENTS.md](../AGENTS.md)

# Tests

Human-owned test suites (unit, integration, E2E, visual). **Out of Cursor agent scope** — agents must not generate or maintain tests as deliverables.

## Structure

| Folder | Purpose |
|--------|---------|
| [unit/](./unit/) | Vitest unit tests |
| [integration/](./integration/) | Component + hook integration |
| [e2e/](./e2e/) | Playwright browser tests |
| [visual/](./visual/) | Screenshot / visual regression |
| `setup.ts` | Vitest global setup |

## Commands (human)

```bash
pnpm test
pnpm test:coverage
pnpm test:e2e
```

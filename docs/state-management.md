# State Management

When to use React state, Context, Zustand, React Query, and Server Actions.

## Decision flowchart

```
Is it server-fetched or async?
  YES → React Query
  NO ↓

Should it be in the URL (shareable)?
  YES → searchParams / route params
  NO ↓

Is it form state?
  YES → React Hook Form
  NO ↓

Is it needed by few siblings only?
  YES → React useState / lift state
  NO ↓

Is it global UI ephemeral (chart tool, sidebar)?
  YES → Zustand
  NO ↓

Is it theme/locale provider config?
  YES → Context (sparingly)
```

## React `useState` / `useReducer`

**Use for:** Local UI state confined to one component or small subtree.

Examples:

- Dropdown open/closed
- Hover index on legend
- Current step in a single wizard card

## React Context

**Use sparingly** for stable, low-frequency provider config:

- Theme (prefer `next-themes`)
- Rarely-changing feature flags

**Avoid** for:

- Frequently updating chart state (re-render cost)
- Server data (use React Query)

## Zustand

**Use for:** Client-only, synchronous, cross-component UI state.

Examples:

| State | Store location |
|-------|----------------|
| Active chart drawing tool | `features/chart/stores/` |
| Sidebar collapsed | `features/layout/stores/` or shared |
| Education playback scrub index | `features/lessons/stores/` |

### Store conventions

```typescript
// features/chart/stores/chartUiStore.ts
import { create } from 'zustand';

type ChartUiState = {
  activeTool: 'crosshair' | 'measure' | null;
  setActiveTool: (tool: ChartUiState['activeTool']) => void;
};

export const useChartUiStore = create<ChartUiState>((set) => ({
  activeTool: 'crosshair',
  setActiveTool: (activeTool) => set({ activeTool }),
}));
```

- Selectors: `useChartUiStore((s) => s.activeTool)` to minimize re-renders
- No async fetch inside stores
- No persistence unless explicit (localStorage middleware + ADR)

## TanStack React Query

**Use for:** All server/async data.

Examples:

- OHLCV candle data
- Lesson catalog
- User progress (reads)

### Setup

Query client in `lib/query-client.ts` (future). Provider in root client layout.

### Patterns

- Query key factories per feature
- `staleTime` tuned per data type (lessons: long; market demo: short)
- Prefetch in RSC for critical paths
- Mutations invalidate related keys

**Never** copy query data into Zustand.

## Server Actions

**Use for:** Server mutations with validation.

Examples:

- Save lesson completion
- Submit feedback form

Flow:

1. Validate with Zod on server
2. Persist to DB/API
3. `revalidatePath` or return data for client invalidation

## URL state

**Prefer URL** when users should share or bookmark state:

| State | Mechanism |
|-------|-----------|
| Lesson | `/lessons/[slug]` |
| Symbol | `?symbol=ETH` |
| Timeframe | `?tf=4h` |

Sync Zustand ↔ URL only when necessary; URL wins on conflict.

## Server vs client data

| Data | Fetch location |
|------|----------------|
| Lesson markdown/metadata | RSC server fetch |
| Live market snapshot | React Query client (or RSC + hydrate) |
| Static glossary | RSC + cache |

See [architecture/data-flow.md](../architecture/data-flow.md).

## Anti-patterns

- `useEffect` + fetch + `setState` for API data
- Context for chart pan/zoom at 60fps
- Zustand store per primitive field (combine related UI state)

## Related

- ADR-003 in [architecture/decision-records.md](../architecture/decision-records.md)

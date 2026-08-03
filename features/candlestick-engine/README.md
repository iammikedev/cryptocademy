# Candlestick Engine

Educational candlestick chart engine for Crypto Futures Academy. Pure TypeScript core with React integration via Zustand stores, hooks, and playground UI.

## Architecture

```
features/candlestick-engine/
├── core/           # Pure TS engines (data, replay, trade, SMC, drawing, …)
├── canvas/         # ChartRenderer + layer stack (grid → crosshair)
├── animations/     # Candle growth helpers
├── indicators/     # Standalone compute re-exports
├── overlays/       # SMC toggle contracts / labels
├── models/         # Domain factories
├── types/          # Domain types
├── stores/         # Zustand UI mirrors (viewport, replay, trade, …)
├── hooks/          # Provider, replay, viewport interaction, drawing
├── api/            # Lesson, quiz, simulation controllers
├── components/     # Chart canvas, controls, playground
├── data/           # Seeded BTCUSDT generators
└── utils/          # Coordinates, math, constants
```

### Data flow

1. `CandlestickEngineProvider` bootstraps candles and owns the engine instance.
2. Provider rAF loop calls `engine.tick(dt)` while replay is playing.
3. Engine emits snapshots; provider syncs Zustand stores (replay, trade, drawings, viewport).
4. `ChartCanvas` renders the latest snapshot via `ChartRenderer`.
5. Controls read/write stores; trade actions delegate math to `TradeEngine`.

### Stores

| Store | Purpose |
|-------|---------|
| `useViewportStore` | Pan/zoom viewport, high-contrast mode |
| `useReplayStore` | Playback status, speed, index, progress |
| `useTradeStore` | Paper position metrics mirror |
| `useDrawingStore` | Active tool, drawings, selection, draft |
| `useIndicatorStore` | Indicator visibility toggles |
| `useLessonStore` | Lesson script progress and explanations |
| `useSimulationStore` | Simulation config and active state |
| `useQuizStore` | Quiz question, selection, result |
| `useCrosshairStore` | Crosshair pointer state |
| `useChartUiStore` | Grid, volume, SMC toggles, sidebar |

## Usage

### Playground (dev)

```tsx
import { CandlestickPlayground } from "@/features/candlestick-engine";

export default function Page() {
  return <CandlestickPlayground />;
}
```

Routes:

- `/candlestick-engine` — main playground (2000 candles, seed 42)
- `/candlestick-engine/lesson` — sample lesson script
- `/candlestick-engine/quiz` — sample quiz overlay

### Custom integration

```tsx
"use client";

import {
  CandlestickEngineProvider,
  ChartCanvas,
  ReplayControls,
  generateBtcusdtCandles,
} from "@/features/candlestick-engine";

const candles = generateBtcusdtCandles({ count: 500, seed: 1 });

export function MyChart() {
  return (
    <CandlestickEngineProvider candles={candles}>
      <ChartCanvas height={400} />
      <ReplayControls />
    </CandlestickEngineProvider>
  );
}
```

### Lesson controller

```ts
import { createLessonController } from "@/features/candlestick-engine/api";

const controller = createLessonController(engine, script, {
  highlightCandles: (indices) => { /* … */ },
  highlightSwing: (index, kind) => { /* … */ },
  animateBos: (direction, index) => { /* … */ },
  pauseReplay: () => engine.pause(),
  resumeReplay: () => engine.replay.play(),
  setSpeed: (speed) => engine.setSpeed(speed),
  showExplanation: (title, body) => useLessonStore.getState().showExplanation(title, body),
  continueLesson: () => useLessonStore.getState().clearExplanation(),
  waitForClick: async () => { /* … */ },
});

await controller.play();
```

## Performance notes

- **60 FPS path**: Provider + engine use `requestAnimationFrame`; canvas redraws from snapshots without React re-render of candle arrays.
- **Client generation**: Playground uses `generateBtcusdtCandles({ count: 2000, seed: 42 })`. Full fixture: `public/mock-data/btcusdt-5k.json` (5200 bars) via `node scripts/generate-candlestick-mock.mjs`.
- **Virtualization**: `getVisibleRange` + overscan; layers paint only viewport candles/objects.
- **Retina**: DPR capped at 2; optional OffscreenCanvas back-buffer in `ChartRenderer`.
- **Pointer**: Interaction engine throttles mousemove (~16ms).
- **Resize**: `ResizeObserver` + `engine.setChartWidth`.
- **Reduced motion**: Animation engine jumps tweens; overlays skip pulse.

## Dependencies

- **zustand** — client UI state
- **motion** — lesson/quiz overlay transitions
- **@/components/ui/button** — shadcn controls

No cross-feature imports. Does not connect to live market data or brokers.

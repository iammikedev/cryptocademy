# Module 14 — Professional Candlestick Engine

**Product:** Crypto Futures Academy  
**Status:** Implemented (platform engine)  
**Feature home:** `features/candlestick-engine/`  
**Related:** [Module 13 — Trading Simulator](./module-13-trading-simulator.md), `features/trading-engine/` (scenario lesson engine)

---

## 1. Problem & north star

Every academy lesson, quiz, replay, and paper trade needs one chart surface: smooth, educational, scriptable, and original — not a TradingView clone.

This module is the reusable **Candlestick Engine**: Canvas rendering + replay + indicators + drawings + SMC overlays + trade mode + lesson/quiz/simulation APIs.

Feel: premium course lab at 60 FPS. Not live brokerage.

---

## 2. Placement (folder conventions)

Prompt sketches used top-level `chart/`, `core/`, etc. Repo conventions map that into a feature module:

| Prompt path | Repo path |
|-------------|-----------|
| `core/` | `features/candlestick-engine/core/` |
| `canvas/` + `layers/` | `features/candlestick-engine/canvas/` |
| `hooks/`, `stores/`, `types/`, `utils/` | same under feature |
| `indicator/` | `features/candlestick-engine/indicators/` + `core/indicator-engine.ts` |
| `overlays/` | Canvas SMC/drawing layers + `core/smc-engine.ts` |
| `controls/` | `features/candlestick-engine/components/*` |
| `models/` | Domain types in `types/` + generators in `data/` |
| `public/mock-data/` | `public/mock-data/btcusdt-5k.json` |
| Example pages | `app/(system)/candlestick-engine/` |

**Relationship to `trading-engine`:** Module 13’s engine remains the scenario/checkpoint lesson simulator. Module 14 is the general-purpose chart platform (5k+ history, drawings, full indicators, trade/lesson/quiz APIs). Compose both only at thin `app/` routes — no cross-feature imports.

---

## 3. Engine separation

| Engine | Responsibility | Location |
|--------|----------------|----------|
| Data | Candle store, slice, pub/sub | `core/data-engine.ts` |
| Replay | Play/pause/seek/speed, forming-bar interpolation | `core/replay-engine.ts` |
| Animation | rAF tweens, easings, reduced motion | `core/animation-engine.ts` |
| Indicator | EMA, VWAP, ATR, RSI, MACD | `core/indicator-engine.ts` |
| Interaction | Pan, wheel/pinch zoom, fit, throttle | `core/interaction-engine.ts` |
| Drawing | Tools, hit-test, draft/commit | `core/drawing-engine.ts` |
| SMC | Swings, FVG, OB, equal levels, overlays | `core/smc-engine.ts` |
| Trade | Paper long/short, SL/TP, metrics | `core/trade-engine.ts` |
| Rendering | Layout + scales orchestration | `core/rendering-engine.ts` |
| Facade | `CandlestickEngine` snapshot API | `core/candlestick-engine.ts` |
| Canvas | Imperative draw layers | `canvas/chart-renderer.ts` + `layers/` |

React never owns candle math. Zustand mirrors snapshots for UI chrome only.

---

## 4. Public surfaces

### React

- `CandlestickEngineProvider` + `useCandlestickEngine` / `useReplay` / viewport & drawing hooks
- `ChartCanvas`, `ReplayControls`, `TradePanel`, drawing/indicator/SMC panels
- `CandlestickPlayground` for system demos

### Controllers

- `createLessonController(script)` — highlight, BOS animate, pause, explain, continue
- `createQuizController(question)` — click-candle answers + result
- `createSimulation(config)` — seeded scenario kinds (trend, range, crash, pump, whipsaw, liquidity-grab)

### Data

- `generateBtcusdtCandles({ count, seed, … })` — deterministic regimes
- `public/mock-data/btcusdt-5k.json` — 5200 bars via `node scripts/generate-candlestick-mock.mjs`

---

## 5. Routes (system, noindex)

| Route | Purpose |
|-------|---------|
| `/candlestick-engine` | Full playground |
| `/candlestick-engine/lesson` | Sample lesson script |
| `/candlestick-engine/quiz` | Sample quiz |

Product lessons should import the feature API into curriculum routes — keep system pages as the integration lab.

---

## 6. Performance contract

- `requestAnimationFrame` replay + render path
- Virtualized visible range (`getVisibleRange` + overscan)
- DPR-aware canvas (cap 2); OffscreenCanvas back-buffer when available
- Throttled pointer moves (~16ms)
- Prefer generating 500–2000 candles client-side for interactive pages; full 5k fixture for stress/replay labs
- `prefers-reduced-motion` jumps tweens to end

---

## 7. Accessibility

- Canvas `tabIndex={0}` + ARIA label (educational chart)
- Keyboard: Space, ←/→, Shift+step, Delete drawing, Escape
- Crosshair tooltip as HTML (not canvas-only)
- High-contrast theme flag on viewport/UI store
- Reduced-motion support via animation engine + Motion overlays

---

## 8. Non-negotiables

- Educational / simulated data only — never imply live exchange feed
- No broker or order-routing integrations in this module
- Strict TypeScript; Zod at future network boundaries
- No cross-feature imports; share contracts via `shared/` if needed later

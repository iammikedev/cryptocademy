# Trading Engine

Educational market simulation engine for Crypto Futures Academy.

## Purpose

Replay scripted candle scenarios with deterministic playback, annotations, EMA/volume overlays, and market-structure detection. This is **not** live trading and **not** paper trading — it is the lesson “game engine.”

## Architecture

```
TradingEngine (pure TS)
  → ChartRenderer (canvas)
  → TradingEngineProvider + hooks
  → React components / lessons
```

## Public API

Import from `@/features/trading-engine`:

- `TradingEngine` — React-free facade
- `TradingEngineProvider`, `useTradingEngine`, `usePlayback`, `useScenario`, …
- `TradingCanvas`, `PlaybackToolbar`, `TradingEnginePlayground`
- `getDemoScenarios()` / individual scenario factories

## Playground

`/trading-engine` — developer playground (system route, noindex).

## Adding a lesson scenario

1. Author a `Scenario` (candles + annotations + checkpoints).
2. Register via `engine.bootstrap([...])` or `TradingEngineProvider`.
3. Reuse canvas + toolbar — do not fork engine internals.

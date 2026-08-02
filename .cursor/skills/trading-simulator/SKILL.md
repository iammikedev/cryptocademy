---
name: trading-simulator
description: Builds interactive trading simulation UIs for education — paper trading, scenario playback, and feedback. Use when creating simulators, practice modes, or trade replay; triggers include "simulator", "paper trade", "practice mode", "scenario".
---

# Trading Simulator

## Purpose

Create interactive, educational trading simulation interfaces where users practice entries, exits, and risk management without real money. UI drives simulation state; engine rules reference `docs/trading/simulator.md`.

## When to use

- Paper trading practice UI
- Scenario-based lessons ("enter at this BOS")
- Trade replay with step-through controls
- User mentions: "simulator", "paper trade", "practice", "replay", "backtest UI"

## Thinking process

1. Read `docs/trading/simulator.md` and `architecture/simulator.md` for state machine and boundaries.
2. Split: **UI** (controls, feedback, chart) vs **engine** (position math, P&L) — engine may be mocked initially.
3. Simulation state belongs in Zustand (`features/simulator/store/`) or React Query for persisted sessions.
4. Every action needs visible feedback (toast, inline validation, chart marker).
5. Educational framing: show rationale prompts, not profit guarantees.

## Implementation steps

1. Scaffold feature via `create-feature` skill: `features/simulator/`.
2. Define types: `SimulationSession`, `SimulatedTrade`, `Scenario`, `SimAction`.
3. Build layout:
   - Chart panel (reuse trading-visualization overlays)
   - Order panel (side, size, SL/TP inputs — RHF + Zod)
   - Account summary (balance, open P&L, trade history)
   - Scenario controls (play/pause/step/reset)
4. Implement store actions: `openTrade`, `closeTrade`, `advanceTick`, `resetScenario`.
5. Wire chart crosshair + click-to-place entry (optional mode).
6. Validation: Zod schemas for order inputs; inline errors before submit.
7. Feedback states: win/loss/neutral with educational copy from `docs/trading/feedback/`.
8. Persist session to localStorage or API via server action when multi-device needed.
9. Keep reducers pure; label simulations as educational/paper trading.
10. Add disclaimer banner component on all simulator views.

## Best practices

- Disable real broker/exchange integrations in simulator code paths.
- Use deterministic seed data for scenarios and tests.
- Show timestamp and scenario name clearly; avoid implying live markets.
- Rate-limit rapid actions to prevent accidental double entries.
- Keyboard shortcuts documented and optional; must not be sole input method.
- Reset must clear all positions and history with confirmation dialog.

## Output format

```
## Simulator: [Name]

**Modes**
- [paper / scenario / replay]

**State**
- Store: `features/simulator/store/...`
- Key actions: [list]

**UI panels**
| Panel | Component | Purpose |
|-------|-----------|---------|
| ...   | ...       | ...     |

**Scenarios**
- [fixture files]

**Tests**
- [files]

**Disclaimer**
- [component path]
```

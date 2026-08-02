# Module 13 — Trading Simulator

**Product:** Crypto Futures Academy  
**Status:** Implementation plan (locked for MVP phasing)  
**Related:** [ADR-007](./decision-records.md#adr-007-process-scored-simulator), [crypto-futures-academy.md](./crypto-futures-academy.md), `features/trading-engine/`, `features/simulator/`

---

## 1. Problem & north star

Teach users **how to trade** (process, risk, timing) — not how to gamble.

The simulator creates realistic decision pressure (pullbacks, fake breakouts, news shocks), evaluates decisions with a **process score** (ADR-007), and explains *why* the decision was correct or incorrect.

Feel: TradingView Replay × Linear × premium course lab. Not a toy.

---

## 2. Existing foundation (do not reinvent)

| Asset | Role today | Module 13 reuse |
|-------|------------|-----------------|
| `features/trading-engine/` | Canvas chart, playback clock, EMA/volume, scenarios, annotations | **Chart + Replay core** |
| `features/simulator/` | Scenario practice, order ticket, position panel, process scorecard | **Shell + session orchestration** |
| `features/chart/` | SVG chart + seeded candles | Keep for lessons; simulator migrates to canvas engine |
| `features/journal/` | Trade journal, stats helpers, CSV | Persist debriefs |
| `features/analytics/` | Skill radar, equity, revenge patterns | Statistics surface |
| `features/replay/` | Historical scrub workspace | Align controls with engine playback |
| `features/risk-tools/` | Position size math | Feed risk engine |
| `shared/scoring/` | Process score + mistake taxonomy | Trade reports |
| Routes | `/practice/simulator`, `/practice/replay` | Canonical product routes |

**Route decision:** Keep `/practice/simulator` as canonical (matches IA). Optionally add `/dashboard/simulator` as a thin redirect for external briefs that use that path.

---

## 3. Feature map (target)

Cross-feature imports remain forbidden. Composition happens in thin `app/` routes. Shared contracts live in `shared/` or `types/`.

```
features/
  simulator/     # Workspace shell, session FSM, lesson objectives, debrief UI
  market/        # Seeded random-walk OHLC, regimes, sessions, news/events
  trade/         # Orders, positions, risk engine, fees/funding (pure + UI)
  journal/       # Existing — auto-save from debrief
  analytics/     # Existing — win rate, PF, expectancy, streaks, DD
  lessons/       # Existing curriculum — remedial links from mistakes
  trading-engine/# Canvas renderer + playback (platform engine; not UI shell)
```

| Proposed brief name | Repo home |
|---------------------|-----------|
| simulator | `features/simulator/` |
| market | `features/market/` (**new**) |
| trade | `features/trade/` (**new**) |
| journal | `features/journal/` |
| analytics | `features/analytics/` |
| lesson (objectives) | `features/simulator/lesson/` (session objectives; not a second curriculum) |

`trading-engine` stays the canvas/playback platform. Simulator consumes it via **app-level composition** and narrow shared types — not by importing sibling feature internals deeply.

---

## 4. Layout (simulator workspace)

```
┌────────────┬─────────────────────────────┬──────────────────┐
│ Sidebar    │ Center                      │ Right            │
│ Lessons    │ Trading Chart (Canvas)      │ Position         │
│ Simulator  │                             │ Risk             │
│ Journal    │                             │ Orders           │
│ Statistics │                             │ Trade Log        │
│ Replay     │                             │                  │
│ Settings   │                             │                  │
├────────────┴─────────────────────────────┴──────────────────┤
│ Bottom: Timeline · Market Events · News · Session Log       │
└─────────────────────────────────────────────────────────────┘
```

Dark-only, glass tokens, Motion (not legacy Framer package name), design-system tokens — no one-off chart colors.

---

## 5. Domain engines (pure TypeScript, no React)

### 5.1 Market (`features/market/`)

- Seeded RNG random walk → OHLC + volume
- Regimes: trend, pullback, liquidity sweep, fake breakout, consolidation, volatility burst
- Session profiles: Asia / London / NY (vol + range multipliers)
- Event injector: FOMC, CPI, hack, ETF, whale, funding spike, liq cascade
- Output: immutable candle series + `MarketEvent[]` timeline
- **No live exchange / websocket**

### 5.2 Trade (`features/trade/`)

- Account: balance, equity, margins (simplified educational model)
- Risk: risk %, stop distance → size, max contracts, leverage suggestion, hard warn
- Orders: market, limit, stop, stop-limit, trailing stop
- Position: long/short, close, reverse, cancel, move SL/TP, partial, BE, scale in/out
- Mark-to-market on candle/event; fees + funding line items (educational)
- Liquidation price (simplified futures model — document assumptions)

### 5.3 Playback (extend `trading-engine`)

- Play / Pause / Next / Previous
- Speeds: **1× 2× 5× 10× 20×** (extend `PLAYBACK_SPEEDS`; keep 0.5× if useful for lessons)
- Progress slider + jump-to-index
- Replay cursor + current-candle highlight
- Hide future candles (TradingView Replay semantics)

### 5.4 Lesson objectives (`features/simulator/lesson/`)

Per session objectives machine, e.g.:

Find trend → Wait pullback → Don't chase → Find liquidity → Enter long → Protect capital → Take partial → Journal

Objectives emit pass/fail + coaching copy; feed process score.

### 5.5 Debrief / report

After each closed trade (and session end):

Score (process), Trend / Risk / Entry / Stop / TP / Psychology ratings + improvements list.  
Primary grade = process score (ADR-007); P&L contextual only.

---

## 6. Chart requirements (Canvas)

Owned by `trading-engine` renderer; gaps closed in Phase B:

- Smooth rAF render, zoom, pan, crosshair
- Price + time scales, candlesticks, volume
- EMA20 / EMA50 / EMA200
- Support/resistance overlays, drawing layer
- Current candle highlight, replay cursor
- Virtualize visible range

---

## 7. Delivery phases

Ship **one vertical slice per phase**. Each phase must typecheck + lint; educational disclaimer visible.

### Phase A — Architecture & shell (MVP skeleton)

**Goal:** Premium workspace layout wired to existing engine playback with stub panels.

- Scaffold `features/market/`, `features/trade/` public APIs (types + pure stubs)
- `SimulatorShell` layout: left nav, center canvas slot, right panels, bottom timeline
- Route: enhance `/practice/simulator` (+ optional `/dashboard/simulator` redirect)
- Compose `TradingCanvas` + `PlaybackToolbar` from trading-engine
- Disclaimer banner; “Simulated market” labels

**Done when:** User can open simulator, see dark TradingView-like shell, play/pause scripted scenario candles.

### Phase B — Market generator + events

**Goal:** Deterministic, realistic candle series without real market data.

- Random-walk generator with regimes + sessions
- Event injection + bottom “Market Events / News” feed
- Chart reacts (vol spike, gap/wick exaggeration educational — documented)
- Scenario factory bridges market → trading-engine `Scenario`

**Done when:** Seeded run reproduces identical OHLC; events appear on timeline and affect subsequent candles.

### Phase C — Trade + risk engine

**Goal:** Full decision loop with sizing discipline.

- Risk panel auto-calcs size / loss / max contracts / leverage suggestion
- Order ticket: market + limit + stop (+ stop-limit, trailing in C2)
- Position panel: entry, SL, TP, liq, leverage, risk, uPnL, fees, funding, size, RR
- Actions: long/short/close/reverse/cancel/move SL-TP/partial
- Warn when risk exceeds limit; daily loss halt (existing simulator behavior)

**Done when:** User can plan → size → enter → manage → close on replayed candles with correct math.

### Phase D — Trade management UX

- Drag SL/TP on chart (drawing/interaction layer)
- Move to break-even, scale out/in, trailing stop
- Keyboard shortcuts (Space, arrows, L/S, Esc) — documented, not sole input

### Phase E — Lesson objectives + debrief

- Objective checklist per scenario
- Post-trade report UI (scorecard upgrade)
- Mistake tags → remedial lesson deep links (`features/lessons` via app routing)

### Phase F — Journal + statistics integration

- Auto journal draft: entry/exit meta, PnL, RR, emotion, mistakes, lesson learned
- Screenshot hooks (canvas `toDataURL` optional; stub if perf risk)
- Analytics page consumes closed-session aggregates (win rate, PF, expectancy, max DD, hold time, streaks)

### Phase G — Polish + bonus (backlog)

- Challenges, daily missions, achievements (via `features/progress`)
- Export/import journal (journal CSV exists — extend)
- Multiple accounts, random difficulty, market condition presets
- Vitest/Playwright **architecture readiness only** (humans own test suites)

---

## 8. State ownership

| Concern | Store / owner |
|---------|----------------|
| Playback clock | `trading-engine` playback store / MarketEngine |
| Viewport / crosshair / drawings | `trading-engine` chart store |
| Session FSM (plan→execute→debrief) | `features/simulator` store |
| Open orders / position / account | `features/trade` store (pure reducers preferred) |
| Generated series + events | `features/market` (immutable series; session holds seed) |
| Journal persistence | `features/journal` (React Query later; local now) |
| Aggregates | `features/analytics` derived from journal/trades |

Rules:

- No fetch inside Zustand
- Pure engines unit-testable without React
- Batch tick updates; chart render on rAF; avoid full-tree re-render per candle

---

## 9. Folder structure (target)

```
features/market/
  engine/random-walk.ts
  engine/regimes.ts
  engine/sessions.ts
  engine/events.ts
  types/
  schemas/
  index.ts

features/trade/
  engine/risk-engine.ts
  engine/order-matching.ts
  engine/position-engine.ts
  engine/fees.ts
  components/   # position-panel, risk-panel, order-ticket, trade-log
  stores/
  schemas/
  types/
  index.ts

features/simulator/
  components/simulator-shell.tsx
  components/sidebar-nav.tsx
  components/bottom-dock.tsx
  components/... (scorecard, checklist — existing)
  lesson/objectives-engine.ts
  lesson/objective-types.ts
  stores/simulator-store.ts
  types/
  index.ts

app/(app)/practice/simulator/page.tsx          # library
app/(app)/practice/simulator/[scenarioId]/page.tsx  # shell
app/(app)/dashboard/simulator/page.tsx         # redirect → /practice/simulator
```

---

## 10. Explicit out of scope (v1)

- Real exchange connectivity, websockets, live order books
- Real money / broker APIs
- Mobile-first trading (desktop-first; responsive degrade OK)
- Social/leaderboards by P&L
- Full Pine-like scripting
- Generating Vitest/Playwright suites as agent deliverables

---

## 11. Success metrics (product)

- User completes Plan → Execute → Manage → Debrief → Journal without confusion
- Process score visible before P&L emphasis
- Replay feels continuous at 1×–20× on ≥500 candles
- Risk warning fires before purchase when size > limit
- No “live” wording on simulated data

---

## 12. Pipeline order

```
product-manager (this plan)
  → software-architect (contracts + ADRs if needed)
  → ui-architect (shell + panel IA)
  → frontend-engineer (Phase A…)
  → animation-engineer
  → performance-engineer
```

**Next action after approval:** Phase A — scaffold folders + `SimulatorShell` composed with trading-engine canvas/playback.

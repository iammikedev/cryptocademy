# Trend and EMA

Trend identification and Exponential Moving Average (EMA) as educational overlay.

## Trend (definition)

A **trend** is the general direction of price over a observable period:

| Trend | Structure (see market-structure) | EMA context (typical teaching) |
|-------|----------------------------------|--------------------------------|
| Uptrend | HH and HL | Price above rising EMA |
| Downtrend | LH and LL | Price below falling EMA |
| Sideways | Overlapping swings | Price crossing EMA frequently |

Trend is always assessed in **timeframe context** — a 1h uptrend can exist inside a 4h downtrend.

## EMA (Exponential Moving Average)

An **EMA** weights recent prices more heavily than a simple moving average (SMA), reacting faster to new data.

Common periods taught in crypto education:

| Period | Typical use (educational) |
|--------|---------------------------|
| 9 / 12 | Short-term momentum |
| 21 | Swing trading context |
| 50 | Medium-term bias |
| 200 | Long-term bias ("macro" on lower TF charts) |

## How EMA is used in lessons (conceptual)

- **Trend filter** — Prefer long bias when price above EMA; short below
- **Dynamic support/resistance** — Pullbacks to EMA in trending conditions
- **Crossovers** — Fast EMA crossing slow EMA as momentum shift **signal** (lagging)

EMAs are **lagging indicators** — derived from past prices.

## EMA vs structure

Structure (swing-based) is discrete; EMA is continuous. Lessons may combine:

1. Identify trend via HH/HL
2. Confirm with price relative to EMA
3. Note when they diverge (early reversal warning)

## Multi-timeframe analysis (MTF)

Higher timeframe EMA bias filtering lower timeframe entries — common pedagogical pattern:

- 4h trend up (price above 50 EMA)
- 1h pullback to demand / OB
- Entry on 1h structure shift

Document timeframe explicitly in UI when demonstrating.

## Visual guidelines

- EMA line: distinguish from VWAP ([volume-vwap.md](./volume-vwap.md)) — consider `--primary` or dedicated token
- Avoid cluttering chart with many EMAs — max 2–3 in demos

## Relationship to other topics

- [market-structure.md](./market-structure.md)
- [support-resistance.md](./support-resistance.md)
- [risk-management.md](./risk-management.md) — Trend filter affects setup selection

## Disclaimer

EMA settings and rules vary; not predictive. Educational content only.

# Market Structure

Foundation for reading price action through swing highs and lows.

## Swing points

A **swing high** is a peak where price is higher than neighboring bars on both sides. A **swing low** is a trough lower than neighbors.

Swing points define local structure and are identified over a chosen lookback (conceptual — implementation varies).

## Terminology

| Term | Abbreviation | Definition |
|------|--------------|------------|
| Higher high | HH | Swing high above prior swing high |
| Higher low | HL | Swing low above prior swing low |
| Lower high | LH | Swing high below prior swing high |
| Lower low | LL | Swing low below prior swing low |

## Trend structure (simplified)

**Uptrend:** Series of HH and HL — buyers create rising peaks and rising troughs.

**Downtrend:** Series of LH and LL — sellers create falling peaks and falling troughs.

**Range / consolidation:** Swing points overlap without clear HH/HL or LH/LL progression.

## Internal vs external structure

- **External structure** — Larger swing points on higher timeframe context
- **Internal structure** — Smaller swings within a leg; used for entries and finer BOS

Lessons should specify which timeframe context applies when labeling structure.

## Range

When price oscillates between defined support and resistance without trend progression. Characterized by repeated failed breaks and overlapping swings.

## Relationship to other topics

- [bos-choch.md](./bos-choch.md) — Structure breaks and shifts
- [liquidity.md](./liquidity.md) — Liquidity often rests beyond swing points
- [support-resistance.md](./support-resistance.md) — Horizontal bounds of ranges

## Educational notes

Structure is **descriptive** — it describes what price has done, not a guarantee of future movement. Multiple valid swing interpretations can exist based on lookback parameters.

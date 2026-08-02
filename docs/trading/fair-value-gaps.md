# Fair Value Gaps (FVG)

Imbalance zones between consecutive candles — also called **imbalance** or **inefficiency** in some curricula.

## Definition

A **fair value gap** forms when three consecutive candles create a **gap** between the wick of candle 1 and the wick of candle 3, with candle 2 being the impulsive middle candle.

Price is said to have moved too fast to trade through intermediate prices, leaving an inefficiency.

## Bullish FVG

Gap between:

- High of candle 1 (first)
- Low of candle 3 (third)

Middle candle is strong bullish displacement. Zone sits **below** current price after formation.

## Bearish FVG

Gap between:

- Low of candle 1
- High of candle 3

Middle candle is strong bearish displacement. Zone sits **above** current price after formation.

## Partial vs full fill

| State | Meaning (educational) |
|-------|----------------------|
| Untouched | Price has not revisited gap |
| Partial fill | Price entered gap but did not traverse fully |
| Full fill | Gap fully traded through |

Lessons use fill states to discuss reaction or continuation.

## Inversion

An **inversion** occurs when a gap that acted as support fails (or vice versa), flipping its role after full fill and break.

## Visual representation

- Rectangle between gap boundaries
- Token: `--chart-fvg` (includes alpha)
- Label: "FVG" or "Imbalance" — pick one term per lesson for consistency

## Distinction from order blocks

FVG emphasizes **wick-to-wick gap**; order blocks emphasize **last opposing candle**. See [order-blocks.md](./order-blocks.md).

## Relationship to other topics

- [market-structure.md](./market-structure.md) — Displacement legs create FVGs
- [support-resistance.md](./support-resistance.md) — Gap edges may act as levels

## Disclaimer

FVG identification rules vary by educator (wick vs body, minimum gap size). Document lesson-specific rules when demonstrating examples.

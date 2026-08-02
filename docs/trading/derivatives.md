# Derivatives Metrics

Introductory concepts for crypto perpetual futures context — funding rate and open interest.

## Perpetual futures (context)

**Perpetuals** are derivative contracts without expiry that track spot price via **funding rate** mechanisms. Common in crypto education when discussing sentiment and leverage.

This platform explains concepts visually — no live trading integration.

## Funding rate

The **funding rate** is a periodic payment between long and short positions to anchor perpetual price to spot.

| Sign | Typical interpretation (educational) |
|------|--------------------------------------|
| Positive | Longs pay shorts; perpetual trading above spot; bullish crowding |
| Negative | Shorts pay longs; perpetual below spot; bearish crowding |

**Extreme positive funding** may be taught as crowded long risk (potential for long squeeze). **Extreme negative** — crowded short risk.

### Funding interval

Exchanges settle funding every 1h, 4h, or 8h depending on market. Lessons should state interval when showing examples.

## Open interest (OI)

**Open interest** is the total number of outstanding derivative contracts not yet closed.

| OI + Price | Common teaching narrative (simplified) |
|------------|----------------------------------------|
| OI up, price up | New longs entering |
| OI up, price down | New shorts entering |
| OI down, price up | Short covering (squeeze?) |
| OI down, price down | Long liquidation |

Narratives are **heuristic**, not definitive.

## OI vs volume

- **Volume** — Contracts traded in period (activity)
- **Open interest** — Stock of open positions (exposure)

Both may appear in advanced lesson panels — see [volume-vwap.md](./volume-vwap.md).

## Liquidations

**Liquidation** occurs when losses erode margin; forced position close. Crowded leverage + move against position → cascade.

Taught alongside funding/OI extremes in crypto-specific modules.

## Relationship to spot lessons

Spot chart structure lessons ([market-structure.md](./market-structure.md)) remain primary. Derivatives metrics add **context layer** for crypto-native audience.

## Data disclaimer

Funding and OI values are exchange-specific and change rapidly. Demo data should be labeled as illustrative.

## Disclaimer

Not trading advice. Leverage carries substantial risk of loss.

# Volume and VWAP

Volume analysis and Volume Weighted Average Price for educational chart panels.

## Volume

**Volume** is the quantity of an asset traded in a period. On charts, displayed as histogram bars below price.

### Interpretation (educational)

| Observation | Common teaching |
|-------------|-----------------|
| High volume on breakout | Participation confirms move |
| Low volume on breakout | Weak move, possible fakeout |
| Volume spike on wick | Potential climax / stop run |
| Declining volume in trend | Waning momentum |

Volume alone does not confirm direction — context with structure matters.

### Color convention

Platform tokens:

- Bullish period bar: `--chart-up` (often at reduced opacity)
- Bearish period bar: `--chart-down`
- Generic: `--chart-volume`

Align bar color with candle direction for the period.

## VWAP

**VWAP (Volume Weighted Average Price)** is the average price weighted by volume over a session or defined anchor.

```
VWAP = Σ (Price × Volume) / Σ Volume
```

### Session VWAP

Resets at session open (equities: market open; crypto: often UTC midnight or exchange-specific — state anchor in lessons).

### Uses taught

| Use | Description |
|-----|-------------|
| Intraday bias | Price above VWAP → bullish intraday bias (simplified) |
| Mean reversion | Price stretched from VWAP may revert |
| Institutional reference | Traders watching average fill price |

VWAP is **intraday** in classic use; crypto 24/7 markets require explicit reset rules in content.

## VWAP vs EMA

| VWAP | EMA |
|------|-----|
| Volume-weighted | Price-only weighted |
| Typically session-anchored | Rolling period |
| Token: `--chart-vwap` | Often `--primary` or dedicated |

Do not conflate in legend labels.

## Volume profile (intro)

**Volume profile** shows volume at price levels (horizontal histogram). Advanced topic — future lesson module. Distinct from time-based volume bars.

## Relationship to other topics

- [market-structure.md](./market-structure.md) — Volume at structure breaks
- [liquidity.md](./liquidity.md) — Spikes at sweeps
- [derivatives.md](./derivatives.md) — OI distinct from spot volume

## Disclaimer

Volume data varies by exchange aggregation. Educational charts should cite data source or use synthetic demos.

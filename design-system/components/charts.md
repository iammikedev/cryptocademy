# Charts — Visual Language

Educational chart UI. Indicator math lives in code features — not in this doc. Domain concepts: `docs/trading/`.

## Canvas

```
.chart-shell → background: var(--chart-bg); border; radius-lg
Grid → --chart-grid
Crosshair → --chart-crosshair
```

## Series & overlays

| Element | Token | Notes |
|---------|-------|-------|
| Bullish candle | `--chart-up` | Body + wick |
| Bearish candle | `--chart-down` | |
| Doji / flat | `--chart-neutral` | |
| Volume | `--chart-volume` or up/down at 0.5 opacity | |
| EMA | `--chart-ema` | 1.5px stroke |
| VWAP | `--chart-vwap` | |
| Trend line | `--chart-trend` | |
| Support | `--chart-support` | Dashed optional |
| Resistance | `--chart-resistance` | |
| Liquidity zone | `--chart-liquidity` | Fill + border |
| Order block | `--chart-ob` | |
| Fair value gap | `--chart-fvg` | |
| Risk box | `--chart-risk` | |
| Entry marker | `--chart-entry` | Dot + label |
| Stop marker | `--chart-stop` | |
| Target marker | `--chart-target` | |

## Layout regions

Toolbar · Price panel · Volume (~20–25%) · Education timeline scrubber

## Rules

1. Same stroke weights and label typography across overlays  
2. Zones always have border or label (a11y)  
3. OHLC tooltip: mono + popover surface  
4. No glow on candles  
5. Reduced motion: skip draw animations  

## Loading / empty / error

See [states.md](./states.md).

# Charts

UI semantics for trading charts and educational overlays. **Not** implementation code for indicators.

## Color tokens

From `app/globals.css`:

| Token | Semantic |
|-------|----------|
| `--chart-up` | Bullish candle body, upward impulse |
| `--chart-down` | Bearish candle body, downward impulse |
| `--chart-neutral` | Doji, ranging, unchanged |
| `--chart-volume` | Volume histogram bars |
| `--chart-vwap` | VWAP line overlay |
| `--chart-fvg` | Fair value gap zone fill |
| `--chart-ob` | Order block zone fill |

Use Tailwind: `fill-chart-up`, `stroke-chart-vwap`, etc.

## Chart layout regions

```
┌─────────────────────────────────────────────┐
│ Toolbar (tools, timeframe, symbol)          │
├─────────────────────────────────────────────┤
│                                             │
│  Price panel (candles, overlays)            │
│                                             │
├─────────────────────────────────────────────┤
│  Volume panel (optional)                    │
├─────────────────────────────────────────────┤
│  Timeline / scrubber (education mode)       │
└─────────────────────────────────────────────┘
```

## Toolbar

- Ghost icon buttons for tools
- Timeframe as `ToggleGroup` or segmented control
- Symbol display: `font-mono tabular-nums`

## Overlays (education)

Overlays illustrate concepts from [docs/trading/](../../docs/trading/):

| Concept | Visual | Token |
|---------|--------|-------|
| Fair value gap | Semi-transparent rectangle | `--chart-fvg` |
| Order block | Zone band | `--chart-ob` |
| BOS / CHOCH | Horizontal level + label | `--chart-neutral` line + text |
| Support / resistance | Dashed horizontal | muted foreground |
| EMA trend | Line overlay | `--primary` or dedicated token (future) |

Zones are **annotative** — pair fill with border or label for accessibility.

## Crosshair and tooltip

- Crosshair lines: low contrast (`border-muted-foreground/30`)
- OHLC tooltip: `font-mono text-xs`, bg `popover`
- Do not rely on color alone — include direction word ("Up", "Down")

## Volume sub-panel

- Height ~20–25% of total chart area
- Bars colored by candle direction using `--chart-up` / `--chart-down` at reduced opacity
- VWAP line on price panel uses `--chart-vwap`

## Loading and empty states

- Skeleton: pulsing bars mimicking candle layout
- Empty: icon + "Select a symbol" message
- Error: retry button + muted error copy

## Interaction

- Pan/zoom on client component only
- Keyboard: optional shortcuts documented in feature README
- Reduced motion: disable animated zoom transitions

## Accessibility limitations

Full chart canvas may not be fully screen-reader accessible. Provide:

- Textual summary of current lesson step
- Data table alternative for key points (future)
- `aria-label` on chart container describing purpose

## Related domain docs

- [fair-value-gaps.md](../../docs/trading/fair-value-gaps.md)
- [order-blocks.md](../../docs/trading/order-blocks.md)
- [bos-choch.md](../../docs/trading/bos-choch.md)
- [volume-vwap.md](../../docs/trading/volume-vwap.md)

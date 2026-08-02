# Build Trading Chart

## Goal

Implement an educational OHLCV or line chart for visualizing price action — supports timeframe label, crosshair/tooltip, and clearly marked simulated data.

## Constraints

- Feature module e.g. `features/charts/` or nested under lesson feature
- Label all data as **simulated or historical sample** — never imply live feed unless integrated
- Validate OHLCV shape with Zod; handle empty and single-point series
- Prefer canvas/SVG approach that performs with 500+ candles; throttle hover updates
- Accessible: data table fallback or sr-only summary of visible range
- Color-blind safe: up/down not green/red alone — add icons or patterns
- Consult `trading-domain-expert` for OHLCV semantics
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Chart renders sample fixture without external API
- [ ] Tooltip/crosshair shows O/H/L/C/V with formatted numbers
- [ ] Timeframe selector (if present) updates chart via typed props or query key
- [ ] Table or text alternative available for screen readers
- [ ] No layout shift on load (reserved aspect ratio)
- [ ] Unit tests for data normalization helpers
- [ ] Educational disclaimer visible when showing price data

---
name: trading-visualization
description: Builds trading chart UI with overlays (BOS, FVG, OB) for education — presentation only, no trading logic. Use when implementing chart overlays, market structure visuals, or SMC annotations; triggers include "BOS", "FVG", "order block", "chart overlay", "market structure".
---

# Trading Visualization

## Purpose

Render trading education visuals — candlesticks, structure labels, and overlay annotations (Break of Structure, Fair Value Gap, Order Block) as UI layers. Domain definitions live in `docs/trading/`; this skill covers presentation only.

## When to use

- Chart overlays for lessons or simulators
- Annotating market structure on historical data
- User mentions: "BOS", "FVG", "OB", "order block", "fair value gap", "break of structure", "SMC", "ICT"

## Thinking process

1. **Read domain docs first**: `docs/trading/overlays.md`, `docs/trading/glossary.md` — use canonical terms and colors.
2. Separate data model (provided by feature/API) from render layer (SVG/canvas/HTML).
3. Overlays are read-only in education mode unless simulator skill applies interaction.
4. Coordinate system: map price/time to pixel space via chart library adapter.
5. Layer order: candles → zones (FVG/OB) → structure lines (BOS) → labels → crosshair.

## Implementation steps

1. Read overlay specs in `docs/trading/` for each annotation type.
2. Define types in `types/trading/overlays.ts`:

```ts
type OverlayType = "bos" | "fvg" | "ob";
interface OverlayBase { id: string; type: OverlayType; startTime: number; endTime: number; /* ... */ }
```

3. Create render components in `features/trading-chart/components/overlays/`:
   - `bos-marker.tsx` — horizontal/vertical structure break indicator
   - `fvg-zone.tsx` — semi-transparent rectangle between wicks
   - `order-block-zone.tsx` — highlighted zone with label
4. Accept normalized props (price levels, timestamps) — no indicator calculation in UI.
5. Use chart adapter hook `useChartCoordinates()` to convert domain → pixels.
6. Style via design-system trading tokens in `design-system/tokens/trading.css`.
7. Toggle visibility via legend/checkboxes; persist prefs in Zustand or localStorage.
8. Tooltips: shadcn `Tooltip` with glossary excerpt from docs.
9. Storybook: fixtures from `docs/trading/examples/` sample data.
10. A11y: text alternatives for overlays in a side panel list.

## Best practices

- **UI only**: Never implement signal generation or financial advice logic.
- Use consistent colors per overlay type across app (document in design-system).
- Keep overlays performant: memoize paths; virtualize off-screen annotations.
- Labels must not obscure critical price action; offset or collapse on zoom.
- Include disclaimer copy for educational context where overlays appear.
- Test with mock data fixtures, not live market feeds, in Storybook/tests.

## Output format

```
## Visualization: [Overlay set name]

**Domain refs**
- docs/trading/[files consulted]

**Components**
| Overlay | Component | Visual |
|---------|-----------|--------|
| BOS     | ...       | ...    |

**Data contract**
```ts
// input shape
```

**Layer order**
1. ...

**Files**
- [list]

**Disclaimer**
- [educational copy location]
```

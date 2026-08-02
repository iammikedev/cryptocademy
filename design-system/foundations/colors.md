# Colors

Semantic color system and chart-specific tokens from `app/globals.css`.

## Semantic UI colors

Light mode (`:root`) and dark mode (`.dark`) define paired tokens:

| Token | Purpose |
|-------|---------|
| `--background` / `--foreground` | Page canvas and default text |
| `--card` / `--card-foreground` | Elevated surfaces |
| `--popover` / `--popover-foreground` | Dropdowns, tooltips |
| `--primary` / `--primary-foreground` | Primary actions, links |
| `--secondary` / `--secondary-foreground` | Secondary buttons, chips |
| `--muted` / `--muted-foreground` | Subtle backgrounds, helper text |
| `--accent` / `--accent-foreground` | Highlights, success-adjacent UI |
| `--destructive` / `--destructive-foreground` | Errors, delete actions |
| `--border` | Default borders |
| `--input` | Input borders |
| `--ring` | Focus rings |

All use **oklch** for perceptually uniform shifts between light and dark themes.

## Tailwind mapping

`@theme inline` exposes tokens as Tailwind colors:

```html
<div class="bg-background text-foreground border-border">
<button class="bg-primary text-primary-foreground">
<p class="text-muted-foreground">
```

## Chart / trading semantic colors

Dedicated tokens for market visualization:

| Token | Purpose | Tailwind |
|-------|---------|----------|
| `--chart-up` | Bullish candle, upward move | `text-chart-up`, `fill-chart-up` |
| `--chart-down` | Bearish candle, downward move | `text-chart-down` |
| `--chart-neutral` | Range, unchanged | `text-chart-neutral` |
| `--chart-volume` | Volume bars | `fill-chart-volume` |
| `--chart-vwap` | VWAP line | `stroke-chart-vwap` |
| `--chart-fvg` | Fair value gap fill (with alpha) | `fill-chart-fvg` |
| `--chart-ob` | Order block fill (with alpha) | `fill-chart-ob` |

**Rules:**

- Never hardcode `#22c55e` or exchange-specific greens — use tokens
- Bull/bear semantics follow `--chart-up` / `--chart-down`, not `--accent` / `--destructive`
- UI destructive actions use `--destructive`; chart bearish color uses `--chart-down`

## Contrast requirements

- Body text on `--background`: maintain clear contrast (≈4.5:1+)
- Large text and UI components: 3:1 minimum
- Chart zone fills are decorative — pair with borders or labels for meaning

## Adding new chart tokens

1. Add to `:root` and verify in `.dark`
2. Map in `@theme inline`
3. Document in [components/charts.md](../components/charts.md)
4. Update [docs/trading/](../docs/trading/) if tied to a domain concept

## Color usage examples

| Context | Tokens |
|---------|--------|
| Lesson callout (info) | `bg-muted border-border` |
| Lesson callout (warning) | `bg-destructive/10 border-destructive/30 text-destructive` |
| Bullish annotation | `text-chart-up` |
| Bearish annotation | `text-chart-down` |
| VWAP legend | `text-chart-vwap` |

# Typography

Professional type scale for education and data-dense trading UI.

## Families

| Token | Stack | Use |
|-------|-------|-----|
| `--font-sans` | Geist Sans, system | UI, lessons, marketing |
| `--font-mono` | Geist Mono, system | Prices, OHLC, code, IDs |

Loaded in `app/layout.tsx` via `next/font` → `--font-geist-sans` / `--font-geist-mono`.

## Scale

| Role | Token / class | Size | Weight | Tracking | Line height | Usage |
|------|---------------|------|--------|----------|-------------|-------|
| Display XXL | `--text-display-xxl` / `.type-display-xxl` | 72 → clamp | 700 | -0.03em | 1.05 | Brand hero only |
| Display XL | `--text-display-xl` / `.type-display-xl` | 60 → clamp | 700 | -0.03em | 1.05 | Section heroes |
| Heading 1 | `--text-h1` / `.type-h1` | 36 → clamp | 700 | -0.02em | 1.2 | Page title |
| Heading 2 | `--text-h2` / `.type-h2` | 30 → clamp | 600 | -0.02em | 1.2 | Section |
| Heading 3 | `--text-h3` / `.type-h3` | 24 → clamp | 600 | -0.02em | 1.2 | Subsection |
| Heading 4 | `--text-h4` / `.type-h4` | 20 | 600 | -0.02em | 1.2 | Card titles |
| Body Large | `--text-body-lg` / `.type-body-lg` | 18 | 400 | 0 | 1.6 | Lead paragraphs |
| Body | `--text-body` / `.type-body` | 16 | 400 | 0 | 1.6 | Lesson prose |
| Body Small | `--text-body-sm` / `.type-body-sm` | 14 | 400 | 0 | 1.5 | Secondary copy |
| Caption | `--text-caption` / `.type-caption` | 12 | 500 | 0 | 1.4 | Meta, timestamps |
| Overline | `--text-overline` / `.type-overline` | 11 | 600 | 0.08em | 1.4 | Section labels (uppercase) |
| Button | `--text-button` | 14 | 500 | 0 | 1 | Button labels |
| Label | `--text-label` / `.type-label` | 13 | 500 | 0.01em | 1.4 | Form labels |
| Code | `--text-code` / `.type-code` | 14 | 400 | 0 | 1.5 | Inline / block code |
| Data | `.type-data` | inherits | 400–500 | 0 | — | `font-mono tabular-nums` |

## Responsive scaling

Display and H1–H3 use `clamp()` in `.type-*` utilities so mobile stays controlled and desktop expressive. Chart axis labels stay `text-xs` at all breakpoints (density).

| Element | Mobile | Desktop |
|---------|--------|---------|
| Display XXL | ~40px | 72px |
| H1 | ~28px | 36px |
| Body | 16px | 16px |
| Chart labels | 12px | 12px |

## Weight usage

| Weight | Token | Use |
|--------|-------|-----|
| 400 | `--weight-normal` | Body |
| 500 | `--weight-medium` | Labels, nav, buttons |
| 600 | `--weight-semibold` | Headings H2–H4 |
| 700 | `--weight-bold` | Display, H1, critical callouts |

## Color pairing

| Element | Color |
|---------|-------|
| Primary text | `text-foreground` / `--text-primary` |
| Secondary | `--text-secondary` / `text-muted-foreground` |
| Muted | `--text-muted` |
| On primary | `text-primary-foreground` |
| Destructive | `text-destructive` |
| Bullish data | `text-chart-up` |
| Bearish data | `text-chart-down` |

## Prose (lessons)

- `leading-7` or `.type-body` for long-form
- Max measure: `--content-max` (42rem) — see [container.md](./container.md)
- Links: `text-primary underline-offset-4 hover:underline`
- Inline code: `.type-code` + `bg-muted px-1.5 py-0.5 rounded-sm`

## Tabular numbers

Always on live prices and numeric columns:

```tsx
<span className="type-data text-sm">42,350.50</span>
```

## Accessibility

- Minimum 16px for long-form lesson body on mobile
- Do not convey state by weight alone
- Maintain heading order (no skipped levels)

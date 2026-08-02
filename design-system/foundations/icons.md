# Icons

## Standard

- **Library:** Lucide React (`lucide-react`)
- **Style:** Outline only
- **ViewBox:** 24×24
- **Stroke:** 1.5–2 (Lucide default)
- **Corners:** Rounded (Lucide default)

## Sizes

| Context | Class | px |
|---------|-------|----|
| Inline with body | `size-4` | 16 |
| Buttons / nav | `size-4` | 16 |
| Section empty | `size-6`–`size-8` | 24–32 |
| Hero decorative | `size-10`+ | rare |

## Rules

1. SVG only — no icon fonts, no emoji as UI icons
2. `aria-hidden` when decorative next to visible text
3. Icon-only controls require `aria-label`
4. Color via `currentColor` / Tailwind text classes
5. Market direction: pair icon with text; do not use color alone
6. Do not invent custom icons when Lucide has an equivalent

## Common mappings

| Meaning | Icon idea |
|---------|-----------|
| Lessons | `BookOpen` |
| Chart | `CandlestickChart` / `LineChart` |
| Risk | `Shield` |
| Journal | `NotebookPen` |
| Settings | `Settings` |
| Search | `Search` |
| Bullish | `TrendingUp` |
| Bearish | `TrendingDown` |
| Locked | `Lock` |
| Completed | `CheckCircle2` |

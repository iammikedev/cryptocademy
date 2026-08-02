# Cards

Surface component for lessons, concept summaries, and chart side panels.

## Anatomy

```
┌─────────────────────────────────┐
│ CardHeader (optional)           │
│  CardTitle                      │
│  CardDescription                │
├─────────────────────────────────┤
│ CardContent                     │
│                                 │
├─────────────────────────────────┤
│ CardFooter (optional)           │
└─────────────────────────────────┘
```

shadcn structure in `components/ui/card.tsx`.

## Base styles

- Background: `bg-card text-card-foreground`
- Border: `border border-border`
- Radius: `rounded-lg` (`--radius-lg`)
- Shadow: `shadow-sm` (light mode) — see [elevation.md](../foundations/elevation.md)

## Variants (conceptual)

| Variant | Use |
|---------|-----|
| Default | General content |
| Interactive | `hover:shadow-md transition-shadow cursor-pointer` — lesson links |
| Chart panel | `shadow-none` or border-only — dense dark layouts |
| Callout | Left border accent: `border-l-4 border-l-primary` |

## Content patterns

### Lesson card (catalog)

- Title: `text-lg font-semibold`
- Description: `text-sm text-muted-foreground line-clamp-2`
- Meta: topic tags as `Badge` components

### Concept callout (in-lesson)

- Title + short definition
- Optional link to glossary
- Bull/bear examples use `--chart-up` / `--chart-down` text accents

### Chart legend card

- Monospace figures for price levels
- Compact padding: `p-3` or `p-4`
- No heavy shadow — sits adjacent to chart

## Spacing

| Region | Padding |
|--------|---------|
| Header | `p-6 pb-0` or `flex flex-col gap-1.5 p-6` |
| Content | `p-6 pt-0` |
| Compact | `p-4` throughout |

## Accessibility

- Interactive cards: render as `<a>` or `<button>` with full card click target, or keep click on heading only (prefer explicit link)
- Headings use semantic `h*` via `CardTitle`

## Do not

- Nest cards more than two levels deep
- Use cards for full-page layout — use grid + sections instead

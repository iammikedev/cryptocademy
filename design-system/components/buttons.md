# Buttons

Primitive: `components/ui/button.tsx`.

## Variants

| Variant | Visual | Use |
|---------|--------|-----|
| `default` (Primary) | `--primary` fill | Main CTA |
| `secondary` | `--secondary` fill | Secondary action |
| `outline` | Border `--input` | Tertiary / cancel-adjacent |
| `ghost` | Transparent → hover wash | Toolbars, subtle |
| `destructive` | `--destructive` | Delete, reset |
| `link` | Text primary + underline | Inline |

## Sizes

| Size | Height | Use |
|------|--------|-----|
| `sm` | 32px | Dense toolbars |
| `default` | 36px | Forms, dialogs |
| `lg` | 40px | Emphasized CTA |
| `icon` | 36×36 | Icon-only |

## Types (compose)

| Type | Pattern |
|------|---------|
| Icon button | `size="icon"` + Lucide + `aria-label` |
| Floating action | `size="lg"` + `shadow-floating` + fixed position |
| Loading | Keep width; spinner; `disabled` + `aria-busy` |

## States

| State | Behavior |
|-------|----------|
| Default | Base variant |
| Hover | `primary/90` or wash; `--duration-fast` |
| Pressed | Slight translateY or brightness |
| Focus | `ring-2 ring-ring` |
| Disabled | opacity 50%, no pointer |
| Loading | spinner replaces label / leading icon |

## Motion

```
transition: colors var(--duration-fast) var(--ease-standard)
```

No spring/bounce on trading actions.

## Accessibility

Native `<button>` or `asChild` with focusable child. Visible focus. Loading announces `aria-busy`.

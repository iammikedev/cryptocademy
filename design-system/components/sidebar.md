# Sidebar

## Behavior

| Mode | Width | Content |
|------|-------|---------|
| Expanded | `--sidebar-width` (256px) | Icons + labels + section labels |
| Collapsed | `--sidebar-width-collapsed` (64px) | Icons only; tooltips on hover |

Animate width with `--duration-moderate` + `--ease-standard`.

## Anatomy

```
Brand / collapse control
Section label (overline)
  Item (icon + label + optional progress)
  Item nested
Section label
  …
```

## Items

- Padding `px-3 py-2`; radius `md`
- Active: `bg-sidebar-accent text-sidebar-accent-foreground`
- Hover: wash
- Nested: indent `--space-4` or tree chevron
- Progress: thin bar or circular indicator at end

## Material

`bg-sidebar border-r border-sidebar-border`

## Accessibility

- `nav` landmark
- Collapse button labeled
- Tooltips when collapsed
- Focus order follows visual order

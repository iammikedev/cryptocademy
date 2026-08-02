# Dropdowns

Select: `components/ui/select.tsx`. Menu/Popover: add Radix Dropdown Menu / Popover when needed.

## Spec

| Property | Value |
|----------|-------|
| Surface | `--popover` |
| Motion | Fade + Y 4px, `--duration-normal`, ease-out |
| Keyboard | Arrows, Enter, Escape, typeahead |
| Searchable | Combobox pattern for long lists |
| Elevation | `--elevation-medium` + border |

## Rules

- Max height with scroll
- Active item highlighted
- Disabled items `aria-disabled`
- Align with trigger; flip on collision

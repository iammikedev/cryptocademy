# Grid & Layout

## Breakpoints

| Name | Min width | Token | Layout intent |
|------|-----------|-------|---------------|
| Mobile | 0 | — | Single column, drawer nav |
| `sm` | 640px | `--bp-sm` | Large phones |
| `md` | 768px | `--bp-md` | Tablet — sidebar optional |
| `lg` | 1024px | `--bp-lg` | Desktop shell |
| `xl` | 1280px | `--bp-xl` | Wide desktop |
| `2xl` | 1536px | `--bp-2xl` | Max standard |
| Ultra-wide | 1920px | `--bp-uw` | Constrain content; avoid stretch |

## Width tokens

| Token | Value | Use |
|-------|-------|-----|
| `--sidebar-width` | 256px | Expanded sidebar |
| `--sidebar-width-collapsed` | 64px | Icon rail |
| `--header-height` | 56px | Top nav |
| `--container-sm` | 640px | Narrow forms |
| `--container-md` | 768px | Article |
| `--container-lg` | 1024px | Standard page |
| `--container-xl` | 1152px | Dashboards |
| `--container-2xl` | 1280px | Max app content |
| `--content-max` | 42rem | Lesson prose measure |
| `--card-min` / `--card-max` | 16–24rem | Card grid tracks |

## App shell

```
┌─────────────────────────────────────────────┐
│ Header (glass-nav, full width)              │
├──────────┬──────────────────────────────────┤
│ Sidebar  │ Main (minmax(0,1fr))             │
│ 256 / 64 │ padding + optional right panel   │
└──────────┴──────────────────────────────────┘
```

```html
<div class="grid min-h-dvh md:grid-cols-[var(--sidebar-width)_1fr]">
```

## Card catalogs

```html
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
```

## Learn layout (chart + notes)

```html
<div class="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] gap-6">
```

## Safe areas

Pad fixed chrome with `--safe-top` / `--safe-bottom` on notched devices and foldables.

## Rules

- `minmax(0, 1fr)` on fluid columns to prevent overflow
- `min-h-0` on scrollable grid children
- No horizontal scrolling at any breakpoint
- Ultra-wide: center `--container-2xl`, do not stretch charts edge-to-edge endlessly

# Grid

Grid layouts for dashboards, lesson indexes, and multi-panel chart views.

## Standard grids

### Card catalog (lessons, topics)

```html
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
```

### Two-column learn layout

```html
<div class="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] gap-6">
  <!-- chart -->
  <!-- lesson notes -->
</div>
```

### Chart dashboard (future)

```html
<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4">
  <div class="xl:col-span-8">Main chart</div>
  <div class="xl:col-span-4">Structure panel</div>
</div>
```

## App shell grid

```
┌─────────────────────────────────────────┐
│ header (full width)                      │
├──────────┬──────────────────────────────┤
│ sidebar  │ main                          │
│ 280px    │ 1fr                           │
│          │                               │
└──────────┴──────────────────────────────┘
```

```html
<div class="grid grid-cols-1 md:grid-cols-[240px_1fr] min-h-screen">
```

Sidebar width: 240px (compact) or 280px (comfortable). Use `minmax(0, 1fr)` on main to prevent overflow.

## Alignment

- `items-start` for uneven card heights in catalogs
- `items-stretch` for equal-height cards when content allows
- Chart cells: `min-h-0` on flex/grid children to allow scroll

## Gap consistency

Match [spacing.md](./spacing.md):

- Dense panels: `gap-2` or `gap-4`
- Content sections: `gap-6`
- Page sections: `gap-8` or `gap-12`

## Subgrid (future)

When browser support is confirmed for target audience, nested card headers may use CSS subgrid. Until then, explicit row heights or flex alignment.

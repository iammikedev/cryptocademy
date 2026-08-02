# Sidebar

Persistent navigation for the learn app and chart modules.

## Dimensions

| Property | Value |
|----------|-------|
| Width (expanded) | 240–280px |
| Width (collapsed) | 56–64px (icon rail) |
| Item height | 36–40px |

## Anatomy

```
┌──────────────────┐
│ Logo / collapse  │
├──────────────────┤
│ NavSection       │
│  NavItem (active)│
│  NavItem         │
├──────────────────┤
│ NavSection       │
│  ...             │
└──────────────────┘
```

## Nav item states

| State | Style |
|-------|-------|
| Default | `text-muted-foreground hover:bg-muted hover:text-foreground` |
| Active | `bg-accent text-accent-foreground font-medium` |
| Disabled | `opacity-50 pointer-events-none` |

Radius: `rounded-md` on items; padding `px-3 py-2`.

## Collapse behavior

- Toggle stores preference in Zustand or localStorage
- Collapsed: icons only + `Tooltip` on hover for labels
- Transition width: `var(--duration-normal)` — respect reduced motion

## Scroll

Long lesson catalogs scroll inside sidebar:

```html
<nav class="flex-1 overflow-y-auto px-2 py-4">
```

Independent from main content scroll.

## Responsive

| Viewport | Behavior |
|----------|----------|
| `< md` | Hidden; replaced by Sheet drawer |
| `≥ md` | Visible persistent column |

## Parallel routes integration

Sidebar may be a `@sidebar` parallel slot — see [architecture/rendering.md](../../architecture/rendering.md).

## Accessibility

- `<nav aria-label="Lesson navigation">`
- Active item: `aria-current="page"`
- Collapse button: `aria-expanded`, `aria-controls`

## Content grouping

Use section labels:

```html
<p class="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
  Market Structure
</p>
```

Link labels to [docs/trading/](../../docs/trading/) topic groupings.

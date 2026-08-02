# Top Navigation

## Anatomy

```
[Logo] [Breadcrumb] ——— [Search] [Theme] [Notifications] [Profile]
```

## Specs

| Element | Behavior |
|---------|----------|
| Logo | Wordmark or mark; links home; brand-readable |
| Breadcrumb | `type-caption` / small; truncate middle on mobile |
| Search | `⌘K` affordance optional; expands on focus |
| Profile | Avatar button → menu |
| Theme | Not exposed in product shell (ADR-006 dark-only); reserve slot for future marketing surfaces |
| Notifications | Icon + unread dot; opens popover |

## Material

`.glass-nav` + `h-[var(--header-height)]` + `z-sticky` + bottom border.

## Responsive

- Mobile: hamburger → sidebar sheet; hide breadcrumb or collapse to current
- Desktop: full row

## Motion

Sticky reveal optional; icon hover wash `--duration-fast`.

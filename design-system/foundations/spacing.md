# Spacing

Spacing creates rhythm between chart panels, lesson content, and navigation chrome.

## Scale (Tailwind defaults)

Use Tailwind spacing utilities aligned to a 4px base grid:

| Token | Value | Typical use |
|-------|-------|-------------|
| `0` | 0 | Reset |
| `0.5` | 2px | Hairline gaps |
| `1` | 4px | Icon-text gap |
| `2` | 8px | Compact padding |
| `3` | 12px | Input padding |
| `4` | 16px | Card padding (mobile) |
| `6` | 24px | Section gap |
| `8` | 32px | Card padding (desktop) |
| `12` | 48px | Section margin |
| `16` | 64px | Hero spacing |

## Application rules

### Dense UI (charts, toolbars)

- Prefer `gap-2` (8px) between toolbar controls
- Chart panel padding: `p-2` to `p-4` depending on viewport
- Minimum touch target: 44×44px (use `p-2` + icon size 20)

### Content UI (lessons)

- Prose blocks: `space-y-4` or `space-y-6`
- Headings: `mt-8 mb-4` for h2, `mt-6 mb-3` for h3
- Max readable line length controlled by [container](./container.md), not padding alone

### Layout shells

- Sidebar item padding: `px-3 py-2`
- Header height: `h-14` (56px) or `h-16` (64px)
- Main content inset: `px-4 md:px-6 lg:px-8`

## Stack vs inline

| Pattern | Utility |
|---------|---------|
| Vertical sections | `flex flex-col gap-6` |
| Toolbar row | `flex items-center gap-2` |
| Form field group | `space-y-2` |
| Grid of cards | `grid gap-4 md:gap-6` |

## Do not

- Use arbitrary pixel values (`p-[13px]`) unless matching chart pixel alignment
- Mix unrelated spacing scales in the same component
- Collapse spacing below 4px for interactive targets

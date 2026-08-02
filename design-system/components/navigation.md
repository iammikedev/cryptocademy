# Navigation

Primary navigation patterns for marketing and learn app shells.

## Regions

| Region | Component home | Purpose |
|--------|----------------|---------|
| Top header | `components/layout/` | Logo, global nav, theme toggle |
| Sidebar | [sidebar.md](./sidebar.md) | Lesson catalog, modules |
| Breadcrumbs | `components/shared/` | Deep lesson hierarchy |
| Tabs | shadcn `Tabs` | In-page section switch (chart views) |
| Footer | `components/layout/` | Links, legal (marketing) |

## Header

- Height: `h-14` or `h-16`
- Background: `bg-background/95 backdrop-blur` when sticky
- Border: `border-b border-border`
- z-index: `z-10`

### Nav links

- Default: `text-muted-foreground hover:text-foreground`
- Active: `text-foreground font-medium`
- Use Next.js `<Link>` for client navigation

## Breadcrumbs

```
Learn / Market Structure / Break of Structure
```

- Separator: `/` or chevron icon (`aria-hidden`)
- Current page: `aria-current="page"`
- Mobile: collapse middle segments into menu if needed

## Tabs (chart modules)

Use for switching views within one route (e.g. Structure | Liquidity | Volume):

```tsx
<Tabs defaultValue="structure">
  <TabsList>
    <TabsTrigger value="structure">Structure</TabsTrigger>
  </TabsList>
</Tabs>
```

Prefer URL searchParams or parallel routes for shareable chart views when state should be bookmarkable.

## Mobile navigation

- Hamburger opens `Sheet` (shadcn) containing sidebar nav
- Focus trap inside sheet; restore focus on close

## Keyboard

- Skip link: "Skip to main content" as first focusable element
- Tab order: header → main → footer
- Arrow keys within `TabsList` (Radix handles)

## Active state detection

Use `usePathname()` for client nav highlighting. Server layouts can pass `segment` prop to nav components.

## Related

- [sidebar.md](./sidebar.md)

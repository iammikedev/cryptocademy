# Build Sidebar

## Goal

Implement an app sidebar for navigation between lessons, tools, dashboard, and settings — collapsible on desktop, drawer/sheet on mobile.

## Constraints

- Shared layout component: `components/layout/app-sidebar.tsx` or feature `features/navigation/`
- shadcn `Sheet` or custom drawer for mobile; persistent aside for lg+
- Active route highlighting via Next.js `usePathname` (client component)
- Nav items config-driven (array of `{ href, label, icon }`) — no hardcoded JSX duplication
- `aria-current="page"` on active link; skip link to main content in parent layout
- Icons from lucide-react with decorative `aria-hidden` when label present
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Collapse toggle keyboard accessible with `aria-expanded`
- [ ] Mobile: sidebar doesn't block content when closed
- [ ] Focus trap in mobile drawer only while open
- [ ] Active state visible in light/dark themes
- [ ] Nav config typed and exported for tests
- [ ] Storybook story for expanded/collapsed/mobile
- [ ] No hydration mismatch on active route

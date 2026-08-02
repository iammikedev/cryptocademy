# Design System — Crypto Futures Academy

Visual language and component guidelines for every surface of the platform.

**Source of truth for tokens:** [`app/globals.css`](../app/globals.css)  
**Brand:** Crypto Futures Academy  
**Tagline:** Trade With Probability. Protect Capital. Master Yourself.

## Start here

| Doc | Purpose |
|-----|---------|
| [philosophy.md](./philosophy.md) | Why the system looks and feels this way |
| [principles.md](./principles.md) | Non-negotiable design rules |
| [inventory.md](./inventory.md) | Complete component inventory |
| [architecture.md](./architecture.md) | CSS architecture & folder structure |
| [naming.md](./naming.md) | Naming conventions |
| [accessibility.md](./accessibility.md) | WCAG AA rules for implementers |

## Foundations

| Doc | Topic |
|-----|-------|
| [foundations/colors.md](./foundations/colors.md) | Semantic, glass, elevation, chart colors |
| [foundations/typography.md](./foundations/typography.md) | Full type scale |
| [foundations/spacing.md](./foundations/spacing.md) | 8-point spacing system |
| [foundations/border-radius.md](./foundations/border-radius.md) | Radius tokens |
| [foundations/elevation.md](./foundations/elevation.md) | Shadows & z-index |
| [foundations/glass.md](./foundations/glass.md) | Glassmorphism patterns |
| [foundations/grid.md](./foundations/grid.md) | Layout grids |
| [foundations/container.md](./foundations/container.md) | Content width |
| [foundations/responsive.md](./foundations/responsive.md) | Breakpoints & device rules |
| [foundations/icons.md](./foundations/icons.md) | Lucide / SVG icon style |
| [foundations/dark-mode.md](./foundations/dark-mode.md) | Theme switching |

## Tokens

| Doc | Topic |
|-----|-------|
| [tokens/animation.md](./tokens/animation.md) | Duration, easing, transitions |
| [tokens/motion-patterns.md](./tokens/motion-patterns.md) | Page, micro, scroll, cursor motion |
| [lib/motion.ts](../lib/motion.ts) | Typed Motion constants for React |

## Components

| Doc | Topic |
|-----|-------|
| [components/buttons.md](./components/buttons.md) | Button system |
| [components/forms.md](./components/forms.md) | Inputs & validation |
| [components/cards.md](./components/cards.md) | Domain card types |
| [components/badges.md](./components/badges.md) | Status & market badges |
| [components/tables.md](./components/tables.md) | Premium data tables |
| [components/navigation.md](./components/navigation.md) | Top nav |
| [components/sidebar.md](./components/sidebar.md) | Collapsible sidebar |
| [components/modals.md](./components/modals.md) | Dialogs & overlays |
| [components/tooltips.md](./components/tooltips.md) | Tooltips |
| [components/dropdowns.md](./components/dropdowns.md) | Menus & selects |
| [components/notifications.md](./components/notifications.md) | Toasts |
| [components/charts.md](./components/charts.md) | Chart visual language |
| [components/states.md](./components/states.md) | Loading, empty, error |

## Patterns & examples

| Path | Purpose |
|------|---------|
| [patterns/README.md](./patterns/README.md) | Composite UI patterns |
| [examples/](./examples/) | React usage examples |
| [showcase/](../app/(system)/design-system/) | Live component gallery |

## Principles (summary)

1. **Semantic tokens** — Use `--primary`, `--muted`, never raw hex in components
2. **Chart semantics** — Market colors use `--chart-*`, not UI success/danger alone
3. **Dark-first product** — Product shell is `.dark` (ADR-006); light `:root` tokens stay complete for docs
4. **Reduced motion** — Honor `prefers-reduced-motion`; durations zero out in CSS
5. **shadcn ownership** — Primitives live in `components/ui/`; composites in `shared/` or `features/`

## Related

- [docs/animation-system.md](../docs/animation-system.md)
- [architecture/decision-records.md](../architecture/decision-records.md)
- [AGENTS.md](../AGENTS.md)

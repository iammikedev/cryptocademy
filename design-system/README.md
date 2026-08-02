# Design System

Visual language and component guidelines for the crypto trading education platform.

**Source of truth for tokens:** `app/globals.css`

## Structure

### Foundations

| Doc | Topic |
|-----|-------|
| [spacing.md](./foundations/spacing.md) | Spacing scale and layout rhythm |
| [typography.md](./foundations/typography.md) | Type scale, fonts, weights |
| [border-radius.md](./foundations/border-radius.md) | Radius tokens |
| [elevation.md](./foundations/elevation.md) | Shadows and depth |
| [colors.md](./foundations/colors.md) | Semantic and chart colors |
| [dark-mode.md](./foundations/dark-mode.md) | Theme switching |
| [responsive.md](./foundations/responsive.md) | Breakpoints |
| [grid.md](./foundations/grid.md) | Grid layouts |
| [container.md](./foundations/container.md) | Content width constraints |
| [icons.md](./foundations/icons.md) | Lucide icon usage |

### Tokens

| Doc | Topic |
|-----|-------|
| [animation.md](./tokens/animation.md) | Durations, easing, transitions |

### Components

| Doc | Topic |
|-----|-------|
| [buttons.md](./components/buttons.md) | Button variants |
| [cards.md](./components/cards.md) | Card layouts |
| [forms.md](./components/forms.md) | Inputs, selects, validation |
| [navigation.md](./components/navigation.md) | Nav patterns |
| [sidebar.md](./components/sidebar.md) | Sidebar chrome |
| [charts.md](./components/charts.md) | Chart UI semantics |

### Patterns

| Doc | Topic |
|-----|-------|
| [patterns/README.md](./patterns/README.md) | Composite UI patterns |

## Principles

1. **Semantic tokens** — Use `--primary`, `--muted`, not raw hex in components
2. **Chart semantics** — Trading colors use `--chart-up`, `--chart-down`, etc.
3. **Readable contrast** — text and interactive elements remain legible in light/dark
4. **Reduced motion** — Honor `prefers-reduced-motion`; tokens zero out in globals.css
5. **shadcn alignment** — `components/ui/` implements these specs

## Related

- [docs/animation-system.md](../docs/animation-system.md)
- [architecture/decision-records.md](../architecture/decision-records.md) (ADR-004, ADR-005)

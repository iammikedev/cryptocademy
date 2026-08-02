# Naming Conventions

Aligned with [`.cursor/rules/naming.mdc`](../.cursor/rules/naming.mdc) and design-system specifics.

## Files

| Kind | Pattern | Example |
|------|---------|---------|
| Doc | `kebab-case.md` | `border-radius.md` |
| Component | `kebab-case.tsx` | `lesson-card.tsx` |
| Hook | `use-*.ts` | `use-reduced-motion-safe.ts` |
| Token module | `motion.ts`, `utils.ts` | `lib/motion.ts` |
| Spec doc | match component plural | `buttons.md`, `cards.md` |

## Components

| Kind | Export | File |
|------|--------|------|
| Primitive | `Button` | `button.tsx` |
| Composite | `LessonCard` | `lesson-card.tsx` |
| Layout | `AppShell`, `DashboardShell` | `app-shell.tsx` |
| Variant helper | `buttonVariants` | co-located with component |

## Tokens (CSS)

| Category | Prefix | Example |
|----------|--------|---------|
| Surface | — / `--background-*` | `--background-secondary` |
| Text | `--text-*` | `--text-muted` |
| Feedback | `--success`, `--warning` | `--danger` |
| Chart | `--chart-*` | `--chart-fvg` |
| Badge | `--badge-*` | `--badge-long` |
| Motion | `--duration-*`, `--ease-*` | `--duration-fast` |
| Space | `--space-*` | `--space-4` |
| Radius | `--radius-*` | `--radius-lg` |
| Elevation | `--elevation-*` | `--elevation-floating` |
| Z-index | `--z-*` | `--z-toast` |
| Layout | `--sidebar-*`, `--container-*` | `--header-height` |

## TypeScript motion constants

```ts
DURATION.fast   // mirrors --duration-fast
EASE.out        // mirrors --ease-out
SPRING.snappy   // Motion spring presets
```

Use `SCREAMING_SNAKE` only for true constants; grouped objects for related config.

## CVA variant names

Use product language:

```
variant: default | secondary | outline | ghost | destructive | success
size: sm | default | lg | icon
density: compact | default | comfortable
```

Domain badge variants: `beginner | intermediate | advanced | completed | locked | progress | bullish | bearish | long | short | profit | loss`

## Classes

| Kind | Pattern |
|------|---------|
| Utility in globals | `.glass`, `.type-h1`, `.skeleton` |
| Data attributes | `data-slot="card"` (shadcn) |
| State | `data-state="open"`, `aria-busy` |

## Do not

- Prefix interfaces with `I`
- Name files `helpers.ts`, `stuff.tsx`
- Invent parallel token names (`--color-primary-500` vs `--primary`)

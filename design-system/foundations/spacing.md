# Spacing

8-point spacing system with half-steps for dense UI. Tokens in `app/globals.css` as `--space-*`.

## Scale

| Token | px | Rem | Primary use |
|-------|----|-----|-------------|
| `--space-1` | 4 | 0.25 | Icon–label gaps, hairline padding |
| `--space-2` | 8 | 0.5 | Compact control gaps, dense toolbars |
| `--space-3` | 12 | 0.75 | Input padding Y, tight stacks |
| `--space-4` | 16 | 1 | Default component padding, card gaps (mobile) |
| `--space-5` | 20 | 1.25 | Comfortable control padding |
| `--space-6` | 24 | 1.5 | Card padding, section internal gaps |
| `--space-8` | 32 | 2 | Desktop card padding, form section gaps |
| `--space-10` | 40 | 2.5 | Between related page blocks |
| `--space-12` | 48 | 3 | Section spacing |
| `--space-14` | 56 | 3.5 | Header height alignment, large stacks |
| `--space-16` | 64 | 4 | Major section breaks |
| `--space-20` | 80 | 5 | Page region separation |
| `--space-24` | 96 | 6 | Marketing / lesson chapter breaks |
| `--space-30` | 120 | 7.5 | Hero vertical rhythm |
| `--space-40` | 160 | 10 | Rare cinematic spacing |

Tailwind equivalents: `p-1` (4) … `p-40` (160). Prefer Tailwind utilities; tokens document intent.

## Where to use what

| Context | Spacing |
|---------|---------|
| Icon + text in button | `gap-2` (8) |
| Form field stack | `space-y-2` (8) label→input; `space-y-4`/`6` between fields |
| Card body | `p-4` mobile → `p-6`/`p-8` desktop |
| Chart toolbar | `gap-1`–`gap-2`, `p-2` |
| Lesson prose blocks | `space-y-4`–`space-y-6` |
| Dashboard widget grid | `gap-4 md:gap-6` |
| Page sections | `py-12`–`py-20` |
| Sidebar items | `px-3 py-2` |

## Density modes

| Mode | Base unit | Example |
|------|-----------|---------|
| Dense | 4–8px | Chart chrome, tables |
| Standard | 12–16px | Forms, cards |
| Comfortable | 24–32px | Lessons, empty states |

## Layout shells

| Element | Value |
|---------|-------|
| Header height | `--header-height` (56px) |
| Main inset | `px-4 md:px-6 lg:px-8` |
| Safe areas | `--safe-top/right/bottom/left` |

## Rules

- No arbitrary pixels (`p-[13px]`) unless chart pixel alignment requires it
- Do not mix unrelated scales inside one component
- Interactive targets: keep ≥44px hit area even if visual padding is compact

# Colors

Complete semantic color system. **Source:** `app/globals.css`.

## Philosophy

Cool slate-blue canvas (hue ~255). Steel primary for actions. Teal accent for probability/progress. Chart up/down reserved for market semantics. Never purple-default or neon casino palettes.

## Surface tokens

| Token | Purpose |
|-------|---------|
| `--background` | Page canvas |
| `--background-secondary` | Alternate bands, recessed wells |
| `--card` | Elevated panel |
| `--card-hover` | Interactive card hover |
| `--card-foreground` | Text on card |
| `--popover` | Dropdown / menu surface |
| `--sidebar` | Sidebar chrome |
| `--sidebar-border` / `--sidebar-accent` | Sidebar structure |
| `--nav` | Top nav glass fill |
| `--modal` | Dialog surface |
| `--overlay` | Scrim behind modals |
| `--tooltip` / `--tooltip-foreground` | Tooltip |
| `--code` / `--code-foreground` | Code blocks |
| `--input-bg` | Field fill |
| `--chart-bg` | Chart canvas |
| `--scrollbar` / `--scrollbar-hover` | Scrollbars |

## Brand & interactive

| Token | Purpose |
|-------|---------|
| `--primary` / `--primary-foreground` | Primary actions, key links |
| `--secondary` / `--secondary-foreground` | Secondary actions |
| `--muted` / `--muted-foreground` | Subtle fills, helper text |
| `--accent` / `--accent-foreground` | Highlights, progress emphasis |
| `--destructive` / `--destructive-foreground` | Delete, irreversible UI danger |
| `--ring` | Focus ring |
| `--selection` | Text selection highlight |

## Text hierarchy

| Token | Purpose |
|-------|---------|
| `--text-primary` | Primary copy (alias of strong foreground) |
| `--text-secondary` | Supporting copy |
| `--text-muted` | Meta, timestamps, hints |
| `--text-disabled` | Disabled labels |

Prefer Tailwind `text-foreground` / `text-muted-foreground` for common cases; use `--text-*` when needing explicit hierarchy outside shadcn pairs.

## Feedback

| Token | Purpose |
|-------|---------|
| `--success` | Saved, completed, positive system state |
| `--warning` | Caution, approaching limit |
| `--info` | Neutral informational |
| `--danger` | Critical system error (pairs with destructive) |

## Lines & chrome

| Token | Purpose |
|-------|---------|
| `--border` | Default borders |
| `--border-strong` | Emphasized separation |
| `--divider` | Hairline list dividers |
| `--input` | Input border |
| `--grid-line` | Layout / table grids |
| `--disabled` / `--disabled-foreground` | Disabled surfaces |

## Overlays & glass

| Token | Purpose |
|-------|---------|
| `--hover-overlay` | Hover wash |
| `--press-overlay` | Pressed wash |
| `--focus-overlay` | Focus wash |
| `--glass-bg` / `--glass-bg-strong` | Glass fills |
| `--glass-border` | Glass edge |
| `--glass-blur` / `--glass-blur-strong` | Backdrop blur |
| `--glass-saturate` | Backdrop saturation |

## Transparency scale

`--alpha-2` … `--alpha-88` for composing translucent layers consistently.

## Gradients

| Token | Use |
|-------|-----|
| `--gradient-brand` | Rare brand moments |
| `--gradient-accent` | Progress / success moments |
| `--gradient-surface` | Subtle page depth |
| `--gradient-fade` | Scroll fade edges |
| `--gradient-hero` | Marketing / academy hero atmosphere |

## Chart semantics

| Token | Meaning |
|-------|---------|
| `--chart-up` | Bullish candle / impulse |
| `--chart-down` | Bearish candle / impulse |
| `--chart-neutral` | Doji / range |
| `--chart-volume` | Volume bars |
| `--chart-ema` | EMA line |
| `--chart-vwap` | VWAP |
| `--chart-trend` | Trend line |
| `--chart-support` / `--chart-resistance` | S/R |
| `--chart-liquidity` | Liquidity pools |
| `--chart-ob` | Order block |
| `--chart-fvg` | Fair value gap |
| `--chart-risk` | Risk box fill |
| `--chart-entry` / `--chart-stop` / `--chart-target` | Trade markers |
| `--chart-grid` / `--chart-crosshair` | Chart chrome |

## Domain badges

`--badge-beginner` … `--badge-loss` — see [badges.md](../components/badges.md).

## Elevation colors

`--elevation-subtle` … `--elevation-chart` — full shadow stacks; see [elevation.md](./elevation.md).

## Rules

1. Market direction → `--chart-*` / `--badge-*`, not `--success` alone  
2. UI delete → `--destructive`  
3. Always define both light (`:root`) and dark (`.dark`)  
4. Add `@theme inline` mapping when a Tailwind class is needed  

## Tailwind examples

```html
<div class="bg-background text-foreground border-border">
<div class="bg-card hover:bg-card-hover">
<span class="text-chart-up font-mono tabular-nums">+2.4%</span>
<div class="bg-sidebar border-sidebar-border">
```

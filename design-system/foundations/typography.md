# Typography

Type system for educational content and data-dense chart UI.

## Font families

Defined in `app/globals.css` via `@theme inline`:

| Token | Stack |
|-------|-------|
| `--font-sans` | Geist Sans, ui-sans-serif, system-ui, sans-serif |
| `--font-mono` | Geist Mono, ui-monospace, monospace |

Applied on `body`:

```css
font-family: var(--font-sans);
```

Use `font-mono` for prices, timestamps, order book rows, and code snippets.

## Type scale

| Role | Classes | Size / line-height |
|------|---------|-------------------|
| Display | `text-4xl md:text-5xl font-bold tracking-tight` | Hero lesson titles |
| H1 | `text-3xl font-bold tracking-tight` | Page title |
| H2 | `text-2xl font-semibold tracking-tight` | Section |
| H3 | `text-xl font-semibold` | Subsection |
| Body | `text-base leading-7` | Lesson prose |
| Small | `text-sm leading-6` | Captions, metadata |
| XS | `text-xs leading-5` | Chart axis labels, badges |
| Data | `text-sm font-mono tabular-nums` | OHLC, prices |

## Tabular numbers

Always use `tabular-nums` on numeric data so columns align during live updates:

```html
<span class="font-mono tabular-nums">42,350.00</span>
```

## Prose (lessons)

- Line height `leading-7` (1.75) for body text
- Limit heading jumps — one level at a time
- Links: `text-primary underline-offset-4 hover:underline`
- Code inline: `font-mono text-sm bg-muted px-1.5 py-0.5 rounded`

## Weight usage

| Weight | Use |
|--------|-----|
| `font-normal` (400) | Body |
| `font-medium` (500) | Labels, nav items |
| `font-semibold` (600) | Headings, emphasis |
| `font-bold` (700) | Display, key callouts |

## Color pairing

| Element | Color token |
|---------|-------------|
| Primary text | `text-foreground` |
| Secondary | `text-muted-foreground` |
| On primary button | `text-primary-foreground` |
| Destructive | `text-destructive` |
| Chart labels | `text-muted-foreground` |

## Accessibility

- Minimum 16px (`text-base`) for long-form lesson body on mobile
- Do not rely on font weight alone for state — pair with color or icon

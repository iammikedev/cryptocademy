# Buttons

Button component specs aligned with shadcn/ui in `components/ui/button`.

## Variants

| Variant | Classes (conceptual) | Use |
|---------|---------------------|-----|
| `default` | `bg-primary text-primary-foreground` | Primary action |
| `secondary` | `bg-secondary text-secondary-foreground` | Secondary action |
| `outline` | `border border-input bg-background` | Tertiary, cancel-adjacent |
| `ghost` | Hover `bg-accent` | Toolbar icons, subtle actions |
| `destructive` | `bg-destructive text-destructive-foreground` | Delete, reset |
| `link` | `text-primary underline-offset-4` | Inline text actions |

Implemented via `class-variance-authority` (cva).

## Sizes

| Size | Height | Padding | Use |
|------|--------|---------|-----|
| `sm` | 32px | compact | Dense toolbars |
| `default` | 36px | standard | Forms, dialogs |
| `lg` | 40px | generous | Marketing CTAs |
| `icon` | square 36px | icon only | Chart tools |

## States

- **Hover:** Slight opacity or background shift (`hover:bg-primary/90`)
- **Focus:** `ring-2 ring-ring ring-offset-2` via `:focus-visible`
- **Disabled:** `disabled:opacity-50 disabled:pointer-events-none`
- **Loading:** Replace label with spinner; maintain width; `aria-busy`

## Chart toolbar buttons

- Use `variant="ghost"` + `size="icon"`
- Active tool: `bg-accent text-accent-foreground`
- Pair with Lucide icon + `sr-only` label or `aria-label`

## Composition

```tsx
<Button variant="default" size="default">
  Continue lesson
</Button>
```

Icon + text:

```tsx
<Button>
  <TrendingUp className="size-4" aria-hidden />
  View structure
</Button>
```

Use `asChild` with Radix Slot for link-styled navigation:

```tsx
<Button asChild variant="ghost">
  <Link href="/lessons">Lessons</Link>
</Button>
```

## Accessibility

- Native `<button>` or `asChild` with focusable child
- Visible focus ring (never `outline-none` without replacement)
- Loading state announces via `aria-busy`

## Motion

Hover transitions: `transition-colors duration-[var(--duration-fast)]`

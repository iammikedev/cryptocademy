# Dark Mode

Theme switching via `next-themes` and CSS variables in `app/globals.css`.

## Mechanism

1. `next-themes` toggles `.dark` class on `<html>`
2. `.dark { ... }` block overrides semantic tokens
3. Components use semantic tokens — no manual dark variants unless necessary

## Token overrides

Dark mode redefines all semantic UI tokens (`--background`, `--primary`, etc.) while **chart tokens** (`--chart-up`, `--chart-down`, etc.) remain shared across themes for consistent market semantics.

Verify chart overlays (`--chart-fvg`, `--chart-ob`) remain readable on dark chart backgrounds.

## Implementation pattern

```tsx
// Root layout — ThemeProvider (client)
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  {children}
</ThemeProvider>
```

Toggle component:

```tsx
<button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
```

## Defaults

| Setting | Value |
|---------|-------|
| Default | `system` (respect OS preference) |
| Attribute | `class` |
| Storage | localStorage via next-themes |

## Tailwind dark variant

Prefer semantic tokens (`bg-background`) over `dark:bg-gray-900`. Use `dark:` only when:

- Chart grid lines need theme-specific opacity
- Third-party embed lacks token support

## Images and charts

- Chart canvas background should use `--background` or `--card`
- Lesson diagrams: prefer SVG with `currentColor` or CSS variables
- Avoid pure `#000` — use `--background` oklch values

## Testing checklist

- [ ] Toggle persists across reload
- [ ] System preference respected on first visit
- [ ] Focus rings visible in both themes
- [ ] Chart zones readable in dark mode
- [ ] No flash of wrong theme (suppress with `suppressHydrationWarning` on html)

## Reduced motion

Dark mode is independent of motion preferences. Both are handled in `globals.css` — see [tokens/animation.md](../tokens/animation.md).

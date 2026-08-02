# Container

Content width constraints for readable lessons and centered marketing pages.

## Patterns

### Prose container (lessons)

Max width for reading comfort: **65–75 characters** (~640–768px).

```html
<article class="mx-auto w-full max-w-3xl px-4 md:px-6">
```

| Class | Max width |
|-------|-----------|
| `max-w-prose` | ~65ch (Tailwind prose) |
| `max-w-2xl` | 672px |
| `max-w-3xl` | 768px |
| `max-w-4xl` | 896px |

Use `max-w-3xl` for lesson body; wider for pages with inline diagrams.

### Full-bleed chart

Charts break out of prose container:

```html
<div class="mx-auto w-full max-w-7xl px-4">
  <div class="not-prose w-full"> <!-- chart --> </div>
</div>
```

### Marketing hero

```html
<div class="mx-auto max-w-6xl px-4 md:px-8">
```

## Horizontal padding

Standard page gutter: `px-4 md:px-6 lg:px-8`

Never flush content to viewport edge on mobile except intentional full-bleed charts.

## Vertical rhythm

- Page top padding below header: `pt-6 md:pt-8`
- Section spacing: `py-12 md:py-16` for marketing; `py-6` for app views

## Scroll regions

Sidebar and chart tool panels use internal scroll:

```html
<aside class="h-[calc(100vh-theme(spacing.16))] overflow-y-auto">
```

Adjust for actual header height token.

## Related

- [responsive.md](./responsive.md)
- [spacing.md](./spacing.md)

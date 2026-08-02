# Container

Content width constraints.

## Tokens

| Token | Max width | Use |
|-------|-----------|-----|
| `--container-sm` | 40rem | Auth, compact forms |
| `--container-md` | 48rem | Short articles |
| `--container-lg` | 64rem | Standard pages |
| `--container-xl` | 72rem | Dashboards |
| `--container-2xl` | 80rem | App max |
| `--content-max` | 42rem | Lesson prose only |

## Patterns

```html
<!-- Page -->
<div class="mx-auto w-full max-w-[var(--container-xl)] px-4 md:px-6 lg:px-8">

<!-- Prose -->
<article class="mx-auto max-w-[var(--content-max)] type-body">

<!-- Full-bleed chart -->
<section class="w-full px-0 md:px-4">
```

## Sidebar interaction

Main content width = viewport − sidebar. When sidebar collapses, main expands; containers still cap readability for prose but dashboards may go full remaining width.

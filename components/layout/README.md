# Layout Components

Application shell and structural layout.

## Purpose

Header, footer, sidebar chrome, page wrappers, and provider composition boundaries.

## Examples

- `SiteHeader`
- `LearnLayout`
- `ThemeProvider` wrapper (client)

## Rules

- Layouts compose `ui/` primitives
- Minimize client JS — only interactive chrome is `"use client"`
- See [architecture/rendering.md](../architecture/rendering.md)

## Related

- [design-system/components/navigation.md](../design-system/components/navigation.md)
- [design-system/components/sidebar.md](../design-system/components/sidebar.md)

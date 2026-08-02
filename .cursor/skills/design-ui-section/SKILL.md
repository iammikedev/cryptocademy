---
name: design-ui-section
description: Designs and implements UI sections using the project design system, shadcn/ui, and Tailwind v4. Use when building pages, sections, cards, forms, or layouts; when the user mentions design system, components, or UI polish.
---

# Design UI Section

## Purpose

Build cohesive, accessible UI sections that match the project's design system — not one-off styles. Sections should compose from existing tokens, primitives, and patterns in `design-system/`.

## When to use

- Adding or redesigning a page section (hero, stats row, lesson card grid, CTA band)
- Implementing Figma or spec-driven UI
- Extending the design system with a new composite component
- User mentions: "section", "layout", "design system", "shadcn", "Tailwind", "UI"

## Thinking process

1. **Read first**: `design-system/`, `architecture/frontend.md`, `.cursor/rules/` for tokens, spacing, typography, and component conventions.
2. **Inventory**: List existing components in `components/ui/` and `design-system/` that can be reused.
3. **Scope**: Section = presentational composition; business logic stays in `features/`.
4. **Responsive**: Mobile-first breakpoints; test dark mode via `next-themes`.
5. **Verify**: Matches design-system tokens and responsive breakpoints.

## Implementation steps

1. Identify the section type and reference similar sections in the codebase.
2. Pull design tokens from `design-system/tokens/` (colors, spacing, typography, radii).
3. Compose from shadcn/ui primitives (`Button`, `Card`, `Badge`, etc.) in `components/ui/`.
4. Create section component under `components/sections/` or feature-specific folder if tightly coupled.
5. Use `cn()` from `@/lib/utils` for class merging; CVA for variants when 2+ visual states exist.
6. Use Lucide icons via `lucide-react`; match icon size to design-system scale.
7. Add `"use client"` only when hooks, Motion, or browser APIs are required.
8. Export typed props; avoid `any`.
9. Verify dark/light tokens and mobile layout manually in the app.
10. Run `pnpm lint`, `pnpm typecheck`.

## Best practices

- Prefer composition over new base components; extend shadcn before inventing.
- Use semantic HTML (`section`, `nav`, `article`, `h1`–`h6`) with one `h1` per page.
- Keep sections stateless; lift data fetching to page or feature hooks.
- Match existing naming: PascalCase components, kebab-case files.
- Do not hardcode colors; use CSS variables from `app/globals.css`.
- Limit section files to ~150 lines; extract subcomponents when larger.

## Output format

Deliver:

```
## Section: [Name]

**Files created/modified**
- `components/sections/[name].tsx`
- `components/sections/[name].stories.tsx` (if new)

**Composition**
- Primitives used: [list]
- Tokens: [spacing, typography refs]

**Responsive behavior**
- [breakpoint notes]

**Follow-ups**
- [ ] Responsive + tokens verified
- [ ] Dark mode checked
```

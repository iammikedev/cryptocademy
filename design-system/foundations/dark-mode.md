# Dark Mode

## Product default (ADR-006)

The **product shell is dark-only**. `app/layout.tsx` applies `class="dark"` and `ThemeProvider` uses `forcedTheme="dark"`. There is no in-app theme toggle for the academy shell.

## Light tokens

`:root` light tokens remain complete in `app/globals.css` for:

- Storybook / documentation isolation
- Future marketing surfaces outside the product shell
- Contrast verification during token design

Do not expose a user-facing light toggle in the product app without superseding ADR-006.

## Implementation

```tsx
// components/providers.tsx
<ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
```

## Chart & glass

Dark surfaces use borders + glass for elevation. Shadows alone are insufficient on near-black canvases.

## Rules

- Always define both `:root` and `.dark` when adding tokens
- Avoid pure `#000` / `#fff`
- Selection, focus, and scrollbar tokens must remain visible on dark

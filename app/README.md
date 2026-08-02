# App (Next.js App Router)

Routes, layouts, and global styles.

## Purpose

Next.js 15 App Router entry point — defines URL structure, RSC pages, and providers.

## Current structure

```
app/
├── layout.tsx       # Root layout
├── page.tsx         # Home page
├── globals.css      # Design tokens (CSS variables)
└── (route groups)   # To be added
```

## Conventions

- Pages stay thin — import from `features/`
- Colocate `loading.tsx`, `error.tsx` with routes
- `globals.css` is source of truth for tokens — document in `design-system/`

## Related

- [architecture/rendering.md](../architecture/rendering.md)
- [architecture/data-flow.md](../architecture/data-flow.md)
- [app/globals.css](./globals.css)

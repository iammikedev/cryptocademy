# Public

Static assets served at the site root.

## Purpose

Files here are available at `/filename` without import.

## Typical contents

| Asset | Path example |
|-------|--------------|
| Favicon | `favicon.ico` |
| OG images | `og/` |
| Static illustrations | `images/` |
| Fonts (if not using next/font) | `fonts/` |

## Rules

- Optimize images before commit
- Prefer `next/image` for raster assets in components
- SVGs for icons/logos when possible

## Does not belong

- Generated build output
- Secrets or env files

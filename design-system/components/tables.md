# Tables

Premium data tables for journals, leaderboards, and lesson meta.

## Structure

```
Sticky header (bg-background/95 backdrop-blur, z-sticky)
Rows with divider (--divider)
Hover row: --hover-overlay / bg-muted/50
Numeric columns: type-data text-right
Status: Badge pills
```

## Features

| Feature | Behavior |
|---------|----------|
| Hover | Row wash `--duration-fast` |
| Sorting | Header button; aria-sort |
| Filtering | Toolbar above table; not inside header cells |
| Sticky header | `sticky top-0` within scroll container |
| Resizable columns | Optional; drag handle; persist in Zustand if needed |
| Status pills | Badge variants |

## Density

| Mode | Row height |
|------|------------|
| Compact | 36px |
| Default | 44px |
| Comfortable | 52px |

## Rules

- `min-w-0` + truncate for long text
- Never wrap mono prices mid-number
- Empty table → EmptyState component
- Loading → skeleton rows (3–5)

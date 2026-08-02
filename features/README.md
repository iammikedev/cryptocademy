# Features

Domain feature modules — self-contained units of business functionality.

## Purpose

Each feature owns a slice of the product (charts, lessons, glossary, watchlists, etc.) including components, hooks, stores, types, and utils specific to that domain.

## Structure

```
features/<name>/
├── README.md
├── components/
├── hooks/
├── stores/
├── types/
├── utils/
└── index.ts          # optional public API barrel
```

## Rules

- Features do **not** import from sibling features directly
- Share code via `shared/` or callbacks/events
- Feature Zustand stores stay inside the feature
- Route pages in `app/` should be thin — delegate here

## Planned features

| Feature | Description |
|---------|-------------|
| `chart` | Interactive chart, overlays, toolbar |
| `lessons` | Lesson content, navigation, progress |
| `glossary` | Trading term definitions |

## Related

- [architecture/folder-conventions.md](../architecture/folder-conventions.md)
- [docs/trading/](../docs/trading/)

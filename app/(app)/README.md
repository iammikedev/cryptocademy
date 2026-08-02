# App Group — `(app)`

Authenticated / product application routes.

## Purpose

Hold dashboards, lessons, charts, and simulator pages behind the product shell. Keep route files thin; implement UI in `features/`.

## Rules

- Prefer Server Components
- Compose features; do not put business logic in page files
- Shared product chrome lives in `components/layout/`

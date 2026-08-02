# Components

Shared presentation components used across the application.

## Subdirectories

| Folder | Purpose |
|--------|---------|
| [ui/](./ui/) | shadcn/ui primitives (Button, Card, Dialog…) |
| [layout/](./layout/) | App shell — header, footer, main layout |
| [shared/](./shared/) | Cross-feature composite widgets |

## Rules

- No feature-specific business logic — delegate to `features/`
- Prefer composition from `ui/` primitives
- Client components only when interactivity required

## Related

- [design-system/](../design-system/)
- [docs/coding-standards.md](../docs/coding-standards.md)

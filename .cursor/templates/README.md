# Templates

Scaffolds for features, components, and PRs. Copy and replace `{{PLACEHOLDER}}` tokens.

## Index

| Template | Use for |
|----------|---------|
| [feature-module.md](./feature-module.md) | New `features/<name>/` module |
| [component.md](./component.md) | React component file |
| [hook.md](./hook.md) | Custom React hook |
| [store.md](./store.md) | Zustand feature store |
| [api-route.md](./api-route.md) | Next.js App Router API handler |
| [story.md](./story.md) | Storybook stories |
| [pr-description.md](./pr-description.md) | Pull request body |

## Usage with agents

```
Scaffold features/position-size/ using .cursor/templates/feature-module.md
Replace FEATURE_SLUG=position-size, FEATURE_NAME=Position Size
```

## Placeholder convention

| Token | Example |
|-------|---------|
| `{{FEATURE_SLUG}}` | `position-size` |
| `{{FEATURE_PASCAL}}` | `PositionSize` |
| `{{COMPONENT_NAME}}` | `StatCard` |
| `{{ROUTE}}` | `dashboard` |

## Related

- [Agents](../agents/README.md)
- [Prompts](../prompts/README.md)
- [Context](../context/README.md)

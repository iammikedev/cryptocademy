# Icons

Icon system using [Lucide React](https://lucide.dev/).

## Defaults

| Property | Value |
|----------|-------|
| Library | `lucide-react` |
| Default size | `size={20}` or `className="size-5"` |
| Stroke | 2 (Lucide default) |
| Color | `currentColor` — inherits text color |

## Size scale

| Context | Size |
|---------|------|
| Inline with text | 16px (`size-4`) |
| Buttons, nav | 20px (`size-5`) |
| Empty states | 24px (`size-6`) |
| Hero / feature | 32–48px (`size-8` – `size-12`) |

## Usage

```tsx
import { TrendingUp } from 'lucide-react';

<TrendingUp className="size-5 text-chart-up" aria-hidden />
```

## Accessibility

| Case | Pattern |
|------|---------|
| Decorative | `aria-hidden="true"` |
| Meaningful standalone | `aria-label="Open settings"` on button wrapping icon |
| With visible text | Icon is decorative — `aria-hidden` |

Never use icon alone as only affordance without accessible name.

## Trading semantic icons (suggested)

| Concept | Icon | Notes |
|---------|------|-------|
| Bullish / up | `TrendingUp` | Pair with `--chart-up` color |
| Bearish / down | `TrendingDown` | Pair with `--chart-down` |
| Structure | `GitBranch` | BOS/CHOCH annotations |
| Liquidity | `Droplets` | Liquidity concepts |
| Volume | `BarChart3` | Volume panel |
| Settings | `Settings` | Chart settings |
| Lesson | `BookOpen` | Navigation |

Consistency matters more than perfect metaphor — document choices in feature README.

## Performance

`next.config.ts` includes:

```typescript
optimizePackageImports: ['lucide-react']
```

Import named icons only — never import entire library.

## Do not

- Mix icon libraries (Heroicons, Font Awesome) without ADR
- Use emoji as primary UI icons
- Scale icons with width/height that break stroke alignment (use `size-*` utilities)

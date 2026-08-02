# Examples

Runnable React patterns that mirror the design system.

| File | Purpose |
|------|---------|
| [interaction-patterns.tsx](./interaction-patterns.tsx) | FadeIn, modal/toast motion, interactive surface |
| Live gallery | [`/design-system`](../../app/(system)/design-system/page.tsx) via `DesignSystemGallery` |

## Usage

```tsx
import { FadeIn, InteractiveSurface } from "@/design-system/examples/interaction-patterns";
import { DURATION, EASE } from "@/lib/motion";
```

Prefer importing from `@/lib/motion` for timings and composing UI from `@/components/ui/*`.

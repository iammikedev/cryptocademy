# CSS Architecture & Folder Structure

How design tokens and UI code are organized so every future module reuses — never redefines — the system.

## Token cascade

```
app/globals.css          ← single source of truth (CSS variables)
        ↓
@theme inline            ← Tailwind v4 color/radius/shadow bridge
        ↓
components/ui/*          ← shadcn primitives (CVA + tokens)
        ↓
shared/components/*      ← cross-feature composites
        ↓
features/<name>/*        ← feature-specific UI
        ↓
app/**/page.tsx          ← thin route composition only
```

## CSS layers (mental model)

1. **Tokens** — `:root` / `.dark` custom properties
2. **Theme bridge** — `@theme inline` for Tailwind utilities
3. **Base** — body, selection, focus, scrollbar
4. **Utilities** — `.glass`, `.type-*`, `.skeleton`, `.chart-shell`
5. **Components** — Tailwind classes in TSX (preferred) or rare component CSS modules

Do **not** create parallel SCSS themes or CSS-in-JS theme objects that duplicate tokens.

## Folder structure

```
app/
  globals.css                 # All design tokens + base utilities
  (system)/design-system/     # Live gallery (dev/reference)
  layout.tsx                  # Fonts + dark default

design-system/
  philosophy.md
  principles.md
  inventory.md
  architecture.md             # this file
  naming.md
  accessibility.md
  foundations/                # Color, type, space, grid…
  tokens/                     # Animation specs
  components/                 # Component specs
  patterns/                   # Composite patterns
  examples/                   # Copy-paste React patterns

components/
  ui/                         # shadcn primitives ONLY
  layout/                     # App shells (Sidebar, Header)
  providers.tsx

shared/
  components/                 # Cross-feature composites
  hooks/

features/<name>/
  components/                 # Feature-only UI
  …

lib/
  utils.ts                    # cn()
  motion.ts                   # Typed duration/easing for Motion
```

## What goes where

| Concern | Location |
|---------|----------|
| New color token | `app/globals.css` + `foundations/colors.md` |
| New radius | `app/globals.css` + `foundations/border-radius.md` |
| Button variant | `components/ui/button.tsx` + `components/buttons.md` |
| Lesson card | `shared/components/` or `features/lessons/components/` |
| Chart overlay color | `--chart-*` in globals + `components/charts.md` |
| Motion duration | CSS var + `lib/motion.ts` + `tokens/animation.md` |

## Naming of CSS variables

```
--{category}-{role}-{modifier?}

--background
--text-muted
--chart-up
--duration-fast
--elevation-medium
--badge-bullish
--space-4
--z-modal
```

## Tailwind usage

Prefer utilities mapped through `@theme`:

```tsx
<div className="bg-card text-card-foreground border-border shadow-medium" />
<span className="text-chart-up font-mono tabular-nums" />
```

Use raw `var(--token)` only when no utility exists yet — then add the `@theme` mapping.

## Anti-patterns

```
❌ features/trading/styles/theme.css   // forked theme
❌ const GREEN = '#22c55e'             // hardcoded market color
❌ app/page.tsx with 200 lines of UI   // fat route
❌ components/ui/lesson-card.tsx       // domain ≠ primitive
❌ animate without reduced-motion      // a11y break
```

## Extension workflow

1. Propose token or component in PR / agent handoff
2. Add CSS variable to `:root` and `.dark`
3. Map in `@theme inline` if Tailwind utility needed
4. Update foundation or component doc
5. Implement primitive or composite
6. Add to [inventory.md](./inventory.md)
7. Run `pnpm lint` && `pnpm typecheck`

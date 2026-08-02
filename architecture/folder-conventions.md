# Folder Conventions

## Top-level layout

```
crypto/
├── app/                 # Next.js App Router
├── components/          # Shared UI, layout, cross-feature widgets
├── features/            # Domain feature modules
├── shared/              # Cross-feature shared code
├── lib/                 # App infrastructure utilities
├── hooks/               # App-level hooks
├── types/               # Global TypeScript types
├── utils/               # Pure functions
├── public/              # Static assets
├── tests/               # Test suites
├── stories/             # Storybook stories
├── scripts/             # Maintenance scripts
├── architecture/        # Architecture docs (this folder)
├── design-system/       # Design system docs
├── docs/                # Engineering + domain docs
└── .cursor/             # AI workspace configuration
```

## Path aliases

From `tsconfig.json`:

| Alias | Path |
|-------|------|
| `@/*` | Project root |
| `@/components/*` | `./components/*` |
| `@/features/*` | `./features/*` |
| `@/shared/*` | `./shared/*` |
| `@/lib/*` | `./lib/*` |
| `@/hooks/*` | `./hooks/*` |
| `@/types/*` | `./types/*` |
| `@/utils/*` | `./utils/*` |

Prefer aliases over deep relative imports (`../../../`).

## `app/` — routes and layouts

```
app/
├── layout.tsx           # Root layout (fonts, providers)
├── page.tsx             # Home
├── globals.css          # Design tokens (CSS variables)
├── (marketing)/         # Route group — no URL segment
├── (learn)/
│   ├── lessons/
│   │   └── [slug]/
│   └── @sidebar/         # Parallel route slot (future)
└── api/                 # Route handlers (future)
```

**Rules:**

- One `layout.tsx` per segment that shares chrome
- Colocate `loading.tsx`, `error.tsx`, `not-found.tsx` with routes
- Keep page files thin — delegate to `features/`

## `features/` — domain modules

```
features/
└── chart/
    ├── index.ts              # Public API barrel (optional)
    ├── components/
    ├── hooks/
    ├── stores/
    ├── types/
    ├── utils/
    └── README.md
```

**Rules:**

- Features must not import from sibling features directly — use `shared/` or events/callbacks
- Export only what other layers need via `index.ts` or explicit paths
- Feature-specific Zustand stores live inside the feature

## `components/` — shared presentation

```
components/
├── ui/                  # shadcn/ui primitives (Button, Card, Dialog…)
├── layout/              # Header, Footer, Shell, Sidebar chrome
└── shared/              # Cross-feature widgets (not feature-owned)
```

**Rules:**

- `ui/` — generic, design-system-aligned, no business logic
- `layout/` — app shell and navigation structure
- `shared/` — reusable composites used by 2+ features

## `shared/` — cross-cutting code

```
shared/
├── ui/                  # Shared composites (if not in components/)
├── lib/                 # Shared non-UI utilities
├── hooks/               # Shared hooks
├── types/               # Shared types
└── utils/               # Shared pure functions
```

Use when code is reused across features but is not app-global enough for root `lib/`.

## Naming conventions

| Kind | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `ChartToolbar.tsx` |
| Hooks | camelCase, `use` prefix | `useChartRange.ts` |
| Stores | camelCase, `useXStore` | `useChartUiStore.ts` |
| Utils | camelCase | `formatPrice.ts` |
| Types | PascalCase | `Candlestick.ts` |
| Constants | SCREAMING_SNAKE | `MAX_BARS` |
| Routes | kebab-case folders | `fair-value-gaps/` |

## File colocation

- Tests: `*.test.ts(x)` next to source, or under `tests/` for integration/E2E
- Stories: `*.stories.tsx` in `stories/` or next to component
- Types: prefer colocated `types.ts` in features; global types in `types/`

## What goes where — decision tree

```
Is it a Next.js route or layout?
  → app/

Is it owned by one domain (chart, lesson, glossary)?
  → features/<name>/

Is it a generic shadcn-style primitive?
  → components/ui/

Is it app shell (header, sidebar layout)?
  → components/layout/

Is it reused by 2+ features?
  → shared/ or components/shared/

Is it app-wide infra (query client, cn)?
  → lib/

Is it a global type or hook?
  → types/ or hooks/
```

## Documentation requirement

Every directory listed in the root README must maintain a `README.md` describing purpose, boundaries, and examples of what belongs there.

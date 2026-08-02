# Component Inventory

Complete inventory of reusable UI. Implement via `components/ui/` (primitives) and `shared/` or `features/` (domain composites).

## Primitives (`components/ui/`)

| Component | Status | Spec |
|-----------|--------|------|
| Button | ✅ | [buttons.md](./components/buttons.md) |
| Input | ✅ | [forms.md](./components/forms.md) |
| Textarea | ✅ | forms |
| Label | ✅ | forms |
| Checkbox | ✅ | forms |
| Switch | ✅ | forms |
| Select | ✅ | forms / [dropdowns.md](./components/dropdowns.md) |
| Slider | ✅ | forms |
| Badge | ✅ | [badges.md](./components/badges.md) |
| Card | ✅ | [cards.md](./components/cards.md) |
| Dialog | ✅ | [modals.md](./components/modals.md) |
| Alert Dialog | ✅ | modals |
| Tooltip | ✅ | [tooltips.md](./components/tooltips.md) |
| Tabs | ✅ | patterns |
| Separator | ✅ | — |
| Progress | ✅ | states |
| Scroll Area | ✅ | — |
| Accordion | 🔲 Add when needed | patterns |
| Dropdown Menu | 🔲 Add when needed | dropdowns |
| Popover | 🔲 Add when needed | dropdowns |
| Avatar | 🔲 Add when needed | navigation |
| Command / Combobox | 🔲 Future | dropdowns |
| Table | 🔲 Add when needed | [tables.md](./components/tables.md) |
| Toast / Sonner | 🔲 Add when needed | [notifications.md](./components/notifications.md) |
| Skeleton | CSS `.skeleton` | [states.md](./components/states.md) |

## Domain composites (build in `shared/` or feature)

| Component | Purpose | Spec |
|-----------|---------|------|
| LessonCard | Catalog entry with progress + difficulty | cards |
| StatisticCard | KPI tile (win rate, R-multiple) | cards |
| TradeCard | Simulated trade summary | cards |
| MarketCard | Symbol / session snapshot | cards |
| QuizCard | Question + choices | cards |
| SimulationCard | Scenario launcher | cards |
| DashboardCard | Widget shell | cards |
| JournalEntry | Trade journal row/form | forms / patterns |
| LessonProgress | Progress ring + label | states |
| AchievementBadge | Milestone badge | badges |
| SidebarItem | Nav item + nested + progress | sidebar |
| MarketWidget | Compact ticker | charts |
| StatisticsTile | Dense metric | cards |
| RiskCalculator | Position size UI | forms |
| Timeline | Lesson / trade timeline | motion-patterns |
| ChartCanvas | Candles + overlays shell | charts |
| EmptyState | Illustration + CTA | states |
| ErrorState | Calm recovery UI | states |
| LoadingCandles | Animated chart placeholder | states |
| ToastStack | Floating notifications | notifications |
| ThemeToggle | Light / dark | navigation |
| Breadcrumb | Path | navigation |
| SearchField | Global / filtered search | forms |

## Chart overlays (visual language only)

| Overlay | Token |
|---------|-------|
| Candlestick | `--chart-up` / `--chart-down` |
| Volume | `--chart-volume` |
| EMA | `--chart-ema` |
| VWAP | `--chart-vwap` |
| Trend line | `--chart-trend` |
| Support | `--chart-support` |
| Resistance | `--chart-resistance` |
| Liquidity zone | `--chart-liquidity` |
| Order block | `--chart-ob` |
| Fair value gap | `--chart-fvg` |
| Risk box | `--chart-risk` |
| Entry / Stop / Target markers | `--chart-entry` / `--chart-stop` / `--chart-target` |

## Layout shells

| Shell | Regions |
|-------|---------|
| AppShell | Sidebar + Header + Main |
| LessonShell | Chart + Notes + Progress |
| DashboardShell | Grid of DashboardCards |
| AuthShell | Centered narrow form (future) |

## Icon set

Lucide React only — outline, 24×24 viewBox, 1.5–2px stroke. See [icons.md](./foundations/icons.md).

## Ownership rule

```
Need a button?     → components/ui/button
Need a lesson card? → shared/components/lesson-card (or features/lessons/)
Need a new color?  → app/globals.css + foundations/colors.md
```

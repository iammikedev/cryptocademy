# Cards

Base: `components/ui/card.tsx`. Domain cards compose the base.

## Base recipe

```
bg-card border-border rounded-xl p-6 shadow-subtle
hover (interactive): bg-card-hover + optional elevation
```

## Domain types

| Card | Purpose | Contents |
|------|---------|----------|
| **LessonCard** | Catalog entry | Title, overline topic, difficulty badge, progress, duration, lock state |
| **StatisticCard** | KPI | Label, large mono value, delta (up/down tokens), spark optional |
| **TradeCard** | Simulated trade | Pair, side badge (long/short), entry/exit, R, PnL |
| **MarketCard** | Symbol snapshot | Symbol, last, change%, session tag |
| **QuizCard** | Question unit | Prompt, choices, feedback region |
| **SimulationCard** | Scenario launch | Scenario title, risk level, CTA Start |
| **DashboardCard** | Widget shell | Title + action slot + content; denser padding |

## Rules

- Interactive cards use `.surface-interactive` or equivalent
- Non-interactive cards: no hover lift
- One primary action per card
- Prices always `.type-data`
- Locked lessons: muted + lock icon; no misleading CTA

## Motion

Enter: opacity + Y 8px, stagger 50ms in grids. Hover: `--duration-fast`.

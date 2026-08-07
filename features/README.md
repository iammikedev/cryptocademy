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

## Modules

| Feature | Description | Status |
|---------|-------------|--------|
| `home` | Dashboard: next lesson, streak, goals, tips | Implemented |
| `academy` | Curriculum level map and unlock gates | Implemented |
| `liquidity` | Interactive liquidity academy (sweeps, EQH/EQL, quiz) | Implemented |
| `lessons` | Lesson player, quiz, interactives | Implemented (L1–L9 content) |
| `chart` | SVG candlestick chart, overlays, seeded candles | Implemented |
| `trading-engine` | Educational simulation engine (playback, scenarios, canvas) | Implemented |
| `candlestick-engine` | Production chart platform (Canvas, replay, drawings, indicators, SMC, lesson/quiz/sim APIs) | Implemented |
| `onboarding` | First-run pathing and risk pledge | Implemented |
| `glossary` | Trading term definitions | Implemented |
| `progress` | Gamification: XP, levels, streaks, 100+ achievements, challenges, discipline score, leaderboard, check-ins | Implemented |
| `risk-tools` | Position size + risk calculators | Implemented |
| `simulator` | Process-scored practice, checklist gate, scenarios | Implemented |
| `journal` | Trade/lesson reflections linked to sim | Implemented |
| `analytics` | Skill radar, process equity, revenge patterns | Implemented |
| `command-palette` | ⌘K jump to lessons/tools/scenarios | Implemented |
| `replay` | Historical candle scrub (hide future) | Implemented |
| `settings` | Modular prefs hub: appearance, learning, trading, simulator, a11y, privacy, export/import | Implemented |
| `saas` | Mock auth, plans, entitlements, sync scaffold | Scaffold (Phase 5) |
| `cms` | Local content authoring (Pro) | Scaffold (Phase 5) |
| `tutor` | Curriculum-bound canned Q&A (Pro) | Scaffold (Phase 5) |

## Related

- [architecture/crypto-futures-academy.md](../architecture/crypto-futures-academy.md)
- [architecture/folder-conventions.md](../architecture/folder-conventions.md)
- [docs/trading/](../docs/trading/)

# Prompt Library

Reusable build prompts for Cursor agents. Each prompt defines **Goal**, **Constraints**, and **Acceptance criteria**.

## Usage

```
Act as frontend-engineer (.cursor/agents/frontend-engineer.md).
Follow .cursor/prompts/build-calculator.md.
Read .cursor/context/do-not.md first.
Feature folder: features/calculators/position-size/
```

Default pipeline: `product-manager` → `software-architect` → `ui-architect` → `frontend-engineer` → `animation-engineer` → `performance-engineer`.

## Prompt index

| Prompt | Purpose |
|--------|---------|
| [build-hero.md](./build-hero.md) | Landing hero section |
| [build-dashboard.md](./build-dashboard.md) | Dashboard layout and widgets |
| [build-animated-timeline.md](./build-animated-timeline.md) | Animated event/step timeline |
| [build-trading-chart.md](./build-trading-chart.md) | OHLCV/line chart |
| [build-interactive-lesson.md](./build-interactive-lesson.md) | Multi-step lesson flow |
| [build-quiz.md](./build-quiz.md) | Quiz/checkpoint component |
| [build-calculator.md](./build-calculator.md) | Trading calculator |
| [build-sidebar.md](./build-sidebar.md) | App navigation sidebar |
| [build-layout.md](./build-layout.md) | App shell layout |
| [build-cards.md](./build-cards.md) | Reusable card variants |
| [build-modal.md](./build-modal.md) | Dialog/modal patterns |
| [build-simulation.md](./build-simulation.md) | Paper-trading simulation |
| [build-replay-engine.md](./build-replay-engine.md) | Market replay playback |

## Recommended agent pairings

| Prompt | Primary agents |
|--------|----------------|
| build-hero | ui-architect → frontend-engineer → animation-engineer |
| build-dashboard | software-architect → ui-architect → frontend-engineer → performance-engineer |
| build-trading-chart | trading-domain-expert → frontend-engineer → performance-engineer |
| build-calculator | trading-domain-expert → frontend-engineer |
| build-simulation | trading-domain-expert → frontend-engineer → animation-engineer |
| build-replay-engine | trading-domain-expert → animation-engineer → performance-engineer |

## Customizing prompts

Use `prompt-optimizer` to adapt prompts. Keep Goal/Constraints/Acceptance criteria structure intact.

## Related

- [Agents README](../agents/README.md)
- [Templates README](../templates/README.md)
- [Context README](../context/README.md)

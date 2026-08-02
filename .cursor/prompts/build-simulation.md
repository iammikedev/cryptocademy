# Build Simulation

## Goal

Create a paper-trading or market scenario simulation UI — user adjusts parameters, runs scenario, sees outcomes on chart and metrics panel.

## Constraints

- Feature module: `features/simulations/<scenario-name>/`
- **Clearly labeled simulation** — not live trading; disclaimer required
- Pure simulation engine in `lib/` or feature `engine/` — testable without React
- Zustand for run state; seedable RNG for reproducible demos
- Domain rules from `trading-domain-expert` (slippage, fees, liquidation simplified model)
- Performance: batch state updates; avoid re-render entire chart each tick
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Run/reset controls with disabled states during compute
- [ ] Results show P&L, max drawdown, or scenario-specific metrics
- [ ] Engine unit tests cover at least 3 scenario outcomes
- [ ] UI shows parameters used in current run
- [ ] Export or share snapshot optional (JSON fixture) if scoped
- [ ] Form labels present; completion state is visible
- [ ] No API keys or real order placement code

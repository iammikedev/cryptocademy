# Build Calculator

## Goal

Build an educational trading calculator (e.g., position size, risk/reward, P&L, liquidation estimate) with live computed outputs from user inputs.

## Constraints

- Feature module: `features/calculators/<calculator-name>/`
- Formulas validated by `trading-domain-expert`; document formula in feature README
- react-hook-form + Zod; show validation errors inline
- Numeric inputs: handle decimals, prevent divide-by-zero, show units (USD, %, contracts)
- Results labeled **illustrative** — not trading advice
- All calculations in pure functions with unit tests
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Inputs and outputs fully typed
- [ ] Edge cases handled (zero risk, max leverage caps with messages)
- [ ] Results update on valid input change (debounced if heavy)
- [ ] Mobile-friendly numeric inputs
- [ ] Labels and error messages associated with inputs
- [ ] ≥5 unit tests including edge cases from domain expert
- [ ] Disclaimer visible near results

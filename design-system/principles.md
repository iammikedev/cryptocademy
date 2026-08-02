# Design Principles

Non-negotiable rules for Crypto Futures Academy UI.

## 1. Semantic over raw

Use semantic tokens (`--primary`, `--chart-up`, `--text-muted`). Never hardcode hex/oklch in components except inside `app/globals.css`.

## 2. One composition, one job

Each section has one purpose, one headline, and usually one supporting sentence. Dashboards are composed of focused regions — not a single overloaded viewport.

## 3. Hierarchy before decoration

If removing a border, shadow, or radius does not hurt understanding or interaction, remove it. Cards are for interactive containers — not every rectangle.

## 4. Market color ≠ UI color

| Intent | Tokens |
|--------|--------|
| Bullish / long / profit (market) | `--chart-up`, `--badge-bullish`, `--badge-profit` |
| Bearish / short / loss (market) | `--chart-down`, `--badge-bearish`, `--badge-loss` |
| App success (saved, completed) | `--success` |
| App danger (delete, fatal error) | `--destructive` / `--danger` |

Never use `--accent` alone to mean bullish.

## 5. Motion explains state

Animate to communicate: open/close, success/fail, progress. Do not animate for spectacle. Prefer `opacity` + `transform`. Honor `prefers-reduced-motion`.

## 6. Density with respect

Dense chart UI is allowed. Crowded, illegible UI is not. Minimum touch target 44×44px. Tabular numbers for all prices.

## 7. Accessible by default

WCAG AA contrast for text and controls. Visible `:focus-visible`. Keyboard paths for every interactive pattern. Screen reader labels on icon-only controls.

## 8. Dark-first product shell

Product UI is dark-only (ADR-006). Keep light `:root` tokens complete for docs/Storybook and potential marketing surfaces — never leave them incomplete when adding tokens.

## 9. Compose, don't fork

Extend shadcn primitives via CVA variants. Domain composites live in `shared/` or `features/`. Do not duplicate `Button` / `Card` under feature folders.

## 10. Document extensions

New tokens → `app/globals.css` + foundation doc. New composites → inventory + component doc. Architectural shifts → ADR.

## Decision checklist

Before shipping UI:

- [ ] Uses semantic tokens only
- [ ] Matches type scale roles
- [ ] Spacing from the 8-point scale
- [ ] Focus, hover, disabled, loading states defined
- [ ] Reduced motion considered
- [ ] Works at 375 / 768 / 1280
- [ ] Chart colors use `--chart-*` when market-semantic
- [ ] No new dependency without approval

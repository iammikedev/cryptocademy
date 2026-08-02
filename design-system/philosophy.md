# Design Philosophy

Crypto Futures Academy teaches futures trading through probability, capital protection, and self-mastery. The interface must feel like a precision instrument — never a casino, never a bootstrap dashboard.

## Brand essence

| Pillar | Meaning in UI |
|--------|----------------|
| **Probability** | Clarity over hype. Show uncertainty with calm hierarchy, not alarm. |
| **Protect Capital** | Risk is always visible. Destructive actions are deliberate, never flashy. |
| **Master Yourself** | Education first. Interactions teach; they do not gamify recklessly. |

**Tagline in product:** Trade With Probability. Protect Capital. Master Yourself.

## Aesthetic synthesis

We combine:

| Reference | Borrow |
|-----------|--------|
| Apple | Pixel polish, restraint, intentional empty space |
| Linear | Spacing rhythm, quiet chrome, fast interactions |
| TradingView | Professional chart density, semantic market color |
| Stripe | Typographic confidence, calm data presentation |
| Raycast | Instant feedback, keyboard-first motion |
| Bloomberg | Information hierarchy under density |
| Figma / Framer | Systematic components, purposeful motion |

We do **not** copy any one brand. We extract discipline: density where traders need it, calm where learners need it.

## Emotional targets

Every screen should feel:

- **Professional** — Institutional, not retail gimmick
- **Minimal** — One primary action per region
- **Premium** — Materials (glass, elevation, type) feel intentional
- **Modern** — Contemporary tokens, not skeuomorphic chrome
- **Fast** — Motion under 300ms for most UI; never sluggish
- **Confident** — Strong hierarchy; no decorative noise
- **Educational** — Annotations explain; they do not overwhelm
- **Interactive** — State always responds
- **Luxury** — Quiet luxury: precise, not ornate

## What we refuse

- Bootstrap / generic admin templates
- Purple-on-white AI defaults
- Warm cream + terracotta “premium” clichés
- Newspaper broadsheet density for marketing surfaces
- Neon glows, emoji decoration, multi-layer shadow stacks
- Bounce/elastic motion on financial data (except rare delight moments)
- Hardcoded chart greens/reds outside `--chart-*` tokens

## Material language

1. **Canvas** — Deep cool slate (`--background`) as the stage (dark product shell, ADR-006)
2. **Surfaces** — Cards and panels float slightly above via border + subtle elevation
3. **Glass** — Navigation, modals, floating panels — translucency with blur
4. **Ink** — Geist Sans for UI; Geist Mono for prices, OHLC, code
5. **Signal color** — Teal accent for probability/progress; blue primary for actions; chart up/down for market direction only

## Density modes

| Mode | Context | Spacing |
|------|---------|---------|
| **Comfortable** | Lessons, onboarding, empty states | `--space-6`–`--space-12` |
| **Standard** | Dashboards, journals | `--space-4`–`--space-8` |
| **Dense** | Charts, order tickets, tables | `--space-2`–`--space-4` |

Components must support density via padding props or size variants — never by inventing one-off spacing.

## Dual audience

| Audience | Priority |
|----------|----------|
| Learner | Clarity, progressive disclosure, forgiving empty states |
| Practitioner | Speed, density, keyboard, scannable numbers |

One system serves both: **same tokens**, **different density and composition**.

## Longevity

This system is the Material / HIG for Crypto Futures Academy. Future pages compose from tokens and inventory — they do not redefine color, type, or motion. If a new pattern is needed, extend the system first, then the page.

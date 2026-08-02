# Accessibility

WCAG AA minimum for Crypto Futures Academy. Humans own formal audits; implementers follow these rules by default.

## Contrast

| Element | Requirement |
|---------|-------------|
| Body text on `--background` | ≥ 4.5:1 |
| Large text (≥18px / 14px bold) | ≥ 3:1 |
| UI controls & icons (meaningful) | ≥ 3:1 against adjacent bg |
| Chart zone fills | Decorative — always pair with border, label, or pattern |

Do not rely on color alone for market direction — include text ("Long", "Short", "Up", "Down") or icon.

## Focus

- Visible `:focus-visible` using `--ring` (2px outline, 2px offset)
- Never remove outline without a replacement ring
- Modal focus trap via Radix Dialog
- Return focus to trigger on close

## Keyboard

| Pattern | Keys |
|---------|------|
| Buttons / links | Enter / Space |
| Dialog | Escape closes; Tab cycles |
| Dropdown / Select | Arrows, Enter, Escape, typeahead |
| Tabs | Arrows between tabs |
| Slider | Arrows / Home / End |
| Sidebar | Tab to items; Enter to activate |

Every icon-only control needs `aria-label` or visually hidden text.

## Motion

- Honor `prefers-reduced-motion` (CSS zeros durations; Motion uses `useReducedMotion`)
- No essential information only in animation
- Pause looping loaders when reduced motion is on (static frame)

## Targets

- Minimum 44×44px interactive hit area on touch
- Dense toolbars may use 36px visual with expanded hit padding

## Labels & semantics

- One `h1` per page
- Landmark regions: `header`, `nav`, `main`, `aside`
- Form fields associated with `<Label htmlFor>`
- Errors linked via `aria-describedby` / `aria-invalid`
- Live regions for toasts: `aria-live="polite"` (assertive only for critical)

## Charts

Canvas charts are limited for SR users. Provide:

- `aria-label` on chart region
- Textual summary of the current lesson step
- Optional data table alternative for key teaching points

## High contrast

Semantic tokens should remain distinguishable in OS high-contrast modes. Prefer borders + text over color-only states. Test focus rings remain visible.

## Checklist (implementers)

- [ ] Contrast verified for text + controls
- [ ] Focus visible on all interactive elements
- [ ] Keyboard path complete
- [ ] Icon buttons labeled
- [ ] Reduced motion path exists
- [ ] Errors announced and associated
- [ ] Chart has text alternative for educational takeaway

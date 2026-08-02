# Glassmorphism

Reusable glass materials for navigation, dialogs, and floating chrome.

## Tokens

| Token | Role |
|-------|------|
| `--glass-bg` | Standard translucent fill |
| `--glass-bg-strong` | Higher opacity (readable over busy charts) |
| `--glass-border` | Specular edge |
| `--glass-blur` | 16px default |
| `--glass-blur-strong` | 24–28px for modals |
| `--glass-saturate` | Backdrop saturation boost |
| `--nav` | Top navigation glass |
| `--elevation-glass` | Shadow + inset highlight |

## Utility classes

```html
<div class="glass">…</div>
<div class="glass-strong">…</div>
<header class="glass-nav">…</header>
```

## Patterns

| Surface | Recipe |
|---------|--------|
| **Navigation** | `.glass-nav` + sticky + `z-sticky` |
| **Cards** | Prefer solid `--card` for readability; glass only for overlays on charts |
| **Dialogs** | `.glass-strong` or `--modal` + blur on overlay |
| **Floating panels** | `.glass` + `--elevation-floating` |
| **Widgets** | Solid card by default; glass when floating over live chart |
| **Charts** | Chart canvas stays opaque `--chart-bg`; tooltips may be glass |

## Rules

1. Never put long-form lesson text on light glass over a busy chart — use solid surface
2. Always include a border (`--glass-border`) so edges read on dark backgrounds
3. Reduce blur under `prefers-reduced-motion` is optional; opacity must remain readable either way
4. Stacking: glass panels sit above content via z-index — see [elevation.md](./elevation.md)

## Implementation note

`backdrop-filter` can be expensive. Limit simultaneous glass layers; prefer solid surfaces in scroll-heavy lists.

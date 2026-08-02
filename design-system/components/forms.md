# Forms & Inputs

Primitives in `components/ui/` (Input, Textarea, Select, Checkbox, Switch, Slider, Label).

## Field types

| Type | Component | Notes |
|------|-----------|-------|
| Text | `Input` | `h-9`, border `--input`, bg `--input-bg` |
| Number | `Input type="number"` or controlled | `font-mono tabular-nums` for prices |
| Dropdown | `Select` | Animated via Radix |
| Search | `Input` + leading `Search` icon | `pl-9` |
| Toggle | `Switch` | Instant (100–150ms) |
| Checkbox | `Checkbox` | radius-xs |
| Radio | Radix Radio (add when needed) | Group labeled |
| Slider | `Slider` | Single value |
| Range | Dual thumb Slider | Risk / price range |
| Color | Native or custom | Prefer tokens over free color in product |

## Validation states

| State | Treatment |
|-------|-----------|
| Default | `--input` border |
| Focus | `--ring` ring |
| Error | border `--destructive`; message `text-destructive` + `aria-invalid` |
| Success | border `--success` (sparing — usually after submit) |
| Disabled | `--disabled` bg/fg |

## Anatomy

```
Label (type-label)
Control
Hint / Error (type-caption)
```

## Density

| Mode | Control height |
|------|----------------|
| Compact | `h-8` |
| Default | `h-9` |
| Comfortable | `h-10` |

## Motion

Focus ring and border color: `--duration-fast`. Dropdown content: `--duration-normal` + ease-out.

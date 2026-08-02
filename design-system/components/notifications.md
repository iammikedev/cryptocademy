# Notifications (Toasts)

## Variants

| Variant | Color | Use |
|---------|-------|-----|
| Success | `--success` | Saved, completed |
| Warning | `--warning` | Caution |
| Danger | `--danger` | Failure |
| Info | `--info` | Neutral notice |

## Behavior

| Property | Spec |
|----------|------|
| Position | Bottom-right (desktop); top/full (mobile) |
| Enter | Slide + fade, `--duration-normal` |
| Exit | Fade, `--duration-fast` |
| Duration | 4–6s default; persist on error optional |
| Progress | Optional linear bar for timed dismiss |
| Stack | Max 3 visible; queue rest |
| Live region | `aria-live="polite"` |

## Anatomy

Icon · Title · Message · Optional action · Dismiss

## Tone

Calm and helpful — never alarming copy for recoverable errors. Educational product voice.

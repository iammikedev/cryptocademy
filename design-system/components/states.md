# UI States

## Loading

| Pattern | Implementation |
|---------|----------------|
| Skeleton cards | `.skeleton` blocks matching layout |
| Shimmer | `.shimmer` |
| Animated candles | Staggered bars in chart-shell |
| Progress ring | SVG + `--accent` / `--primary` |
| Button loading | Spinner + `aria-busy` |

## Empty

- Calm illustration (SVG, monochrome / token strokes)
- Short helpful title + one sentence
- One primary CTA
- Optional subtle fade-in

Tone: inviting, not apologetic theater.

## Error

- Elegant, helpful, never alarming
- Explain what happened in plain language
- Offer Retry / Go back
- Use `--destructive` sparingly — icon + text, not full-page red

## Form feedback

Inline error under field; toast for async failures.

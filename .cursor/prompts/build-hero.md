# Build Hero Section

## Goal

Implement a marketing/education hero section for a feature landing page — headline, subcopy, primary CTA, optional secondary CTA, and a visual anchor (illustration, chart preview, or animated element slot).

## Constraints

- Live under `features/<feature-name>/components/hero/` — not in `app/page.tsx` unless explicitly routed
- Server Component by default; client wrapper only for interactive CTA or motion
- Use shadcn/ui `Button`, typography tokens from `app/globals.css`
- Mobile-first responsive layout (stack on small screens)
- Honor `prefers-reduced-motion` for any entrance animation
- Copy placeholders ok; structure must support `ux-writer` string swap
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Hero renders at 320px+ without horizontal scroll
- [ ] Primary CTA is a semantic `<button>` or `<a>` with visible focus ring
- [ ] Heading hierarchy: single `h1`, supporting text not styled as heading
- [ ] Dark and light themes supported via CSS variables
- [ ] Optional motion spec documented or implemented with reduced-motion fallback
- [ ] Component exported from feature module with typed props
- [ ] Storybook story exists showing default and mobile viewports

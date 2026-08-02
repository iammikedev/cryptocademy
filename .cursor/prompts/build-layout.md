# Build Layout

## Goal

Create a reusable app shell layout — root app layout group with sidebar slot, header, main content area, and footer optional — for authenticated or learning routes.

## Constraints

- App Router layout: `app/(app)/layout.tsx` or route group per PM spec
- Compose with existing sidebar/header components; don't duplicate nav logic
- Semantic landmarks: `header`, `nav`, `main`, `footer`
- Support `next-themes` if theme toggle in header
- Main content area must accept `{ children }` without extra padding conflicts
- Server Component layout; client children for interactive chrome only
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Skip-to-main link as first focusable element
- [ ] Main region has `id="main-content"` for skip target
- [ ] Responsive grid: sidebar + main without overflow bugs at 320px
- [ ] Metadata/title template works for child routes
- [ ] No business logic in layout file
- [ ] Documented slot/props contract for nested pages
- [ ] Landmarks/regions present in layout structure

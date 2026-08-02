# Visual Regression Tests

Screenshot comparison and Storybook visual testing.

## Target

- Design system components (via Storybook + Chromatic)
- Static chart fixtures with fixed seed data
- Critical page layouts

## Tools

- `@chromatic-com/storybook` (optional CI)
- Playwright `toHaveScreenshot()` for pages

Store baselines in CI; review diffs on PR.

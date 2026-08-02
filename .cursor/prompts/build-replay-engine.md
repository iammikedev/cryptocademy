# Build Replay Engine

## Goal

Implement a market replay engine UI — play/pause, scrub timeline, speed control, step frame-by-frame — syncing chart and optional order book/event log.

## Constraints

- Feature module: `features/replay/`
- Engine separates **playback clock** from **render** — typed tick/events array
- Historical fixture data only unless API scoped; label as replay not live
- Throttle renders to `requestAnimationFrame` or 60fps cap
- Keyboard: Space play/pause, arrows step, Home/End jump
- `prefers-reduced-motion`: disable smooth scrub animations
- Memory: window large datasets — slice visible range
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Play/pause/scrub/speed controls all keyboard accessible
- [ ] Chart and log stay in sync at any scrub position
- [ ] Speed options: 0.5x, 1x, 2x, 4x (or scoped subset)
- [ ] Engine unit tests for tick indexing and boundary clamping
- [ ] Loading state while fixture parses
- [ ] Educational disclaimer on replay view
- [ ] Performance: smooth scrub on 1000+ ticks sample fixture

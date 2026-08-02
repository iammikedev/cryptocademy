/**
 * Typed motion tokens aligned with `app/globals.css`.
 * Prefer these over magic numbers in feature code.
 */

/** Duration presets in seconds (Motion API) */
export const DURATION = {
  instant: 0.1,
  fast: 0.15,
  quick: 0.2,
  normal: 0.3,
  moderate: 0.4,
  slow: 0.6,
  slower: 1,
  /** Alias — UI exits */
  exit: 0.2,
  /** Alias — section / hero entrance */
  entrance: 0.6,
} as const;

/** Milliseconds — CSS-in-JS, timeouts, RAF budgeting */
export const DURATION_MS = {
  instant: 100,
  fast: 150,
  quick: 200,
  normal: 300,
  moderate: 400,
  slow: 600,
  slower: 1000,
  exit: 200,
  entrance: 600,
} as const;

/** Cubic-bezier easing curves */
export const EASE = {
  linear: "linear",
  out: [0.16, 1, 0.3, 1] as const,
  in: [0.4, 0, 1, 1] as const,
  inOut: [0.4, 0, 0.2, 1] as const,
  standard: [0.2, 0, 0, 1] as const,
  emphasized: [0.2, 0, 0, 1] as const,
  decelerate: [0, 0, 0, 1] as const,
  accelerate: [0.3, 0, 1, 1] as const,
  /** Rare non-financial delight only */
  spring: [0.34, 1.56, 0.64, 1] as const,
  elastic: [0.68, -0.55, 0.265, 1.55] as const,
  bounce: [0.34, 1.4, 0.64, 1] as const,
} as const;

/**
 * Spring physics presets.
 * Never use `bouncy` / `playful` on prices, PnL, or order ticket numbers.
 */
export const SPRING = {
  gentle: { type: "spring" as const, stiffness: 200, damping: 24, mass: 1 },
  bouncy: { type: "spring" as const, stiffness: 320, damping: 14, mass: 0.8 },
  smooth: { type: "spring" as const, stiffness: 260, damping: 28, mass: 1 },
  snappy: { type: "spring" as const, stiffness: 400, damping: 30, mass: 0.9 },
  /** Avoid on price / PnL UI */
  playful: { type: "spring" as const, stiffness: 300, damping: 15, mass: 0.85 },
} as const;

/** Aliases matching prompt naming */
export const SPRING_GENTLE = SPRING.gentle;
export const SPRING_BOUNCY = SPRING.bouncy;
export const SPRING_SMOOTH = SPRING.smooth;

/** Stagger timing for lists / grids */
export const STAGGER = {
  tight: 0.04,
  normal: 0.08,
  relaxed: 0.12,
  slow: 0.16,
} as const;

/** Default viewport config for scroll reveals (once) */
export const VIEWPORT = {
  once: true,
  amount: 0.25,
  margin: "0px 0px -8% 0px",
} as const;

/** Page transition timing */
export const PAGE = {
  duration: DURATION.normal,
  exitDuration: DURATION.exit,
  ease: EASE.out,
  yOffset: 8,
  scaleFrom: 0.98,
} as const;

/** Default distances for directional fades */
export const DISTANCE = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 40,
} as const;

export type DurationToken = keyof typeof DURATION;
export type EaseToken = keyof typeof EASE;
export type SpringToken = keyof typeof SPRING;
export type StaggerToken = keyof typeof STAGGER;

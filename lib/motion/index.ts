/**
 * Motion engine — typed tokens, transitions, variants, and helpers.
 * Import from `@/lib/motion`.
 */

export {
  DISTANCE,
  DURATION,
  DURATION_MS,
  EASE,
  PAGE,
  SPRING,
  SPRING_BOUNCY,
  SPRING_GENTLE,
  SPRING_SMOOTH,
  STAGGER,
  VIEWPORT,
  type DurationToken,
  type EaseToken,
  type SpringToken,
  type StaggerToken,
} from "./constants";

export { TRANSITION } from "./transitions";

export {
  motionDuration,
  reducedTransition,
  resolveReducedMode,
  translate3d,
} from "./reduce";

export type {
  CustomVariants,
  Direction,
  DurationPresetName,
  FlowNodeStatus,
  MotionState,
  PageTransitionStyle,
  ParallaxAxis,
  ProgressTone,
  ReducedMotionMode,
  SpringPresetName,
  TimelineOrientation,
  VariantFactoryOptions,
  VariantMap,
} from "./types";

export * from "./variants";

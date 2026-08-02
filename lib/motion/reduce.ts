import type { Transition } from "motion/react";

import { DURATION } from "./constants";
import type { ReducedMotionMode } from "./types";

/** Zero-duration transition when reduced motion is preferred */
export function reducedTransition(preferReduce: boolean | null, transition: Transition): Transition {
  if (preferReduce) {
    return { duration: 0 };
  }
  return transition;
}

/** Duration helper — returns 0 under reduced motion */
export function motionDuration(preferReduce: boolean | null, seconds: number): number {
  return preferReduce ? 0 : seconds;
}

/**
 * Resolve how to degrade animation under prefers-reduced-motion.
 * - instant: skip timing (duration 0)
 * - opacity: allow opacity-only fades
 * - disable: skip decorative / infinite loops
 */
export function resolveReducedMode(
  preferReduce: boolean | null,
  mode: ReducedMotionMode = "instant",
): { skip: boolean; opacityOnly: boolean; duration: number } {
  if (!preferReduce) {
    return { skip: false, opacityOnly: false, duration: DURATION.normal };
  }

  switch (mode) {
    case "opacity":
      return { skip: false, opacityOnly: true, duration: DURATION.fast };
    case "disable":
      return { skip: true, opacityOnly: false, duration: 0 };
    case "instant":
    default:
      return { skip: false, opacityOnly: false, duration: 0 };
  }
}

/** GPU-friendly transform helper (translate3d) */
export function translate3d(x = 0, y = 0, z = 0): string {
  return `translate3d(${x}px, ${y}px, ${z}px)`;
}

"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";

import { useAnimationConfigOptional } from "@/components/motion/animation-provider";

/**
 * prefers-reduced-motion — prefers AnimationProvider when present,
 * otherwise Motion's built-in media query hook.
 */
export function useReducedMotion(): boolean {
  const config = useAnimationConfigOptional();
  const system = useMotionReducedMotion();
  return config.reducedMotion || Boolean(system);
}

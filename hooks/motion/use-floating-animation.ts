"use client";

import type { Transition } from "motion/react";
import { useMemo } from "react";

import { floating } from "@/lib/motion";

import { useReducedMotion } from "./use-reduced-motion";

export type UseFloatingAnimationOptions = {
  amplitude?: number;
  duration?: number;
  delay?: number;
};

export type UseFloatingAnimationReturn = {
  animate: { y: number[] } | false;
  transition: Transition;
  /** Variants for motion components */
  variants: ReturnType<typeof floating> | undefined;
};

export function useFloatingAnimation(
  options: UseFloatingAnimationOptions = {},
): UseFloatingAnimationReturn {
  const { amplitude = 8, duration = 4, delay = 0 } = options;
  const reduce = useReducedMotion();

  return useMemo(() => {
    if (reduce) {
      return {
        animate: false as const,
        transition: { duration: 0 },
        variants: undefined,
      };
    }

    return {
      animate: { y: [0, -amplitude, 0] },
      transition: {
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
      variants: floating({ amplitude }),
    };
  }, [amplitude, duration, delay, reduce]);
}

"use client";

import { animate, useMotionValue, useMotionValueEvent } from "motion/react";
import { useEffect, useState } from "react";

import { DURATION, EASE } from "@/lib/motion";

import { useReducedMotion } from "./use-reduced-motion";

export type UseCounterAnimationOptions = {
  from?: number;
  to: number;
  duration?: number;
  /** Decimals to display */
  decimals?: number;
  /** Prefix e.g. "$" */
  prefix?: string;
  /** Suffix e.g. "%" */
  suffix?: string;
  /** Start when true (default true) */
  enabled?: boolean;
  /** Format with locale separators */
  locale?: string;
  /**
   * Never use spring overshoot on financial figures.
   * Counters always use decelerate easing.
   */
};

export type UseCounterAnimationReturn = {
  value: number;
  display: string;
};

/**
 * Count-up / rolling number — decelerate ease only (no bounce on money).
 */
export function useCounterAnimation(
  options: UseCounterAnimationOptions,
): UseCounterAnimationReturn {
  const {
    from = 0,
    to,
    duration = DURATION.slower,
    decimals = 0,
    prefix = "",
    suffix = "",
    enabled = true,
    locale = "en-US",
  } = options;

  const reduce = useReducedMotion();
  const mv = useMotionValue(from);
  const [value, setValue] = useState(from);

  useMotionValueEvent(mv, "change", (v) => setValue(v));

  useEffect(() => {
    if (!enabled) return;

    if (reduce) {
      mv.set(to);
      setValue(to);
      return;
    }

    const controls = animate(mv, to, {
      duration,
      ease: EASE.decelerate,
    });

    return () => controls.stop();
  }, [enabled, to, from, duration, reduce, mv]);

  const display = `${prefix}${value.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;

  return { value, display };
}

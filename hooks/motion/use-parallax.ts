"use client";

import {
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type RefObject } from "react";

import type { ParallaxAxis } from "@/lib/motion";

import { useReducedMotion } from "./use-reduced-motion";

export type UseParallaxOptions = {
  /** Scroll distance mapped to offset (px). Positive = slower (background). */
  speed?: number;
  axis?: ParallaxAxis;
  offset?: [string, string];
  /** Target element; defaults to document scroll */
  target?: RefObject<HTMLDivElement | null>;
};

export type UseParallaxReturn = {
  ref: RefObject<HTMLDivElement | null>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  style: { x?: MotionValue<number>; y?: MotionValue<number> };
};

/**
 * Smooth parallax via scroll progress → spring-interpolated offset.
 * speed: 0.2 = subtle background; 0.5+ = stronger foreground.
 */
export function useParallax(options: UseParallaxOptions = {}): UseParallaxReturn {
  const { speed = 0.25, axis = "y", offset = ["start end", "end start"] } = options;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const target = options.target ?? ref;

  const { scrollYProgress } = useScroll({
    target,
    offset: offset as ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [speed * -80, speed * 80]);
  const rawX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [speed * -40, speed * 40]);

  const y = useSpring(rawY, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const x = useSpring(rawX, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const style =
    axis === "x"
      ? { x }
      : axis === "both"
        ? { x, y }
        : { y };

  return { ref, x, y, style };
}

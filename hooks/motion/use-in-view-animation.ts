"use client";

import {
  useInView,
  type UseInViewOptions,
  type MotionValue,
  useMotionValue,
  useSpring,
} from "motion/react";
import { useEffect, useRef, type RefObject } from "react";

import { VIEWPORT } from "@/lib/motion";

import { useReducedMotion } from "./use-reduced-motion";

export type UseInViewAnimationOptions = UseInViewOptions & {
  /** Animate only once (default true) */
  once?: boolean;
};

export type UseInViewAnimationReturn<T extends HTMLElement> = {
  ref: RefObject<T | null>;
  isInView: boolean;
  /** Use as Motion `initial` / `animate` keys */
  controls: "hidden" | "visible";
  shouldAnimate: boolean;
};

export function useInViewAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewAnimationOptions = {},
): UseInViewAnimationReturn<T> {
  const {
    once = VIEWPORT.once,
    amount = VIEWPORT.amount,
    margin = VIEWPORT.margin,
    ...rest
  } = options;
  const reduce = useReducedMotion();
  const ref = useRef<T | null>(null);
  const isInView = useInView(ref, { once, amount, margin, ...rest });

  return {
    ref,
    isInView,
    controls: reduce || isInView ? "visible" : "hidden",
    shouldAnimate: !reduce,
  };
}

/** Spring-smoothed progress 0–1 while element is in view */
export function useInViewProgress<T extends HTMLElement = HTMLDivElement>(): {
  ref: RefObject<T | null>;
  progress: MotionValue<number>;
} {
  const ref = useRef<T | null>(null);
  const raw = useMotionValue(0);
  const progress = useSpring(raw, { stiffness: 120, damping: 28 });
  const isInView = useInView(ref, { amount: "some", once: false });

  useEffect(() => {
    raw.set(isInView ? 1 : 0);
  }, [isInView, raw]);

  return { ref, progress };
}

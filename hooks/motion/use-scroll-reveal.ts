"use client";

import type { MotionProps, Variants } from "motion/react";
import { useMemo } from "react";

import {
  VIEWPORT,
  blurIn,
  fadeUp,
  rotateIn,
  scaleIn,
  sectionReveal,
  type Direction,
} from "@/lib/motion";

import { useInViewAnimation } from "./use-in-view-animation";
import { useReducedMotion } from "./use-reduced-motion";

export type ScrollRevealEffect =
  | "fade"
  | "slide"
  | "scale"
  | "rotate"
  | "blur"
  | "section";

export type UseScrollRevealOptions = {
  effect?: ScrollRevealEffect;
  direction?: Direction;
  distance?: number;
  once?: boolean;
  amount?: number | "some" | "all";
};

export type UseScrollRevealReturn = {
  ref: ReturnType<typeof useInViewAnimation<HTMLDivElement>>["ref"];
  isInView: boolean;
  motionProps: Pick<
    MotionProps,
    "initial" | "animate" | "variants" | "viewport" | "style"
  >;
  variants: Variants;
};

function resolveVariants(
  effect: ScrollRevealEffect,
  direction: Direction,
  distance?: number,
): Variants {
  switch (effect) {
    case "fade":
      return fadeUp({ distance: 0 });
    case "slide":
      return fadeUp({ distance: distance ?? 16 });
    case "scale":
      return scaleIn({ scale: 0.96 });
    case "rotate":
      return rotateIn({ rotate: direction === "left" ? -4 : 4 });
    case "blur":
      return blurIn({ blur: 8 });
    case "section":
    default:
      return sectionReveal({ distance: distance ?? 16 });
  }
}

/**
 * Scroll reveal — animates once when entering viewport.
 * Compose with `<motion.div {...motionProps}>`.
 */
export function useScrollReveal(options: UseScrollRevealOptions = {}): UseScrollRevealReturn {
  const {
    effect = "section",
    direction = "up",
    distance,
    once = true,
    amount = VIEWPORT.amount as number,
  } = options;
  const reduce = useReducedMotion();
  const { ref, isInView, controls } = useInViewAnimation<HTMLDivElement>({ once, amount });

  const variants = useMemo(
    () => resolveVariants(effect, direction, distance),
    [effect, direction, distance],
  );

  const motionProps = useMemo(
    () => ({
      initial: reduce ? false : ("hidden" as const),
      animate: controls,
      variants,
      viewport: { once, amount },
      style: { willChange: reduce ? undefined : ("opacity, transform" as const) },
    }),
    [reduce, controls, variants, once, amount],
  );

  return { ref, isInView, motionProps, variants };
}

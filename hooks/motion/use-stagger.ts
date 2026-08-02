"use client";

import type { Variants } from "motion/react";
import { useMemo } from "react";

import {
  STAGGER,
  createStagger,
  type StaggerToken,
  type VariantFactoryOptions,
} from "@/lib/motion";

import { useReducedMotion } from "./use-reduced-motion";

export type UseStaggerOptions = VariantFactoryOptions & {
  timing?: StaggerToken;
  itemDistance?: number;
};

export type UseStaggerReturn = {
  container: Variants;
  item: Variants;
  staggerChildren: number;
  /** Pass to motion parent */
  initial: "hidden" | false;
  animate: "visible";
};

export function useStagger(options: UseStaggerOptions = {}): UseStaggerReturn {
  const reduce = useReducedMotion();
  const timing = options.timing ?? "normal";
  const staggerChildren = reduce ? 0 : (options.staggerChildren ?? STAGGER[timing]);
  const delayChildren = reduce ? 0 : (options.delayChildren ?? 0);
  const itemDistance = options.itemDistance;
  const transition = options.transition;

  return useMemo(() => {
    const { container, item } = createStagger({
      staggerChildren,
      delayChildren,
      itemDistance,
      transition,
    });

    return {
      container,
      item,
      staggerChildren,
      initial: reduce ? (false as const) : ("hidden" as const),
      animate: "visible" as const,
    };
  }, [staggerChildren, delayChildren, itemDistance, transition, reduce]);
}

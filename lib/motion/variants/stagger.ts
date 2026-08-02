import type { Variants } from "motion/react";

import { DISTANCE, DURATION, STAGGER } from "../constants";
import { TRANSITION } from "../transitions";
import type { VariantFactoryOptions } from "../types";

export function listStagger(options: VariantFactoryOptions = {}): Variants {
  const { staggerChildren = STAGGER.normal, delayChildren = 0 } = options;
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren, delayChildren },
    },
  };
}

export function gridStagger(options: VariantFactoryOptions = {}): Variants {
  const { staggerChildren = STAGGER.tight, delayChildren = 0.05 } = options;
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren, delayChildren },
    },
  };
}

export function staggerItem(options: VariantFactoryOptions = {}): Variants {
  const { distance = DISTANCE.sm, transition = TRANSITION.slideUp } = options;
  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition,
    },
  };
}

export function staggerItemScale(options: VariantFactoryOptions = {}): Variants {
  const { scale = 0.96, transition = TRANSITION.fade } = options;
  return {
    hidden: { opacity: 0, scale },
    visible: { opacity: 1, scale: 1, transition },
  };
}

/** Container + item pair for list orchestration */
export function createStagger(
  options: VariantFactoryOptions & { itemDistance?: number } = {},
): { container: Variants; item: Variants } {
  return {
    container: listStagger(options),
    item: staggerItem({
      distance: options.itemDistance ?? DISTANCE.sm,
      transition: options.transition ?? {
        duration: DURATION.normal,
      },
    }),
  };
}

export const staggerVariants = {
  list: listStagger(),
  grid: gridStagger(),
  item: staggerItem(),
  itemScale: staggerItemScale(),
} as const;

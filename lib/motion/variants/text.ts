import type { Variants } from "motion/react";

import { DURATION, STAGGER } from "../constants";
import { TRANSITION } from "../transitions";
import type { VariantFactoryOptions } from "../types";

export function textReveal(options: VariantFactoryOptions = {}): Variants {
  const { staggerChildren = STAGGER.tight, delayChildren = 0 } = options;
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren, delayChildren },
    },
  };
}

export function wordReveal(options: VariantFactoryOptions = {}): Variants {
  const { distance = 12, transition = TRANSITION.slideUp } = options;
  return {
    hidden: { opacity: 0, y: distance, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition,
    },
  };
}

export function letterReveal(options: VariantFactoryOptions = {}): Variants {
  const { distance = 8, transition = { duration: DURATION.quick } } = options;
  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition,
    },
  };
}

export function lineReveal(options: VariantFactoryOptions = {}): Variants {
  const { distance = 16, transition = TRANSITION.entrance } = options;
  return {
    hidden: { opacity: 0, y: distance },
    visible: { opacity: 1, y: 0, transition },
  };
}

export function headingReveal(options: VariantFactoryOptions = {}): Variants {
  return wordReveal({ distance: 16, transition: TRANSITION.entrance, ...options });
}

export function paragraphReveal(options: VariantFactoryOptions = {}): Variants {
  return lineReveal({ distance: 12, ...options });
}

export const textVariants = {
  container: textReveal(),
  word: wordReveal(),
  letter: letterReveal(),
  line: lineReveal(),
  heading: headingReveal(),
  paragraph: paragraphReveal(),
} as const;

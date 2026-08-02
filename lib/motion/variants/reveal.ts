import type { Variants } from "motion/react";

import { DISTANCE, DURATION, STAGGER } from "../constants";
import { TRANSITION } from "../transitions";
import type { VariantFactoryOptions } from "../types";
import { fadeUp, scaleIn } from "./entrance";

export function heroReveal(options: VariantFactoryOptions = {}): Variants {
  const { delay = 0, staggerChildren = STAGGER.normal, delayChildren = 0.1 } = options;
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay,
        staggerChildren,
        delayChildren,
        duration: DURATION.entrance,
      },
    },
  };
}

export function pageReveal(options: VariantFactoryOptions = {}): Variants {
  return fadeUp({ distance: DISTANCE.sm, transition: TRANSITION.page, ...options });
}

export function sectionReveal(options: VariantFactoryOptions = {}): Variants {
  return fadeUp({
    distance: DISTANCE.md,
    transition: TRANSITION.entrance,
    ...options,
  });
}

export function imageReveal(options: VariantFactoryOptions = {}): Variants {
  const { delay = 0, scale = 1.04 } = options;
  return {
    hidden: { opacity: 0, scale, clipPath: "inset(8% 8% 8% 8%)" },
    visible: {
      opacity: 1,
      scale: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      transition: { duration: DURATION.slow, delay, ease: [0.16, 1, 0.3, 1] },
    },
  };
}

export function gradientReveal(options: VariantFactoryOptions = {}): Variants {
  const { delay = 0 } = options;
  return {
    hidden: { opacity: 0, backgroundPosition: "100% 50%" },
    visible: {
      opacity: 1,
      backgroundPosition: "0% 50%",
      transition: { duration: DURATION.slower, delay },
    },
  };
}

export function glowReveal(options: VariantFactoryOptions = {}): Variants {
  const { delay = 0 } = options;
  return {
    hidden: { opacity: 0, filter: "brightness(0.7)" },
    visible: {
      opacity: 1,
      filter: "brightness(1)",
      transition: { duration: DURATION.slow, delay },
    },
  };
}

export function glassReveal(options: VariantFactoryOptions = {}): Variants {
  const { delay = 0, blur = 12 } = options;
  return {
    hidden: {
      opacity: 0,
      y: DISTANCE.sm,
      backdropFilter: `blur(0px)`,
      filter: `blur(${blur}px)`,
    },
    visible: {
      opacity: 1,
      y: 0,
      backdropFilter: "blur(12px)",
      filter: "blur(0px)",
      transition: { duration: DURATION.moderate, delay },
    },
  };
}

export function stickyReveal(options: VariantFactoryOptions = {}): Variants {
  return scaleIn({ scale: 0.98, transition: TRANSITION.entrance, ...options });
}

export const revealVariants = {
  hero: heroReveal(),
  page: pageReveal(),
  section: sectionReveal(),
  image: imageReveal(),
  gradient: gradientReveal(),
  glow: glowReveal(),
  glass: glassReveal(),
  sticky: stickyReveal(),
} as const;

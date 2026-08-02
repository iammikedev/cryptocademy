import type { TargetAndTransition, Variants } from "motion/react";

import { SPRING } from "../constants";
import { TRANSITION } from "../transitions";
import type { VariantFactoryOptions } from "../types";

/**
 * Button motion — professional, no bounce on financial surfaces.
 * Prefer subtle lift / press over elastic scale.
 */
export function buttonHover(options: VariantFactoryOptions = {}): Variants {
  const { transition = TRANSITION.hover } = options;
  return {
    rest: { y: 0, scale: 1 },
    hover: { y: -1, transition },
    tap: { y: 0.5, scale: 0.985, transition: TRANSITION.press },
    focus: { scale: 1 },
    disabled: { opacity: 0.5, y: 0, scale: 1 },
  };
}

export function buttonPress(): TargetAndTransition {
  return { y: 0.5, scale: 0.985 };
}

export function cardHover(options: VariantFactoryOptions & { lift?: number } = {}): Variants {
  const { lift = 2, transition = TRANSITION.hover } = options;
  return {
    rest: {
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
    },
    hover: {
      y: -lift,
      transition,
    },
  };
}

export function cardTiltHover(options: VariantFactoryOptions = {}): Variants {
  const { transition = SPRING.gentle } = options;
  return {
    rest: { rotateX: 0, rotateY: 0, y: 0 },
    hover: { y: -2, transition },
  };
}

export function magneticHover(options: VariantFactoryOptions = {}): Variants {
  const { transition = SPRING.smooth } = options;
  return {
    rest: { x: 0, y: 0 },
    hover: { transition },
  };
}

export function spotlightHover(): Variants {
  return {
    rest: { opacity: 0 },
    hover: { opacity: 1, transition: TRANSITION.hover },
  };
}

export const interactionVariants = {
  button: buttonHover(),
  card: cardHover(),
  cardTilt: cardTiltHover(),
  magnetic: magneticHover(),
  spotlight: spotlightHover(),
} as const;

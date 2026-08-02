import type { Transition, Variants } from "motion/react";

import { DISTANCE, DURATION } from "../constants";
import { TRANSITION } from "../transitions";
import type { Direction, VariantFactoryOptions } from "../types";

function withTransition(base: Variants, transition?: Transition): Variants {
  if (!transition) return base;
  return {
    ...base,
    visible: {
      ...(typeof base.visible === "object" ? base.visible : {}),
      transition,
    },
  };
}

export function fadeIn(options: VariantFactoryOptions = {}): Variants {
  const { delay = 0, transition = TRANSITION.fade } = options;
  return withTransition(
    {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { ...transition, delay } },
      exit: { opacity: 0, transition: TRANSITION.fadeExit },
    },
    transition,
  );
}

export function fadeDirectional(
  direction: Direction,
  options: VariantFactoryOptions = {},
): Variants {
  const { distance = DISTANCE.sm, delay = 0, transition = TRANSITION.slideUp } = options;
  const offset = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  }[direction];

  return {
    hidden: { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { ...transition, delay },
    },
    exit: {
      opacity: 0,
      ...offset,
      transition: TRANSITION.fadeExit,
    },
  };
}

export const fadeUp = (options?: VariantFactoryOptions) => fadeDirectional("up", options);
export const fadeDown = (options?: VariantFactoryOptions) => fadeDirectional("down", options);
export const fadeLeft = (options?: VariantFactoryOptions) => fadeDirectional("left", options);
export const fadeRight = (options?: VariantFactoryOptions) => fadeDirectional("right", options);

export function scaleIn(options: VariantFactoryOptions = {}): Variants {
  const { scale = 0.96, delay = 0, transition = TRANSITION.fade } = options;
  return {
    hidden: { opacity: 0, scale },
    visible: { opacity: 1, scale: 1, transition: { ...transition, delay } },
    exit: { opacity: 0, scale, transition: TRANSITION.fadeExit },
  };
}

export function scaleOut(options: VariantFactoryOptions = {}): Variants {
  const { scale = 1.04, delay = 0, transition = TRANSITION.fade } = options;
  return {
    hidden: { opacity: 0, scale },
    visible: { opacity: 1, scale: 1, transition: { ...transition, delay } },
    exit: { opacity: 0, scale, transition: TRANSITION.fadeExit },
  };
}

export function zoom(options: VariantFactoryOptions = {}): Variants {
  const { scale = 0.9, delay = 0, transition = TRANSITION.entrance } = options;
  return {
    hidden: { opacity: 0, scale },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { ...transition, delay },
    },
    exit: { opacity: 0, scale: scale * 0.98, transition: TRANSITION.exit },
  };
}

export function rotateIn(options: VariantFactoryOptions = {}): Variants {
  const { rotate = -6, delay = 0, transition = TRANSITION.fade } = options;
  return {
    hidden: { opacity: 0, rotate, scale: 0.98 },
    visible: {
      opacity: 1,
      rotate: 0,
      scale: 1,
      transition: { ...transition, delay },
    },
    exit: { opacity: 0, rotate, transition: TRANSITION.fadeExit },
  };
}

export function flip(options: VariantFactoryOptions = {}): Variants {
  const { delay = 0, transition = { duration: DURATION.moderate } } = options;
  return {
    hidden: { opacity: 0, rotateX: -70, transformPerspective: 800 },
    visible: {
      opacity: 1,
      rotateX: 0,
      transition: { ...transition, delay },
    },
    exit: { opacity: 0, rotateX: 40, transition: TRANSITION.fadeExit },
  };
}

export function blurIn(options: VariantFactoryOptions = {}): Variants {
  const { blur = 8, delay = 0, transition = TRANSITION.entrance } = options;
  return {
    hidden: { opacity: 0, filter: `blur(${blur}px)` },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: { ...transition, delay },
    },
    exit: {
      opacity: 0,
      filter: `blur(${blur}px)`,
      transition: TRANSITION.fadeExit,
    },
  };
}

/** Static presets for common entrance patterns */
export const entranceVariants = {
  fadeIn: fadeIn(),
  fadeUp: fadeUp(),
  fadeDown: fadeDown(),
  fadeLeft: fadeLeft(),
  fadeRight: fadeRight(),
  scaleIn: scaleIn(),
  scaleOut: scaleOut(),
  zoom: zoom(),
  rotate: rotateIn(),
  flip: flip(),
  blur: blurIn(),
} as const;

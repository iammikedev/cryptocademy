import type { Transition, Variants } from "motion/react";

export const SPRING_SOFT: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 28,
  mass: 0.8,
};

export const EASE_OUT_EXPO: Transition = {
  duration: 0.5,
  ease: [0.16, 1, 0.3, 1],
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: EASE_OUT_EXPO },
};

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: SPRING_SOFT },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: EASE_OUT_EXPO },
};

export const pulseGlow: Variants = {
  idle: { opacity: 0.45, scale: 1 },
  active: {
    opacity: [0.35, 0.7, 0.35],
    scale: [1, 1.04, 1],
    transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
  },
};

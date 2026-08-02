import type { Transition, Variants } from "motion/react";

export const SPRING_SOFT: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 28,
  mass: 0.8,
};

export const EASE_OUT_EXPO: Transition = {
  duration: 0.45,
  ease: [0.16, 1, 0.3, 1],
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: EASE_OUT_EXPO },
  exit: { opacity: 0, y: -8, transition: { duration: 0.22 } },
};

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: SPRING_SOFT },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.2 } },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

export const drawLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export const pulseGlow: Variants = {
  idle: { opacity: 0.45, scale: 1 },
  pulse: {
    opacity: [0.35, 0.75, 0.35],
    scale: [1, 1.03, 1],
    transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
  },
};

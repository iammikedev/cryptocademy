import type { Transition, Variants } from "motion/react";

import { DURATION } from "../constants";
import type { VariantFactoryOptions } from "../types";

const infinite = (transition: Transition): Transition => ({
  ...transition,
  repeat: Infinity,
  repeatType: "loop",
});

export function floating(options: VariantFactoryOptions & { amplitude?: number } = {}): Variants {
  const { amplitude = 8, transition } = options;
  return {
    animate: {
      y: [0, -amplitude, 0],
      transition: infinite({
        duration: 4,
        ease: "easeInOut",
        ...transition,
      }),
    },
  };
}

export function pulse(options: VariantFactoryOptions = {}): Variants {
  const { scale = 1.04 } = options;
  return {
    animate: {
      scale: [1, scale, 1],
      opacity: [1, 0.85, 1],
      transition: infinite({ duration: 2, ease: "easeInOut" }),
    },
  };
}

export function breathing(options: VariantFactoryOptions = {}): Variants {
  const { scale = 1.02 } = options;
  return {
    animate: {
      scale: [1, scale, 1],
      transition: infinite({ duration: 3.2, ease: "easeInOut" }),
    },
  };
}

export function infiniteRotation(options: VariantFactoryOptions = {}): Variants {
  const { transition } = options;
  return {
    animate: {
      rotate: 360,
      transition: infinite({
        duration: 1.2,
        ease: "linear",
        ...transition,
      }),
    },
  };
}

export function infiniteFloating(options: VariantFactoryOptions & { amplitude?: number } = {}): Variants {
  return floating({ amplitude: 10, ...options });
}

export function loadingDots(options: VariantFactoryOptions = {}): Variants {
  const { staggerChildren = 0.15 } = options;
  return {
    animate: {
      transition: {
        staggerChildren,
        repeat: Infinity,
        repeatDelay: 0.4,
      },
    },
  };
}

export function loadingDotItem(): Variants {
  return {
    animate: {
      y: [0, -6, 0],
      opacity: [0.4, 1, 0.4],
      transition: { duration: 0.6, ease: "easeInOut" },
    },
  };
}

export function shimmer(options: VariantFactoryOptions = {}): Variants {
  return {
    animate: {
      backgroundPosition: ["200% 0", "-200% 0"],
      transition: infinite({
        duration: 1.6,
        ease: "linear",
        ...options.transition,
      }),
    },
  };
}

export function mouseFollow(): Variants {
  return {
    rest: { x: 0, y: 0 },
    follow: { transition: { type: "spring", stiffness: 280, damping: 28 } },
  };
}

export function cursorGlow(): Variants {
  return {
    hidden: { opacity: 0, scale: 0.6 },
    visible: {
      opacity: 0.55,
      scale: 1,
      transition: { duration: DURATION.fast },
    },
  };
}

export const infiniteVariants = {
  floating: floating(),
  pulse: pulse(),
  breathing: breathing(),
  rotation: infiniteRotation(),
  infiniteFloating: infiniteFloating(),
  loadingDots: loadingDots(),
  loadingDotItem: loadingDotItem(),
  shimmer: shimmer(),
  mouseFollow: mouseFollow(),
  cursorGlow: cursorGlow(),
} as const;

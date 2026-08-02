import type { Variants } from "motion/react";

import { DISTANCE, DURATION } from "../constants";
import { TRANSITION } from "../transitions";
import type { VariantFactoryOptions } from "../types";

export function modalVariants(options: VariantFactoryOptions = {}): Variants {
  const { scale = 0.98, distance = DISTANCE.sm, transition = TRANSITION.modal } = options;
  return {
    hidden: { opacity: 0, scale, y: distance },
    visible: { opacity: 1, scale: 1, y: 0, transition },
    exit: { opacity: 0, scale, y: distance / 2, transition: TRANSITION.fadeExit },
  };
}

export function modalOverlayVariants(options: VariantFactoryOptions = {}): Variants {
  const { transition = TRANSITION.fadeFast } = options;
  return {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition },
    exit: { opacity: 0, transition: TRANSITION.fadeExit },
  };
}

export function drawerVariants(
  side: "left" | "right" | "bottom" | "top" = "right",
  options: VariantFactoryOptions = {},
): Variants {
  const { transition = TRANSITION.drawer } = options;
  const hidden = {
    left: { x: "-100%" },
    right: { x: "100%" },
    bottom: { y: "100%" },
    top: { y: "-100%" },
  }[side];

  return {
    hidden: { ...hidden, opacity: 0.98 },
    visible: { x: 0, y: 0, opacity: 1, transition },
    exit: { ...hidden, opacity: 0.98, transition: TRANSITION.fadeExit },
  };
}

export function sidebarVariants(options: VariantFactoryOptions = {}): Variants {
  const { transition = TRANSITION.sidebar } = options;
  return {
    hidden: { opacity: 0, x: -12 },
    visible: { opacity: 1, x: 0, transition },
    exit: { opacity: 0, x: -8, transition: TRANSITION.fadeExit },
  };
}

export function accordionContentVariants(options: VariantFactoryOptions = {}): Variants {
  const { transition = TRANSITION.accordion } = options;
  return {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto", transition },
    exit: { opacity: 0, height: 0, transition },
  };
}

export function tooltipVariants(options: VariantFactoryOptions = {}): Variants {
  const { distance = 4, transition = TRANSITION.tooltip } = options;
  return {
    hidden: { opacity: 0, y: distance, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition },
    exit: { opacity: 0, y: distance, transition: { duration: DURATION.instant } },
  };
}

export function toastVariants(options: VariantFactoryOptions = {}): Variants {
  const { distance = DISTANCE.md, transition = TRANSITION.toast } = options;
  return {
    hidden: { opacity: 0, y: distance, x: 0 },
    visible: { opacity: 1, y: 0, x: 0, transition },
    exit: { opacity: 0, transition: { duration: DURATION.fast } },
  };
}

export function skeletonVariants(options: VariantFactoryOptions = {}): Variants {
  const { transition = { duration: 1.4, repeat: Infinity, ease: "easeInOut" } } = options;
  return {
    hidden: { opacity: 0.45 },
    visible: {
      opacity: [0.45, 0.85, 0.45],
      transition,
    },
  };
}

export const overlayVariants = {
  modal: modalVariants(),
  modalOverlay: modalOverlayVariants(),
  drawerRight: drawerVariants("right"),
  drawerLeft: drawerVariants("left"),
  drawerBottom: drawerVariants("bottom"),
  sidebar: sidebarVariants(),
  accordion: accordionContentVariants(),
  tooltip: tooltipVariants(),
  toast: toastVariants(),
  skeleton: skeletonVariants(),
} as const;

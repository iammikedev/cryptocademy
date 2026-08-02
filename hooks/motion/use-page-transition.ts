"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";

import {
  PAGE,
  fadeIn,
  fadeUp,
  scaleIn,
  type PageTransitionStyle,
} from "@/lib/motion";

import { useReducedMotion } from "./use-reduced-motion";

export type UsePageTransitionOptions = {
  style?: PageTransitionStyle;
};

export type UsePageTransitionReturn = {
  /** Stable key for AnimatePresence — changes on route */
  key: string;
  pathname: string;
  initial: Record<string, number> | false;
  animate: Record<string, number>;
  exit: Record<string, number>;
  transition: { duration: number; ease: readonly number[] | string };
};

/**
 * Premium page transitions for App Router.
 * Pair with AnimatePresence mode="wait" and key={key}.
 * Supports browser back/forward via pathname changes.
 */
export function usePageTransition(
  options: UsePageTransitionOptions = {},
): UsePageTransitionReturn {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const style = options.style ?? "fade-up";

  return useMemo(() => {
    const variants = {
      fade: fadeIn(),
      "fade-up": fadeUp({ distance: PAGE.yOffset }),
      slide: fadeUp({ distance: 16 }),
      scale: scaleIn({ scale: PAGE.scaleFrom }),
    }[style];

    const hidden = typeof variants.hidden === "object" ? variants.hidden : { opacity: 0 };
    const visible =
      typeof variants.visible === "object" ? variants.visible : { opacity: 1 };
    const exit =
      typeof variants.exit === "object" ? variants.exit : { opacity: 0 };

    return {
      key: pathname,
      pathname,
      initial: reduce ? false : (hidden as Record<string, number>),
      animate: visible as Record<string, number>,
      exit: exit as Record<string, number>,
      transition: {
        duration: reduce ? 0 : PAGE.duration,
        ease: PAGE.ease,
      },
    };
  }, [pathname, reduce, style]);
}

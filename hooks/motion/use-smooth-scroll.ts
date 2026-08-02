"use client";

import { useCallback, useEffect } from "react";

import { useReducedMotion } from "./use-reduced-motion";

export type UseSmoothScrollOptions = {
  /** CSS selector or element */
  offset?: number;
  behavior?: ScrollBehavior;
};

export type UseSmoothScrollReturn = {
  scrollTo: (target: string | HTMLElement) => void;
  scrollToTop: () => void;
};

/**
 * Smooth scroll helper — falls back to auto under reduced motion.
 */
export function useSmoothScroll(
  options: UseSmoothScrollOptions = {},
): UseSmoothScrollReturn {
  const { offset = 0, behavior = "smooth" } = options;
  const reduce = useReducedMotion();
  const resolvedBehavior: ScrollBehavior = reduce ? "auto" : behavior;

  const scrollTo = useCallback(
    (target: string | HTMLElement) => {
      const el =
        typeof target === "string" ? document.querySelector(target) : target;
      if (!(el instanceof HTMLElement)) return;

      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: resolvedBehavior });
    },
    [offset, resolvedBehavior],
  );

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: resolvedBehavior });
  }, [resolvedBehavior]);

  useEffect(() => {
    if (reduce) return;
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, [reduce]);

  return { scrollTo, scrollToTop };
}

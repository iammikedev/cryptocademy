/**
 * Interaction patterns for Crypto Futures Academy.
 * Prefer `@/components/motion` + `@/lib/motion` for new work.
 */
"use client";

import type { ReactNode } from "react";

import { FadeIn, type FadeInProps } from "@/components/motion/reveal";
import { DURATION, EASE, TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/utils";

export { FadeIn, type FadeInProps };

type InteractiveSurfaceProps = {
  children: ReactNode;
  className?: string;
};

/** Hover wash for clickable cards — CSS tokens; Motion optional */
export function InteractiveSurface({ children, className }: InteractiveSurfaceProps) {
  return (
    <div className={cn("surface-interactive rounded-xl border border-border bg-card", className)}>
      {children}
    </div>
  );
}

/** Modal present/dismiss timings */
export const modalMotion = {
  overlay: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: TRANSITION.fadeFast,
  },
  content: {
    initial: { opacity: 0, scale: 0.98, y: 8 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.98 },
    transition: TRANSITION.modal,
  },
} as const;

/** Toast slide-in from bottom-right */
export const toastMotion = {
  initial: { opacity: 0, y: 12, x: 0 },
  animate: { opacity: 1, y: 0, x: 0 },
  exit: { opacity: 0, transition: { duration: DURATION.fast } },
  transition: { duration: DURATION.normal, ease: EASE.out },
} as const;

/** Sidebar width animation — apply to layout container */
export const sidebarTransition = {
  transition: `width var(--duration-moderate) var(--ease-standard)`,
} as const;

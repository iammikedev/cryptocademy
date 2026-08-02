"use client";

import { AnimatePresence, motion, type Transition } from "motion/react";
import type { ReactNode } from "react";

import { usePageTransition } from "@/hooks/motion/use-page-transition";
import type { PageTransitionStyle } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type PageTransitionProps = {
  children: ReactNode;
  className?: string;
  style?: PageTransitionStyle;
  /** AnimatePresence mode — wait avoids overlap flashes */
  mode?: "sync" | "wait" | "popLayout";
};

/**
 * Premium route transition wrapper.
 * Place inside a layout or page; uses pathname as AnimatePresence key
 * so browser back/forward animate correctly. Persistent chrome stays outside.
 */
export function PageTransition({
  children,
  className,
  style = "fade-up",
  mode = "wait",
}: PageTransitionProps) {
  const transition = usePageTransition({ style });

  return (
    <AnimatePresence mode={mode} initial={false}>
      <motion.div
        key={transition.key}
        className={cn("min-h-0 w-full", className)}
        initial={transition.initial}
        animate={transition.animate}
        exit={transition.exit}
        transition={transition.transition as Transition}
        style={{ willChange: "opacity, transform" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

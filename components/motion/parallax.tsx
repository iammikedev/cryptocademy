"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useParallax, type UseParallaxOptions } from "@/hooks/motion/use-parallax";
import { useFloatingAnimation } from "@/hooks/motion/use-floating-animation";
import { cn } from "@/lib/utils";

export type ParallaxProps = UseParallaxOptions & {
  children: ReactNode;
  className?: string;
};

/** Parallax layer — wrap background / foreground / image / text */
export function Parallax({ children, className, ...options }: ParallaxProps) {
  const { ref, style } = useParallax(options);

  return (
    <motion.div
      ref={ref}
      className={cn("transform-gpu will-change-transform", className)}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export type FloatingProps = {
  children: ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
};

export function Floating({
  children,
  className,
  amplitude = 8,
  duration = 4,
  delay = 0,
}: FloatingProps) {
  const { animate, transition } = useFloatingAnimation({ amplitude, duration, delay });

  return (
    <motion.div
      className={cn("transform-gpu", className)}
      animate={animate || undefined}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

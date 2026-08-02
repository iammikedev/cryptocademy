"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useCallback, useRef, type PointerEvent, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** Pull strength 0–1 (marketing CTAs only) */
  strength?: number;
};

/**
 * Magnetic hover — pulls element toward cursor.
 * Use on marketing CTAs only — never inside dense trading panels.
 */
export function Magnetic({ children, className, strength = 0.35 }: MagneticProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING.smooth);
  const springY = useSpring(y, SPRING.smooth);

  const onMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (reduce) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      x.set(dx * strength);
      y.set(dy * strength);
    },
    [reduce, strength, x, y],
  );

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      className={cn("inline-flex transform-gpu", className)}
      style={reduce ? undefined : { x: springX, y: springY }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

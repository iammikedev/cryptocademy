"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  type HTMLMotionProps,
} from "motion/react";
import { useCallback, useRef, type PointerEvent, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { SPRING, cardHover } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type MotionCardProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  className?: string;
  /** Lift distance on hover (px) */
  lift?: number;
  /** Subtle 3D tilt toward pointer */
  tilt?: boolean;
  /** Spotlight / mouse lighting */
  lighting?: boolean;
  /** Soft glow border on hover */
  glow?: boolean;
  /** Max tilt degrees */
  tiltMax?: number;
};

/**
 * Interactive card — lift, optional tilt, glow, and pointer lighting.
 * All effects respect reduced motion and are configurable.
 */
export function MotionCard({
  children,
  className,
  lift = 2,
  tilt = false,
  lighting = false,
  glow = false,
  tiltMax = 6,
  ...rest
}: MotionCardProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const background = useMotionTemplate`radial-gradient(400px circle at ${glowX}% ${glowY}%, color-mix(in oklch, var(--primary) 18%, transparent), transparent 55%)`;

  const onMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (reduce || (!tilt && !lighting)) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      if (tilt) {
        rotateX.set((0.5 - py) * tiltMax);
        rotateY.set((px - 0.5) * tiltMax);
      }
      if (lighting) {
        glowX.set(px * 100);
        glowY.set(py * 100);
      }
    },
    [reduce, tilt, lighting, tiltMax, rotateX, rotateY, glowX, glowY],
  );

  const onLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    glowX.set(50);
    glowY.set(50);
  }, [rotateX, rotateY, glowX, glowY]);

  return (
    <motion.div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card p-4",
        "transform-gpu will-change-transform",
        glow &&
          "hover:shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_35%,transparent),0_12px_40px_-12px_color-mix(in_oklch,var(--primary)_25%,transparent)]",
        className,
      )}
      variants={reduce ? undefined : cardHover({ lift })}
      initial="rest"
      whileHover={reduce ? undefined : "hover"}
      style={
        reduce
          ? undefined
          : {
              rotateX: tilt ? rotateX : 0,
              rotateY: tilt ? rotateY : 0,
              transformPerspective: 900,
            }
      }
      transition={SPRING.gentle}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {lighting && !reduce ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{ background }}
        />
      ) : null}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

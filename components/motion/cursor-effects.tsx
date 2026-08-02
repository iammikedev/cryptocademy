"use client";

import { motion, useMotionTemplate } from "motion/react";
import { useRef, type ReactNode } from "react";

import { useMousePosition } from "@/hooks/motion/use-mouse-position";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

export type CursorGlowProps = {
  children?: ReactNode;
  className?: string;
  /** Glow diameter px */
  size?: number;
  /** Opacity 0–1 */
  intensity?: number;
};

/** Soft accent glow that follows the pointer within a region */
export function CursorGlow({
  children,
  className,
  size = 280,
  intensity = 0.35,
}: CursorGlowProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { x, y, onPointerMove, onPointerLeave } = useMousePosition({
    ref,
    enabled: !reduce,
  });
  const background = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, color-mix(in oklch, var(--primary) ${intensity * 100}%, transparent), transparent 70%)`;

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {!reduce ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{ background }}
        />
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export type SpotlightProps = {
  children: ReactNode;
  className?: string;
};

/** Hover spotlight wash over children */
export function Spotlight({ children, className }: SpotlightProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { x, y, onPointerMove, onPointerLeave } = useMousePosition({
    ref,
    enabled: !reduce,
  });
  const background = useMotionTemplate`radial-gradient(240px circle at ${x}px ${y}px, color-mix(in oklch, var(--foreground) 8%, transparent), transparent 60%)`;

  return (
    <div
      ref={ref}
      className={cn("group relative overflow-hidden rounded-xl", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {!reduce ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[var(--duration-fast)] group-hover:opacity-100"
          style={{ background }}
        />
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

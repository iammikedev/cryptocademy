"use client";

import { motion, useScroll, useSpring } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { ProgressTone } from "@/lib/motion";

const toneClass: Record<ProgressTone, string> = {
  neutral: "bg-primary",
  profit: "bg-[var(--chart-up)]",
  loss: "bg-[var(--chart-down)]",
  warning: "bg-warning",
};

export type AnimatedProgressProps = {
  value: number;
  className?: string;
  tone?: ProgressTone;
  label?: string;
};

export function AnimatedProgress({
  value,
  className,
  tone = "neutral",
  label,
}: AnimatedProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {label ? (
        <div className="flex justify-between type-caption text-muted-foreground">
          <span>{label}</span>
          <span className="tabular-nums">{Math.round(clamped)}%</span>
        </div>
      ) : null}
      <div
        className="h-2 overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
      >
        <motion.div
          className={cn("h-full rounded-full", toneClass[tone])}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export type CircularProgressProps = {
  value: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
  tone?: ProgressTone;
};

export function CircularProgress({
  value,
  size = 64,
  strokeWidth = 4,
  className,
  label,
  tone = "neutral",
}: CircularProgressProps) {
  const reduce = useReducedMotion();
  const clamped = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const stroke =
    tone === "profit"
      ? "var(--chart-up)"
      : tone === "loss"
        ? "var(--chart-down)"
        : tone === "warning"
          ? "var(--warning)"
          : "var(--primary)";

  return (
    <div className={cn("relative inline-flex", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--secondary)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: reduce ? offset : offset }}
          transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center type-caption tabular-nums"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
      >
        {Math.round(clamped)}%
      </span>
    </div>
  );
}

export type ScrollProgressProps = {
  className?: string;
  /** sticky | fixed top bar */
  position?: "fixed" | "sticky";
};

/** Global reading progress bar */
export function ScrollProgress({ className, position = "fixed" }: ScrollProgressProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={cn(
        "left-0 right-0 top-0 z-50 h-0.5 origin-left bg-primary",
        position === "fixed" ? "fixed" : "sticky",
        className,
      )}
      style={{ scaleX: reduce ? scrollYProgress : scaleX }}
      role="progressbar"
      aria-label="Reading progress"
    />
  );
}

export type LessonProgressProps = AnimatedProgressProps;
export const LessonProgress = AnimatedProgress;
export const CourseProgress = AnimatedProgress;
export const TradeProgress = AnimatedProgress;

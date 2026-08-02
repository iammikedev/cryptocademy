"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { infiniteRotation, loadingDotItem, loadingDots } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type MotionSkeletonProps = {
  className?: string;
};

export function MotionSkeleton({ className }: MotionSkeletonProps) {
  return (
    <div
      className={cn("skeleton h-4 w-full rounded-md", className)}
      role="status"
      aria-label="Loading"
    />
  );
}

export type SpinnerProps = {
  className?: string;
  size?: number;
};

export function Spinner({ className, size = 24 }: SpinnerProps) {
  const reduce = useReducedMotion();

  return (
    <motion.span
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block rounded-full border-2 border-muted-foreground/25 border-t-primary",
        className,
      )}
      style={{ width: size, height: size }}
      variants={reduce ? undefined : infiniteRotation()}
      animate={reduce ? undefined : "animate"}
    />
  );
}

export type LogoLoaderProps = {
  className?: string;
  label?: string;
};

export function LogoLoader({ className, label = "Loading" }: LogoLoaderProps) {
  const reduce = useReducedMotion();

  return (
    <div className={cn("flex flex-col items-center gap-3", className)} role="status" aria-label={label}>
      <motion.div
        className="flex size-12 items-center justify-center rounded-xl border border-border bg-card font-semibold tracking-tight"
        animate={reduce ? undefined : { scale: [1, 1.04, 1], opacity: [0.85, 1, 0.85] }}
        transition={reduce ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        CFA
      </motion.div>
      <span className="type-caption text-muted-foreground">{label}</span>
    </div>
  );
}

export type ProgressLoaderProps = {
  value: number;
  className?: string;
  label?: string;
};

export function ProgressLoader({ value, className, label }: ProgressLoaderProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={cn("w-full space-y-2", className)}>
      {label ? (
        <div className="flex justify-between type-caption text-muted-foreground">
          <span>{label}</span>
          <span className="tabular-nums">{Math.round(clamped)}%</span>
        </div>
      ) : null}
      <div
        className="h-1.5 overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
      >
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export type ShimmerBarProps = {
  className?: string;
};

export function ShimmerBar({ className }: ShimmerBarProps) {
  return <div className={cn("shimmer h-10 w-full rounded-lg", className)} aria-hidden />;
}

export type WaveLoaderProps = {
  className?: string;
  bars?: number;
};

export function WaveLoader({ className, bars = 5 }: WaveLoaderProps) {
  const reduce = useReducedMotion();

  return (
    <div className={cn("flex h-8 items-end gap-1", className)} role="status" aria-label="Loading">
      {Array.from({ length: bars }).map((_, i) => (
        <motion.span
          key={i}
          className="w-1 rounded-sm bg-primary"
          animate={reduce ? { height: 12 } : { height: [8, 28, 8] }}
          transition={
            reduce
              ? undefined
              : { duration: 0.8, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }
          }
        />
      ))}
    </div>
  );
}

export type LoadingDotsProps = {
  className?: string;
};

export function LoadingDots({ className }: LoadingDotsProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn("flex items-center gap-1", className)}
      variants={reduce ? undefined : loadingDots()}
      animate={reduce ? undefined : "animate"}
      role="status"
      aria-label="Loading"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-foreground"
          variants={reduce ? undefined : loadingDotItem()}
        />
      ))}
    </motion.div>
  );
}

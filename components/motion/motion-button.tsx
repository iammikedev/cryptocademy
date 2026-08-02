"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";

import { buttonHover, SPRING } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

export type MotionButtonState = "idle" | "loading" | "success" | "error";

export type MotionButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children: ReactNode;
  className?: string;
  state?: MotionButtonState;
};

/**
 * Animated button — hover lift, press, focus ring, loading / success / error.
 * No elastic bounce (professional trading-education tone).
 * For magnetic pull, wrap with `<Magnetic>`.
 */
export function MotionButton({
  children,
  className,
  state = "idle",
  disabled,
  ...rest
}: MotionButtonProps) {
  const reduce = useReducedMotion();
  const isDisabled = disabled || state === "loading";

  return (
    <motion.button
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:pointer-events-none disabled:opacity-50",
        state === "success" && "bg-[var(--chart-up)] text-primary-foreground",
        state === "error" && "bg-destructive text-destructive-foreground",
        className,
      )}
      variants={reduce ? undefined : buttonHover()}
      initial="rest"
      whileHover={isDisabled || reduce ? undefined : "hover"}
      whileTap={isDisabled || reduce ? undefined : "tap"}
      whileFocus="focus"
      animate={isDisabled ? "disabled" : "rest"}
      transition={SPRING.snappy}
      disabled={isDisabled}
      aria-busy={state === "loading" || undefined}
      aria-disabled={isDisabled || undefined}
      {...rest}
    >
      {state === "loading" ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden />
          <span>{children}</span>
        </>
      ) : (
        children
      )}
    </motion.button>
  );
}

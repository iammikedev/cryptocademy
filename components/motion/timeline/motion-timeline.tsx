"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { STAGGER } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { TimelineOrientation } from "@/lib/motion";

export type TimelineStep = {
  id: string;
  title: string;
  description?: string;
  status?: "pending" | "active" | "complete";
};

export type MotionTimelineProps = {
  steps: TimelineStep[];
  orientation?: TimelineOrientation;
  className?: string;
  /** 0–1 scroll/step progress override */
  progress?: number;
};

export function MotionTimeline({
  steps,
  orientation = "vertical",
  className,
  progress,
}: MotionTimelineProps) {
  const reduce = useReducedMotion();
  const isHorizontal = orientation === "horizontal";
  const derivedProgress =
    progress ??
    steps.filter((s) => s.status === "complete").length / Math.max(steps.length, 1);

  return (
    <div
      className={cn(
        "relative",
        isHorizontal ? "flex items-start gap-4" : "space-y-0",
        className,
      )}
      role="list"
      aria-label="Timeline"
    >
      <div
        className={cn(
          "absolute bg-secondary",
          isHorizontal
            ? "left-0 right-0 top-3 h-0.5"
            : "bottom-2 left-[11px] top-2 w-0.5",
        )}
        aria-hidden
      >
        <motion.div
          className={cn("bg-primary", isHorizontal ? "h-full origin-left" : "w-full origin-top")}
          initial={isHorizontal ? { scaleX: 0 } : { scaleY: 0 }}
          animate={
            isHorizontal
              ? { scaleX: derivedProgress }
              : { scaleY: derivedProgress }
          }
          transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {steps.map((step, i) => {
        const done = step.status === "complete";
        const active = step.status === "active";
        return (
          <motion.div
            key={step.id}
            role="listitem"
            className={cn(
              "relative flex gap-3",
              isHorizontal ? "flex-1 flex-col items-center text-center" : "pb-8 pl-8",
            )}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: reduce ? 0 : i * STAGGER.normal }}
          >
            <span
              className={cn(
                "absolute z-10 flex size-6 items-center justify-center rounded-full border text-[10px] font-medium",
                isHorizontal ? "top-0" : "left-0 top-0",
                done && "border-primary bg-primary text-primary-foreground",
                active && "border-primary bg-background text-primary",
                !done && !active && "border-border bg-background text-muted-foreground",
              )}
              aria-current={active ? "step" : undefined}
            >
              {i + 1}
            </span>
            <div className={cn(isHorizontal && "mt-8")}>
              <p className="type-body-sm font-medium">{step.title}</p>
              {step.description ? (
                <p className="type-caption mt-1 text-muted-foreground">{step.description}</p>
              ) : null}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

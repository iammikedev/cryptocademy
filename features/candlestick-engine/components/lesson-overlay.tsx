"use client";

import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { useLessonStore } from "../stores/lesson-store";

interface LessonOverlayProps {
  className?: string;
}

export function LessonOverlay({ className }: LessonOverlayProps) {
  const explanation = useLessonStore((s) => s.explanation);
  const clearExplanation = useLessonStore((s) => s.clearExplanation);
  const nextAction = useLessonStore((s) => s.nextAction);
  const reducedMotion = useReducedMotion();

  if (!explanation) return null;

  return (
    <AnimatePresence>
      <motion.aside
        key={explanation.title}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: 4 }}
        transition={{ duration: 0.28 }}
        className={cn(
          "absolute bottom-4 left-4 right-4 z-10 max-w-md rounded-xl border border-border/50 bg-[var(--glass-bg-strong)] p-4 shadow-[var(--elevation-floating)] backdrop-blur-[var(--glass-blur-strong)]",
          className,
        )}
        aria-live="polite"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Lesson
        </p>
        <h3 className="mt-1 text-sm font-semibold text-foreground">{explanation.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{explanation.body}</p>
        <div className="mt-3 flex gap-2">
          <Button
            type="button"
            size="sm"
            onClick={() => {
              clearExplanation();
              nextAction();
            }}
          >
            Continue
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={clearExplanation}>
            Dismiss
          </Button>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}

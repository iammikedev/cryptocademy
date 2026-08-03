"use client";

import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { useQuizStore } from "../stores/quiz-store";

interface QuizOverlayProps {
  className?: string;
}

export function QuizOverlay({ className }: QuizOverlayProps) {
  const question = useQuizStore((s) => s.question);
  const result = useQuizStore((s) => s.result);
  const selectedIndices = useQuizStore((s) => s.selectedIndices);
  const submit = useQuizStore((s) => s.submit);
  const reset = useQuizStore((s) => s.reset);
  const reducedMotion = useReducedMotion();

  if (!question) return null;

  return (
    <AnimatePresence>
      <motion.aside
        key={question.id}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: 4 }}
        transition={{ duration: 0.28 }}
        className={cn(
          "absolute top-4 left-4 z-10 max-w-sm rounded-xl border border-border/50 bg-[var(--glass-bg-strong)] p-4 shadow-[var(--elevation-floating)] backdrop-blur-[var(--glass-blur-strong)]",
          className,
        )}
        aria-live="polite"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Quiz · {question.type.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-foreground">{question.prompt}</h3>

        {selectedIndices.length > 0 && (
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Selected: {selectedIndices.map((i) => i + 1).join(", ")}
          </p>
        )}

        {result ? (
          <div className="mt-3 space-y-2">
            <p
              className={cn(
                "text-sm font-medium",
                result.correct ? "text-emerald-400" : "text-rose-400",
              )}
            >
              {result.correct ? "Correct!" : "Not quite — try again."}
            </p>
            <p className="text-xs text-muted-foreground">{question.explanation}</p>
            <Button type="button" size="sm" variant="outline" onClick={reset}>
              Reset
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            size="sm"
            className="mt-3"
            disabled={selectedIndices.length === 0}
            onClick={submit}
          >
            Check answer
          </Button>
        )}
      </motion.aside>
    </AnimatePresence>
  );
}

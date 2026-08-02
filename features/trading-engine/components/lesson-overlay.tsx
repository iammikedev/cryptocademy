"use client";

import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { useScenario } from "../hooks/use-scenario";
import { useEngineUiStore } from "../stores/ui-store";

interface LessonOverlayProps {
  className?: string;
}

export function LessonOverlay({ className }: LessonOverlayProps) {
  const { active, activeCheckpointId } = useScenario();
  const visible = useEngineUiStore((s) => s.lessonOverlayVisible);
  const reducedMotion = useReducedMotion();

  const checkpoint = active?.checkpoints.find((c) => c.id === activeCheckpointId) ?? null;

  if (!visible || !checkpoint) return null;

  return (
    <AnimatePresence>
      <motion.aside
        key={checkpoint.id}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: 4 }}
        transition={{ duration: 0.28 }}
        className={cn(
          "pointer-events-none absolute bottom-4 left-4 right-4 z-10 max-w-md rounded-xl border border-border/50 bg-[var(--glass-bg-strong)] p-4 shadow-[var(--elevation-floating)] backdrop-blur-[var(--glass-blur-strong)]",
          className,
        )}
        aria-live="polite"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Checkpoint · {checkpoint.expectedAction.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-foreground">{checkpoint.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{checkpoint.description}</p>
      </motion.aside>
    </AnimatePresence>
  );
}

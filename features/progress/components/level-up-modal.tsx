"use client";

import { motion, useReducedMotion } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { ConfettiBurst } from "@/features/progress/components/confetti-burst";
import { useNotificationStore } from "@/features/progress/stores/notification-store";
import { AnimatedCounter } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Full-screen level-up celebration.
 * Sound hook placeholder: call `playLevelUpSound?.()` when audio assets exist.
 */
export function LevelUpModal({ playSound }: { playSound?: () => void }) {
  const reduce = useReducedMotion();
  const pendingLevelUp = useNotificationStore((state) => state.pendingLevelUp);
  const setPendingLevelUp = useNotificationStore((state) => state.setPendingLevelUp);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pendingLevelUp) {
      setOpen(true);
      playSound?.();
    }
  }, [pendingLevelUp, playSound]);

  if (!open || !pendingLevelUp) return null;

  function dismiss() {
    setOpen(false);
    setPendingLevelUp(null);
  }

  const unlocks = [
    ...pendingLevelUp.unlocks.themes.map((item) => `Theme: ${item}`),
    ...pendingLevelUp.unlocks.simulations.map((item) => `Simulation: ${item}`),
    ...pendingLevelUp.unlocks.lessons.map((item) => `Lessons: ${item}`),
    ...pendingLevelUp.unlocks.quizzes.map((item) => `Quiz: ${item}`),
    ...pendingLevelUp.unlocks.replay.map((item) => `Replay: ${item}`),
    ...pendingLevelUp.unlocks.psychology.map((item) => `Psychology: ${item}`),
    `Profile border: ${pendingLevelUp.unlocks.profileBorder}`,
  ];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-up-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-label="Dismiss level up"
        onClick={dismiss}
      />
      <ConfettiBurst active={open} />
      <motion.div
        className={cn(
          "relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-white/10",
          "bg-[oklch(0.18_0.02_255_/_0.92)] p-6 shadow-[0_0_80px_oklch(0.55_0.12_165_/_0.35)]",
        )}
        initial={reduce ? false : { opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 18 }}
      >
        {!reduce ? (
          <motion.div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,oklch(0.7_0.12_165_/_0.35),transparent_60%)]"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            aria-hidden="true"
          />
        ) : null}

        <button
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground hover:text-foreground"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        <div className="relative flex flex-col items-center gap-4 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-[var(--accent)]/20 text-[var(--accent)]">
            <Sparkles className="size-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Level up</p>
            <h2 id="level-up-title" className="mt-1 text-3xl font-semibold text-foreground">
              Level <AnimatedCounter to={pendingLevelUp.level} />
            </h2>
            <p className="mt-1 text-lg text-[var(--accent)]">{pendingLevelUp.title}</p>
            <p className="mt-2 text-sm text-muted-foreground">{pendingLevelUp.reward}</p>
          </div>

          <ul className="w-full space-y-2 rounded-xl border border-white/8 bg-white/[0.03] p-4 text-left text-sm">
            {unlocks.map((item) => (
              <li key={item} className="text-muted-foreground">
                <span className="text-foreground">Unlocked</span> — {item}
              </li>
            ))}
          </ul>

          <Button type="button" size="lg" onClick={dismiss} className="w-full sm:w-auto">
            Continue
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

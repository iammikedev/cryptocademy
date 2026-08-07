"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Award, BookOpen, Flame, Sparkles, Target, Trophy, Zap } from "lucide-react";
import { useEffect } from "react";
import type { LucideIcon } from "lucide-react";

import { useNotificationStore } from "@/features/progress/stores/notification-store";
import type { ProgressionNotificationKind } from "@/features/progress/types/mission";
import { cn } from "@/lib/utils";

const KIND_ICON: Record<ProgressionNotificationKind, LucideIcon> = {
  "achievement-unlocked": Trophy,
  "xp-gained": Zap,
  "level-up": Sparkles,
  "mission-complete": Award,
  "challenge-ready": Target,
  "lesson-unlocked": BookOpen,
  "check-in": Flame,
};

export function ProgressionToasts() {
  const reduce = useReducedMotion();
  const queue = useNotificationStore((state) => state.queue);
  const dismissNotification = useNotificationStore((state) => state.dismissNotification);

  useEffect(() => {
    if (queue.length === 0) return;
    const latest = queue[queue.length - 1];
    if (!latest) return;
    const timer = window.setTimeout(() => dismissNotification(latest.id), 4200);
    return () => window.clearTimeout(timer);
  }, [queue, dismissNotification]);

  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-[55] flex w-[min(100vw-2rem,22rem)] flex-col gap-2"
      aria-live="polite"
      aria-relevant="additions"
    >
      <AnimatePresence initial={false}>
        {queue.map((item) => {
          const Icon = KIND_ICON[item.kind];
          return (
            <motion.div
              key={item.id}
              layout
              initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className={cn(
                "pointer-events-auto rounded-xl border border-white/10 bg-[oklch(0.2_0.02_255_/_0.92)] p-3 shadow-lg backdrop-blur-md",
              )}
            >
              <button
                type="button"
                className="flex w-full items-start gap-3 text-left"
                onClick={() => dismissNotification(item.id)}
                aria-label={`Dismiss ${item.title}`}
              >
                <span className="mt-0.5 rounded-md bg-[var(--accent)]/15 p-1.5 text-[var(--accent)]">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-foreground">{item.title}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{item.description}</span>
                  {item.xp ? (
                    <span className="mt-1 block text-xs font-semibold text-[var(--accent)]">+{item.xp} XP</span>
                  ) : null}
                </span>
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

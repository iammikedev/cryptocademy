"use client";

import { motion, useReducedMotion } from "motion/react";
import { Flame } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import { cn } from "@/lib/utils";

interface StreakWidgetProps {
  className?: string;
}

export function StreakWidget({ className }: StreakWidgetProps) {
  const streakDays = useProgressStore((state) => state.streakDays);
  const streaks = useProgressStore((state) => state.streaks);
  const dailyGoalDone = useProgressStore((state) => state.dailyGoalDone);
  const loginStreak = Math.max(streakDays, streaks.login);
  const isHot = loginStreak >= 3;
  const reduce = useReducedMotion();

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="relative flex items-center gap-3 px-4 py-3">
        <motion.span
          className={cn(
            "flex size-10 items-center justify-center rounded-full",
            loginStreak > 0
              ? "bg-[var(--chart-vwap)]/15 text-[var(--chart-vwap)]"
              : "bg-muted text-muted-foreground",
          )}
          animate={
            reduce || loginStreak === 0
              ? undefined
              : { scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }
          }
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <Flame className="size-5" />
        </motion.span>
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-semibold text-foreground">
            {loginStreak > 0 ? `${loginStreak}-day learning streak` : "Start your streak"}
          </span>
          <span className="text-xs text-muted-foreground">
            {dailyGoalDone
              ? "Today's goal complete"
              : "Complete a lesson today to keep it going"}
          </span>
          <span className="mt-1 truncate text-[11px] text-muted-foreground">
            Lesson {streaks.lesson} · Practice {streaks.practice} · Journal {streaks.journal} ·
            Replay {streaks.replay} · Weekly {streaks.weekly}
          </span>
        </div>
        {isHot ? (
          <Badge variant="outline" className="ml-auto shrink-0">
            Hot streak
          </Badge>
        ) : null}
      </CardContent>
    </Card>
  );
}

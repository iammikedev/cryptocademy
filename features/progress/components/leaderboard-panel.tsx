"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildLeaderboards } from "@/features/progress/data/leaderboard-mock";
import { useDiscipline } from "@/features/progress/hooks/use-discipline";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import type { LeaderboardCategory } from "@/features/progress/types/leaderboard";
import { LEADERBOARD_CATEGORY_META } from "@/features/progress/types/leaderboard";
import { cn } from "@/lib/utils";

const CATEGORIES = Object.keys(LEADERBOARD_CATEGORY_META) as LeaderboardCategory[];

export function LeaderboardPanel() {
  const reduce = useReducedMotion();
  const [category, setCategory] = useState<LeaderboardCategory>("lessons-completed");
  const counters = useProgressStore((state) => state.counters);
  const streaks = useProgressStore((state) => state.streaks);
  const { score } = useDiscipline();

  const boards = useMemo(() => {
    const quizAccuracy =
      counters.quizScoreCount > 0
        ? Math.round(counters.quizScoreSum / counters.quizScoreCount)
        : 0;
    const replayAccuracy =
      counters.replaysFinished > 0
        ? Math.round(counters.replayAccuracySum / counters.replaysFinished)
        : 0;

    return buildLeaderboards({
      "lessons-completed": counters.lessonsCompleted,
      "quiz-accuracy": quizAccuracy,
      "learning-streak": Math.max(streaks.login, streaks.lesson),
      "journal-entries": counters.journalEntries,
      "replay-accuracy": replayAccuracy,
      "discipline-score": score,
    });
  }, [counters, streaks, score]);

  const board = boards.find((item) => item.category === category) ?? boards[0]!;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Process leaderboard</CardTitle>
        <p className="text-sm text-muted-foreground">
          Ranked by learning and discipline — never by profit or leverage.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Leaderboard category">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                "rounded-md border px-2.5 py-1.5 text-xs transition-colors",
                category === item
                  ? "border-primary bg-primary/15 text-foreground"
                  : "border-white/10 text-muted-foreground hover:bg-white/5",
              )}
            >
              {LEADERBOARD_CATEGORY_META[item].label}
            </button>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">{board.description}</p>

        <ul className="flex flex-col gap-2" aria-label={board.label}>
          {board.entries.slice(0, 8).map((entry, index) => (
            <motion.li
              key={entry.id}
              initial={reduce ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
              className={cn(
                "flex items-center gap-3 rounded-lg border px-3 py-2",
                entry.isCurrentUser
                  ? "border-primary/40 bg-primary/10"
                  : "border-white/8 bg-white/[0.02]",
              )}
            >
              <span className="w-6 text-sm font-semibold tabular-nums text-muted-foreground">
                {entry.rank}
              </span>
              <div
                className="flex size-8 items-center justify-center rounded-full bg-muted text-xs font-semibold"
                aria-hidden="true"
              >
                {entry.displayName.slice(0, 1)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {entry.displayName}
                  {entry.isCurrentUser ? " (you)" : ""}
                </p>
                <p className="text-xs text-muted-foreground">
                  Lv {entry.level} · {entry.levelTitle}
                </p>
              </div>
              <Badge variant="outline" className="tabular-nums">
                {entry.value}
                {board.unit === "%" ? "%" : ""}
              </Badge>
            </motion.li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

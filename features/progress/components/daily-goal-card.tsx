"use client";

import { Minus, Plus, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useProgressStore } from "@/features/progress/stores/progress-store";

interface DailyGoalCardProps {
  className?: string;
}

export function DailyGoalCard({ className }: DailyGoalCardProps) {
  const lessonsCompletedToday = useProgressStore((state) => state.lessonsCompletedToday);
  const dailyGoalTarget = useProgressStore((state) => state.dailyGoalTarget);
  const setDailyGoalTarget = useProgressStore((state) => state.setDailyGoalTarget);

  const complete = lessonsCompletedToday >= dailyGoalTarget;
  const progressPercent = Math.min(100, (lessonsCompletedToday / dailyGoalTarget) * 100);

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Target className="size-4 text-primary" aria-hidden="true" />
          Daily goal
        </CardTitle>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-6"
            onClick={() => setDailyGoalTarget(dailyGoalTarget - 1)}
            aria-label="Decrease daily goal"
          >
            <Minus className="size-3" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-6"
            onClick={() => setDailyGoalTarget(dailyGoalTarget + 1)}
            aria-label="Increase daily goal"
          >
            <Plus className="size-3" aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between text-sm">
          <span className="tabular-nums text-foreground">
            {lessonsCompletedToday} / {dailyGoalTarget} lesson{dailyGoalTarget === 1 ? "" : "s"}
          </span>
          <span className="text-xs text-muted-foreground">{complete ? "Goal met" : "Keep going"}</span>
        </div>
        <Progress value={progressPercent} />
      </CardContent>
    </Card>
  );
}

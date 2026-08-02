"use client";

import { CalendarRange, Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useProgressStore } from "@/features/progress/stores/progress-store";

interface WeeklyGoalCardProps {
  className?: string;
}

export function WeeklyGoalCard({ className }: WeeklyGoalCardProps) {
  const weeklyCompletions = useProgressStore((state) => state.weeklyCompletions);
  const weeklyGoalTarget = useProgressStore((state) => state.weeklyGoalTarget);
  const setWeeklyGoalTarget = useProgressStore((state) => state.setWeeklyGoalTarget);

  const complete = weeklyCompletions >= weeklyGoalTarget;
  const progressPercent = Math.min(100, (weeklyCompletions / weeklyGoalTarget) * 100);

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <CalendarRange className="size-4 text-primary" aria-hidden="true" />
          Weekly goal
        </CardTitle>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-6"
            onClick={() => setWeeklyGoalTarget(weeklyGoalTarget - 1)}
            aria-label="Decrease weekly goal"
          >
            <Minus className="size-3" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-6"
            onClick={() => setWeeklyGoalTarget(weeklyGoalTarget + 1)}
            aria-label="Increase weekly goal"
          >
            <Plus className="size-3" aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between text-sm">
          <span className="tabular-nums text-foreground">
            {weeklyCompletions} / {weeklyGoalTarget} lessons this week
          </span>
          <span className="text-xs text-muted-foreground">{complete ? "Goal met" : "Keep going"}</span>
        </div>
        <Progress value={progressPercent} />
      </CardContent>
    </Card>
  );
}

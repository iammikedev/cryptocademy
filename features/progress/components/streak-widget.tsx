"use client";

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
  const dailyGoalDone = useProgressStore((state) => state.dailyGoalDone);
  const isHot = streakDays >= 3;

  return (
    <Card className={cn(className)}>
      <CardContent className="flex items-center gap-3 px-4 py-3">
        <Flame
          className={cn("size-5", streakDays > 0 ? "text-[var(--chart-vwap)]" : "text-muted-foreground")}
          aria-hidden="true"
        />
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">
            {streakDays > 0 ? `${streakDays}-day streak` : "Start your streak"}
          </span>
          <span className="text-xs text-muted-foreground">
            {dailyGoalDone ? "Today's goal complete" : "Complete a lesson today to keep it going"}
          </span>
        </div>
        {isHot ? (
          <Badge variant="outline" className="ml-auto">
            Hot streak
          </Badge>
        ) : null}
      </CardContent>
    </Card>
  );
}

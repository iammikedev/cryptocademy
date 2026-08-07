"use client";

import { useMemo } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import { cn } from "@/lib/utils";

function dateOffset(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().slice(0, 10);
}

function intensityClass(value: number): string {
  if (value <= 0) return "bg-muted/40";
  if (value === 1) return "bg-primary/25";
  if (value === 2) return "bg-primary/45";
  if (value <= 4) return "bg-primary/70";
  return "bg-primary";
}

export function ActivityHeatmap({ weeks = 12 }: { weeks?: number }) {
  const activityLog = useProgressStore((state) => state.activityLog);
  const days = weeks * 7;

  const cells = useMemo(() => {
    return Array.from({ length: days }, (_, index) => {
      const ago = days - 1 - index;
      const iso = dateOffset(ago);
      return { iso, value: activityLog[iso] ?? 0 };
    });
  }, [activityLog, days]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Learning calendar</CardTitle>
        <p className="text-sm text-muted-foreground">Weekly activity heatmap — process sessions only.</p>
      </CardHeader>
      <CardContent>
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
          role="img"
          aria-label="Activity heatmap"
        >
          {Array.from({ length: weeks }, (_, week) => (
            <div key={week} className="grid grid-rows-7 gap-1">
              {Array.from({ length: 7 }, (_, day) => {
                const cell = cells[week * 7 + day];
                if (!cell) return null;
                return (
                  <div
                    key={cell.iso}
                    title={`${cell.iso}: ${cell.value} activities`}
                    className={cn("aspect-square rounded-sm", intensityClass(cell.value))}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span>Less</span>
          {[0, 1, 2, 3, 5].map((value) => (
            <span key={value} className={cn("size-3 rounded-sm", intensityClass(value))} />
          ))}
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { Lock } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLevelsWithCompletedLesson, isLevelUnlocked, useProgressStore } from "@/features/progress";
import { cn } from "@/lib/utils";
import { CURRICULUM_LEVELS, getAllLessons, getLessonsForLevel } from "@/shared/content";

export function LevelMap() {
  const completedLessonIds = useProgressStore((state) => state.completedLessonIds);
  const levelsWithCompletedLesson = getLevelsWithCompletedLesson(completedLessonIds, getAllLessons());

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {CURRICULUM_LEVELS.map((entry) => {
        const lessonCount = getLessonsForLevel(entry.level).length;
        const unlocked = isLevelUnlocked(entry.level, levelsWithCompletedLesson);

        const card = (
          <Card
            className={cn(
              "h-full transition-colors",
              unlocked ? "hover:border-primary/60" : "opacity-60",
            )}
          >
            <CardHeader className="flex flex-row items-center justify-between gap-2">
              <CardTitle className="text-base">{entry.title}</CardTitle>
              <div className="flex items-center gap-1.5">
                {!unlocked ? <Lock className="size-3.5 text-muted-foreground" aria-hidden="true" /> : null}
                <Badge variant="outline">L{entry.level}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <p className="text-sm text-muted-foreground">{entry.description}</p>
              <span className="text-xs text-muted-foreground">
                {lessonCount > 0 ? `${lessonCount} lesson${lessonCount === 1 ? "" : "s"}` : "Coming soon"}
              </span>
            </CardContent>
          </Card>
        );

        if (!unlocked) {
          return (
            <div key={entry.level} aria-disabled="true" className="cursor-not-allowed">
              {card}
            </div>
          );
        }

        const href =
          entry.slug === "market-structure" ? "/learn/market-structure" : `/learn/${entry.level}`;

        return (
          <Link key={entry.level} href={href}>
            {card}
          </Link>
        );
      })}
    </div>
  );
}

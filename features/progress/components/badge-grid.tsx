"use client";

import { BookOpenCheck, Flame, HelpCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import { cn } from "@/lib/utils";

interface AchievementProgress {
  completedLessonCount: number;
  quizzesCorrect: number;
  streakDays: number;
}

interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  isUnlocked: (progress: AchievementProgress) => boolean;
}

const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: "first-lesson",
    title: "First Lesson",
    description: "Complete your first lesson.",
    icon: BookOpenCheck,
    isUnlocked: (progress) => progress.completedLessonCount >= 1,
  },
  {
    id: "first-quiz",
    title: "Quiz Starter",
    description: "Answer a quiz question correctly.",
    icon: HelpCircle,
    isUnlocked: (progress) => progress.quizzesCorrect >= 1,
  },
  {
    id: "streak-3",
    title: "3-Day Streak",
    description: "Stay active three days in a row.",
    icon: Flame,
    isUnlocked: (progress) => progress.streakDays >= 3,
  },
];

export function BadgeGrid() {
  const completedLessonCount = useProgressStore((state) => state.completedLessonIds.length);
  const quizzesCorrect = useProgressStore((state) => state.quizzesCorrect);
  const streakDays = useProgressStore((state) => state.streakDays);
  const progress: AchievementProgress = { completedLessonCount, quizzesCorrect, streakDays };

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {ACHIEVEMENTS.map(({ id, title, description, icon: Icon, isUnlocked }) => {
        const unlocked = isUnlocked(progress);

        return (
          <Card key={id} className={cn(!unlocked && "opacity-60")}>
            <CardHeader className="flex flex-row items-center justify-between gap-2">
              <Icon className={cn("size-5", unlocked ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
              <Badge variant={unlocked ? "success" : "outline"}>{unlocked ? "Unlocked" : "Locked"}</Badge>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base">{title}</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

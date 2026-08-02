"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useProgressStore } from "@/features/progress";
import type { LessonManifest, Level } from "@/shared/content/lesson-schema";

interface LessonListProps {
  level: Level;
  lessons: LessonManifest[];
}

export function LessonList({ level, lessons }: LessonListProps) {
  const completedLessonIds = useProgressStore((state) => state.completedLessonIds);

  if (lessons.length === 0) {
    return <p className="text-sm text-muted-foreground">Lessons for this level are coming soon.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {lessons.map((lesson) => {
        const isCompleted = completedLessonIds.includes(lesson.id);

        return (
          <Link key={lesson.id} href={`/learn/${level}/${lesson.slug}`}>
            <Card className="h-full transition-colors hover:border-primary/60">
              <CardHeader className="flex flex-row items-start justify-between gap-2">
                <CardTitle className="text-base">{lesson.title}</CardTitle>
                {isCompleted ? (
                  <Badge variant="success" className="gap-1">
                    <Check className="size-3" aria-hidden="true" />
                    Done
                  </Badge>
                ) : null}
              </CardHeader>
              <CardContent>
                <CardDescription>{lesson.summary}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}

"use client";

import { ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useProgressStore } from "@/features/progress";
import { getNextLesson } from "@/shared/content";

export function NextLessonCard() {
  const completedLessonIds = useProgressStore((state) => state.completedLessonIds);
  const nextLesson = getNextLesson(completedLessonIds);

  if (!nextLesson) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">All available lessons complete</CardTitle>
          <CardDescription>More levels are coming soon — check back for new curriculum.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="flex items-center gap-2 text-base">
            <GraduationCap className="size-4 text-primary" aria-hidden="true" />
            Continue learning
          </CardTitle>
          <CardDescription>{nextLesson.title}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">{nextLesson.summary}</p>
        <Button asChild size="sm" className="self-start">
          <Link href={`/learn/${nextLesson.level}/${nextLesson.slug}`}>
            Resume lesson
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

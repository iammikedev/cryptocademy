import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { LessonList } from "@/features/lessons";
import { getCurriculumLevel } from "@/shared/content/curriculum";
import { getLessonsForLevel, levelSchema } from "@/shared/content";

interface LevelPageProps {
  params: Promise<{ level: string }>;
}

export default async function LevelPage({ params }: LevelPageProps) {
  const { level: levelParam } = await params;
  const parsedLevel = levelSchema.safeParse(Number(levelParam));

  if (!parsedLevel.success) {
    notFound();
  }

  const level = parsedLevel.data;
  const curriculumLevel = getCurriculumLevel(level);

  if (!curriculumLevel) {
    notFound();
  }

  const lessons = getLessonsForLevel(level);
  const isMarketStructure = curriculumLevel.slug === "market-structure";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={curriculumLevel.title} description={curriculumLevel.description} />
      {isMarketStructure ? (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border/60 bg-card/40 p-4">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">Interactive Academy</p>
            <p className="text-sm text-muted-foreground">
              18 visual lessons — animated structure, BOS/CHOCH, click drills, and quiz.
            </p>
          </div>
          <Button asChild className="rounded-2xl">
            <Link href="/learn/market-structure">Launch Module 01</Link>
          </Button>
        </div>
      ) : null}
      <LessonList level={level} lessons={lessons} />
    </div>
  );
}

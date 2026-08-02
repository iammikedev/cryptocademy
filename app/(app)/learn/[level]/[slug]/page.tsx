import { notFound } from "next/navigation";

import { getGlossaryTerm } from "@/features/glossary";
import { LessonPlayer } from "@/features/lessons";
import { getLesson, levelSchema } from "@/shared/content";

interface LessonPageProps {
  params: Promise<{ level: string; slug: string }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { level: levelParam, slug } = await params;
  const parsedLevel = levelSchema.safeParse(Number(levelParam));

  if (!parsedLevel.success) {
    notFound();
  }

  const lesson = getLesson(parsedLevel.data, slug);

  if (!lesson) {
    notFound();
  }

  const keyTerms = lesson.termIds
    .map((termId) => getGlossaryTerm(termId))
    .filter((term): term is NonNullable<typeof term> => term !== undefined)
    .map((term) => ({ id: term.id, label: term.term }));

  return <LessonPlayer lesson={lesson} level={parsedLevel.data} keyTerms={keyTerms} />;
}

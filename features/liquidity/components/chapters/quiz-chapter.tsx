"use client";

import { ContinueButton } from "../ui/continue-button";
import { LessonCard } from "../ui/lesson-card";
import { QuizCard } from "../ui/quiz-card";

interface QuizChapterProps {
  onContinue: () => void;
}

export function QuizChapter({ onContinue }: QuizChapterProps) {
  return (
    <LessonCard
      eyebrow="Chapter 10"
      title="Quiz"
      subtitle="Immediate feedback · score · XP · completion."
      footer={<ContinueButton onClick={onContinue} label="Continue to summary" />}
    >
      <QuizCard />
    </LessonCard>
  );
}

"use client";

import { useTrendStore } from "../../stores/trend-store";
import { ContinueButton } from "../ui/continue-button";
import { TrendCard } from "../ui/trend-card";
import { TrendQuiz } from "../ui/trend-quiz";

interface QuizLessonProps {
  onContinue: () => void;
}

export function QuizLesson({ onContinue }: QuizLessonProps) {
  const setQuizResult = useTrendStore((s) => s.setQuizResult);
  const quizScore = useTrendStore((s) => s.quizScore);

  return (
    <TrendCard
      eyebrow="Lesson 15"
      title="Trend Quiz"
      subtitle="Random charts. Immediate feedback. Prove the read."
      footer={
        quizScore !== null ? <ContinueButton onClick={onContinue} /> : undefined
      }
    >
      <TrendQuiz
        onComplete={(score, passed) => {
          setQuizResult(score, passed);
        }}
      />
    </TrendCard>
  );
}

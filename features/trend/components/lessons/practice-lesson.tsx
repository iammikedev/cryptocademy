"use client";

import { useTrendStore } from "../../stores/trend-store";
import { ContinueButton } from "../ui/continue-button";
import { TrendCard } from "../ui/trend-card";
import { TrendPractice } from "../ui/trend-practice";

interface PracticeLessonProps {
  onContinue: () => void;
}

export function PracticeLesson({ onContinue }: PracticeLessonProps) {
  const setPracticeResult = useTrendStore((s) => s.setPracticeResult);
  const practiceScore = useTrendStore((s) => s.practiceScore);

  return (
    <TrendCard
      eyebrow="Lesson 16"
      title="Practice Mode"
      subtitle="Twenty charts. Label the bias. Score persists locally."
      footer={
        practiceScore !== null ? <ContinueButton onClick={onContinue} /> : undefined
      }
    >
      <TrendPractice
        onComplete={(score, total) => {
          setPracticeResult(score, total);
        }}
      />
    </TrendCard>
  );
}

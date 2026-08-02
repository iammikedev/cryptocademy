"use client";

import { Button } from "@/components/ui/button";

import { QuizCard } from "../quiz-card";
import { TeachPanel } from "../teach-panel";
import type { StructureLessonDef } from "../../types/lesson";

interface QuizLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
}

export function QuizLesson({ lesson, onComplete }: QuizLessonProps) {
  return (
    <div className="flex flex-col gap-4">
      <TeachPanel
        title={lesson.title}
        subtitle={lesson.subtitle}
        beat={lesson.teachBeats[0] ?? null}
      />
      <QuizCard
        onComplete={(score, passed) => {
          if (passed) onComplete();
        }}
      />
      <Button
        type="button"
        variant="secondary"
        className="rounded-2xl self-start"
        onClick={onComplete}
      >
        Continue anyway
      </Button>
    </div>
  );
}

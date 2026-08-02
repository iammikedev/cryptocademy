"use client";

import { useMemo } from "react";

import { getLessonById, getNextLesson, MODULE_01_LESSONS } from "../data/lessons";
import { useModuleProgressStore } from "../stores/progress-store";
import type { StructureLessonDef } from "../types/lesson";

export function useLesson() {
  const currentLessonId = useModuleProgressStore((s) => s.currentLessonId);
  const completedLessonIds = useModuleProgressStore((s) => s.completedLessonIds);
  const setCurrentLesson = useModuleProgressStore((s) => s.setCurrentLesson);
  const completeLesson = useModuleProgressStore((s) => s.completeLesson);
  const quizScore = useModuleProgressStore((s) => s.quizScore);
  const quizPassed = useModuleProgressStore((s) => s.quizPassed);

  const lesson = useMemo(
    () => getLessonById(currentLessonId) ?? MODULE_01_LESSONS[0]!,
    [currentLessonId],
  );

  const next = useMemo(() => getNextLesson(lesson.id), [lesson.id]);

  const completionPercent = useMemo(() => {
    if (MODULE_01_LESSONS.length === 0) return 0;
    return Math.round((completedLessonIds.length / MODULE_01_LESSONS.length) * 100);
  }, [completedLessonIds.length]);

  const isComplete = (id: string) => completedLessonIds.includes(id);

  function goTo(lessonDef: StructureLessonDef) {
    setCurrentLesson(lessonDef.id);
  }

  function goNext() {
    if (next) setCurrentLesson(next.id);
  }

  function markComplete() {
    completeLesson(lesson.id);
  }

  return {
    lesson,
    next,
    lessons: MODULE_01_LESSONS,
    completionPercent,
    isComplete,
    goTo,
    goNext,
    markComplete,
    quizScore,
    quizPassed,
  };
}

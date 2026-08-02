"use client";

import { useMemo } from "react";

import {
  getLessonById,
  getNextLesson,
  getPrevLesson,
  TOTAL_MODULE_MINUTES,
  TREND_LESSONS,
} from "../constants/lessons";
import { useTrendStore } from "../stores/trend-store";
import type { LessonDef, LessonId } from "../types";

export function useLesson() {
  const currentLessonId = useTrendStore((s) => s.currentLessonId);
  const completedLessonIds = useTrendStore((s) => s.completedLessonIds);
  const setCurrentLesson = useTrendStore((s) => s.setCurrentLesson);
  const completeLesson = useTrendStore((s) => s.completeLesson);
  const quizScore = useTrendStore((s) => s.quizScore);
  const quizPassed = useTrendStore((s) => s.quizPassed);
  const practiceScore = useTrendStore((s) => s.practiceScore);
  const practiceTotal = useTrendStore((s) => s.practiceTotal);

  const lesson = useMemo(
    () => getLessonById(currentLessonId) ?? TREND_LESSONS[0]!,
    [currentLessonId],
  );

  const next = useMemo(() => getNextLesson(lesson.id), [lesson.id]);
  const prev = useMemo(() => getPrevLesson(lesson.id), [lesson.id]);

  const completionPercent = useMemo(() => {
    if (TREND_LESSONS.length === 0) return 0;
    return Math.round((completedLessonIds.length / TREND_LESSONS.length) * 100);
  }, [completedLessonIds.length]);

  const estimatedRemaining = useMemo(() => {
    const remaining = TREND_LESSONS.filter((l) => !completedLessonIds.includes(l.id));
    return remaining.reduce((sum, l) => sum + l.minutes, 0);
  }, [completedLessonIds]);

  const isComplete = (id: LessonId) => completedLessonIds.includes(id);

  function goTo(def: LessonDef) {
    setCurrentLesson(def.id);
  }

  function goNext() {
    if (next) setCurrentLesson(next.id);
  }

  function goPrev() {
    if (prev) setCurrentLesson(prev.id);
  }

  function markComplete() {
    completeLesson(lesson.id);
  }

  function completeAndNext() {
    completeLesson(lesson.id);
    const upcoming = getNextLesson(lesson.id);
    if (upcoming) setCurrentLesson(upcoming.id);
  }

  return {
    lesson,
    next,
    prev,
    lessons: TREND_LESSONS,
    completionPercent,
    estimatedRemaining,
    totalMinutes: TOTAL_MODULE_MINUTES,
    isComplete,
    goTo,
    goNext,
    goPrev,
    markComplete,
    completeAndNext,
    quizScore,
    quizPassed,
    practiceScore,
    practiceTotal,
  };
}

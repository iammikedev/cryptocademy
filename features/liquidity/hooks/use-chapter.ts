"use client";

import { useMemo } from "react";

import {
  getChapterById,
  getNextChapter,
  getPrevChapter,
  LIQUIDITY_CHAPTERS,
} from "../constants/chapters";
import { useLiquidityProgressStore } from "../stores/progress-store";
import type { ChapterDef, ChapterId } from "../types";

export function useChapter() {
  const currentChapterId = useLiquidityProgressStore((s) => s.currentChapterId);
  const completedChapterIds = useLiquidityProgressStore((s) => s.completedChapterIds);
  const setCurrentChapter = useLiquidityProgressStore((s) => s.setCurrentChapter);
  const completeChapter = useLiquidityProgressStore((s) => s.completeChapter);
  const quizScore = useLiquidityProgressStore((s) => s.quizScore);
  const quizPassed = useLiquidityProgressStore((s) => s.quizPassed);
  const quizXp = useLiquidityProgressStore((s) => s.quizXp);

  const chapter = useMemo(
    () => getChapterById(currentChapterId) ?? LIQUIDITY_CHAPTERS[0]!,
    [currentChapterId],
  );

  const next = useMemo(() => getNextChapter(chapter.id), [chapter.id]);
  const prev = useMemo(() => getPrevChapter(chapter.id), [chapter.id]);

  const completionPercent = useMemo(() => {
    if (LIQUIDITY_CHAPTERS.length === 0) return 0;
    return Math.round((completedChapterIds.length / LIQUIDITY_CHAPTERS.length) * 100);
  }, [completedChapterIds.length]);

  const isComplete = (id: ChapterId) => completedChapterIds.includes(id);

  function goTo(def: ChapterDef) {
    setCurrentChapter(def.id);
  }

  function goNext() {
    if (next) setCurrentChapter(next.id);
  }

  function goPrev() {
    if (prev) setCurrentChapter(prev.id);
  }

  function markComplete() {
    completeChapter(chapter.id);
  }

  function completeAndNext() {
    completeChapter(chapter.id);
    const upcoming = getNextChapter(chapter.id);
    if (upcoming) setCurrentChapter(upcoming.id);
  }

  return {
    chapter,
    next,
    prev,
    chapters: LIQUIDITY_CHAPTERS,
    completionPercent,
    isComplete,
    goTo,
    goNext,
    goPrev,
    markComplete,
    completeAndNext,
    quizScore,
    quizPassed,
    quizXp,
  };
}

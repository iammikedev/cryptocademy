"use client";

import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { AnimatedStructureLesson } from "./lessons/animated-structure-lesson";
import { BosLesson, ChochLesson } from "./lessons/bos-choch-lessons";
import { ClickPracticeLesson } from "./lessons/click-practice-lesson";
import { FinalChallengeLesson } from "./lessons/final-challenge-lesson";
import { InteractiveBiasLesson } from "./lessons/interactive-bias-lesson";
import { IntroLesson } from "./lessons/intro-lesson";
import { MarketReplayLesson } from "./lessons/market-replay-lesson";
import { ProfessionalExamplesLesson } from "./lessons/professional-examples-lesson";
import { QuizLesson } from "./lessons/quiz-lesson";
import { useLesson } from "../hooks/use-lesson";
import { useModuleProgressStore } from "../stores/progress-store";

interface LessonStageProps {
  onIntroStart: () => void;
}

export function LessonStage({ onIntroStart }: LessonStageProps) {
  const { lesson, markComplete, goNext } = useLesson();
  const reduced = useReducedMotion();
  const completeLesson = useModuleProgressStore((s) => s.completeLesson);

  function handleComplete() {
    markComplete();
    goNext();
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={lesson.id}
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduced ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: reduced ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-0 flex-1"
      >
        {lesson.kind === "intro" ? (
          <IntroLesson
            lesson={lesson}
            onStart={() => {
              completeLesson(lesson.id);
              onIntroStart();
            }}
          />
        ) : null}

        {lesson.kind === "animated-structure" || lesson.kind === "range" ? (
          <AnimatedStructureLesson lesson={lesson} onComplete={handleComplete} />
        ) : null}

        {lesson.kind === "interactive-bias" ? (
          <InteractiveBiasLesson lesson={lesson} onComplete={handleComplete} />
        ) : null}

        {lesson.kind === "bos" ? <BosLesson lesson={lesson} onComplete={handleComplete} /> : null}

        {lesson.kind === "choch" ? (
          <ChochLesson lesson={lesson} onComplete={handleComplete} />
        ) : null}

        {lesson.kind === "click-practice" ? (
          <ClickPracticeLesson lesson={lesson} onComplete={handleComplete} />
        ) : null}

        {lesson.kind === "market-replay" ? (
          <MarketReplayLesson lesson={lesson} onComplete={handleComplete} />
        ) : null}

        {lesson.kind === "professional-examples" ? (
          <ProfessionalExamplesLesson lesson={lesson} onComplete={handleComplete} />
        ) : null}

        {lesson.kind === "quiz" ? <QuizLesson lesson={lesson} onComplete={handleComplete} /> : null}

        {lesson.kind === "final-challenge" ? (
          <FinalChallengeLesson lesson={lesson} onComplete={handleComplete} />
        ) : null}
      </motion.div>
    </AnimatePresence>
  );
}

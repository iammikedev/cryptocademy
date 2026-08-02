"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useLesson } from "../hooks/use-lesson";
import type { LessonId } from "../types";

const IntroductionLesson = dynamic(
  () => import("./lessons/introduction-lesson").then((m) => m.IntroductionLesson),
  { loading: LessonFallback },
);
const WhatIsTrendLesson = dynamic(
  () => import("./lessons/what-is-trend-lesson").then((m) => m.WhatIsTrendLesson),
  { loading: LessonFallback },
);
const AnatomyLesson = dynamic(
  () => import("./lessons/anatomy-lesson").then((m) => m.AnatomyLesson),
  { loading: LessonFallback },
);
const HigherHighsLesson = dynamic(
  () => import("./lessons/higher-highs-lesson").then((m) => m.HigherHighsLesson),
  { loading: LessonFallback },
);
const LowerHighsLesson = dynamic(
  () => import("./lessons/lower-highs-lesson").then((m) => m.LowerHighsLesson),
  { loading: LessonFallback },
);
const RangeDetectionLesson = dynamic(
  () => import("./lessons/range-detection-lesson").then((m) => m.RangeDetectionLesson),
  { loading: LessonFallback },
);
const EmaLesson = dynamic(
  () => import("./lessons/ema-lesson").then((m) => m.EmaLesson),
  { loading: LessonFallback },
);
const EmaInteractiveLesson = dynamic(
  () => import("./lessons/ema-interactive-lesson").then((m) => m.EmaInteractiveLesson),
  { loading: LessonFallback },
);
const MultiTimeframeLesson = dynamic(
  () => import("./lessons/multi-timeframe-lesson").then((m) => m.MultiTimeframeLesson),
  { loading: LessonFallback },
);
const TrendAlignmentLesson = dynamic(
  () => import("./lessons/trend-alignment-lesson").then((m) => m.TrendAlignmentLesson),
  { loading: LessonFallback },
);
const TrendConflictLesson = dynamic(
  () => import("./lessons/trend-conflict-lesson").then((m) => m.TrendConflictLesson),
  { loading: LessonFallback },
);
const TrendStrengthLesson = dynamic(
  () => import("./lessons/trend-strength-lesson").then((m) => m.TrendStrengthLesson),
  { loading: LessonFallback },
);
const TrendReversalLesson = dynamic(
  () => import("./lessons/trend-reversal-lesson").then((m) => m.TrendReversalLesson),
  { loading: LessonFallback },
);
const FalseReversalLesson = dynamic(
  () => import("./lessons/false-reversal-lesson").then((m) => m.FalseReversalLesson),
  { loading: LessonFallback },
);
const DecisionFlowchartLesson = dynamic(
  () =>
    import("./lessons/decision-flowchart-lesson").then((m) => m.DecisionFlowchartLesson),
  { loading: LessonFallback },
);
const QuizLesson = dynamic(
  () => import("./lessons/quiz-lesson").then((m) => m.QuizLesson),
  { loading: LessonFallback },
);
const PracticeLesson = dynamic(
  () => import("./lessons/practice-lesson").then((m) => m.PracticeLesson),
  { loading: LessonFallback },
);
const SummaryLesson = dynamic(
  () => import("./lessons/summary-lesson").then((m) => m.SummaryLesson),
  { loading: LessonFallback },
);

function LessonFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-white/45">
      Loading lesson…
    </div>
  );
}

export function LessonStage() {
  const { lesson, completeAndNext, markComplete } = useLesson();
  const reduced = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={lesson.id}
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduced ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: reduced ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-0 flex-1 pb-4"
      >
        <LessonSwitch
          id={lesson.id}
          onContinue={completeAndNext}
          onSummaryComplete={markComplete}
        />
      </motion.div>
    </AnimatePresence>
  );
}

function LessonSwitch({
  id,
  onContinue,
  onSummaryComplete,
}: {
  id: LessonId;
  onContinue: () => void;
  onSummaryComplete: () => void;
}) {
  switch (id) {
    case "introduction":
      return <IntroductionLesson onContinue={onContinue} />;
    case "what-is-a-trend":
      return <WhatIsTrendLesson onContinue={onContinue} />;
    case "anatomy":
      return <AnatomyLesson onContinue={onContinue} />;
    case "higher-highs":
      return <HigherHighsLesson onContinue={onContinue} />;
    case "lower-highs":
      return <LowerHighsLesson onContinue={onContinue} />;
    case "range-detection":
      return <RangeDetectionLesson onContinue={onContinue} />;
    case "ema-lesson":
      return <EmaLesson onContinue={onContinue} />;
    case "ema-interactive":
      return <EmaInteractiveLesson onContinue={onContinue} />;
    case "multi-timeframe":
      return <MultiTimeframeLesson onContinue={onContinue} />;
    case "trend-alignment":
      return <TrendAlignmentLesson onContinue={onContinue} />;
    case "trend-conflict":
      return <TrendConflictLesson onContinue={onContinue} />;
    case "trend-strength":
      return <TrendStrengthLesson onContinue={onContinue} />;
    case "trend-reversal":
      return <TrendReversalLesson onContinue={onContinue} />;
    case "false-reversal":
      return <FalseReversalLesson onContinue={onContinue} />;
    case "decision-flowchart":
      return <DecisionFlowchartLesson onContinue={onContinue} />;
    case "quiz":
      return <QuizLesson onContinue={onContinue} />;
    case "practice":
      return <PracticeLesson onContinue={onContinue} />;
    case "summary":
      return <SummaryLesson onComplete={onSummaryComplete} />;
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

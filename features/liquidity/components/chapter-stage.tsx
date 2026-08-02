"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useChapter } from "../hooks/use-chapter";
import type { ChapterId } from "../types";

const OverviewChapter = dynamic(
  () =>
    import("./chapters/overview-chapter").then((m) => m.OverviewChapter),
  { loading: ChapterFallback },
);
const WhatIsLiquidityChapter = dynamic(
  () =>
    import("./chapters/what-is-liquidity-chapter").then((m) => m.WhatIsLiquidityChapter),
  { loading: ChapterFallback },
);
const BuySideChapter = dynamic(
  () => import("./chapters/buy-side-chapter").then((m) => m.BuySideChapter),
  { loading: ChapterFallback },
);
const SellSideChapter = dynamic(
  () => import("./chapters/sell-side-chapter").then((m) => m.SellSideChapter),
  { loading: ChapterFallback },
);
const EqualHighsChapter = dynamic(
  () => import("./chapters/equal-highs-chapter").then((m) => m.EqualHighsChapter),
  { loading: ChapterFallback },
);
const EqualLowsChapter = dynamic(
  () => import("./chapters/equal-lows-chapter").then((m) => m.EqualLowsChapter),
  { loading: ChapterFallback },
);
const StopHuntsChapter = dynamic(
  () => import("./chapters/stop-hunts-chapter").then((m) => m.StopHuntsChapter),
  { loading: ChapterFallback },
);
const LiquiditySweepsChapter = dynamic(
  () =>
    import("./chapters/liquidity-sweeps-chapter").then((m) => m.LiquiditySweepsChapter),
  { loading: ChapterFallback },
);
const GrabVsBreakoutChapter = dynamic(
  () =>
    import("./chapters/grab-vs-breakout-chapter").then((m) => m.GrabVsBreakoutChapter),
  { loading: ChapterFallback },
);
const RealExamplesChapter = dynamic(
  () =>
    import("./chapters/real-examples-chapter").then((m) => m.RealExamplesChapter),
  { loading: ChapterFallback },
);
const QuizChapter = dynamic(
  () => import("./chapters/quiz-chapter").then((m) => m.QuizChapter),
  { loading: ChapterFallback },
);
const SummaryChapter = dynamic(
  () => import("./chapters/summary-chapter").then((m) => m.SummaryChapter),
  { loading: ChapterFallback },
);

function ChapterFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-white/45">
      Loading chapter…
    </div>
  );
}

export function ChapterStage() {
  const { chapter, completeAndNext, markComplete } = useChapter();
  const reduced = useReducedMotion();

  const onContinue = () => completeAndNext();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={chapter.id}
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduced ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: reduced ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-0 flex-1"
      >
        <ChapterSwitch id={chapter.id} onContinue={onContinue} onSummaryComplete={markComplete} />
      </motion.div>
    </AnimatePresence>
  );
}

function ChapterSwitch({
  id,
  onContinue,
  onSummaryComplete,
}: {
  id: ChapterId;
  onContinue: () => void;
  onSummaryComplete: () => void;
}) {
  switch (id) {
    case "overview":
      return <OverviewChapter onContinue={onContinue} />;
    case "what-is-liquidity":
      return <WhatIsLiquidityChapter onContinue={onContinue} />;
    case "buy-side":
      return <BuySideChapter onContinue={onContinue} />;
    case "sell-side":
      return <SellSideChapter onContinue={onContinue} />;
    case "equal-highs":
      return <EqualHighsChapter onContinue={onContinue} />;
    case "equal-lows":
      return <EqualLowsChapter onContinue={onContinue} />;
    case "stop-hunts":
      return <StopHuntsChapter onContinue={onContinue} />;
    case "liquidity-sweeps":
      return <LiquiditySweepsChapter onContinue={onContinue} />;
    case "grab-vs-breakout":
      return <GrabVsBreakoutChapter onContinue={onContinue} />;
    case "real-examples":
      return <RealExamplesChapter onContinue={onContinue} />;
    case "quiz":
      return <QuizChapter onContinue={onContinue} />;
    case "summary":
      return <SummaryChapter onComplete={onSummaryComplete} />;
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

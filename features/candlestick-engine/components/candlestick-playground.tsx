"use client";

import { useEffect, useMemo } from "react";

import { generateBtcusdtCandles } from "../data/generate-btcusdt";
import type { Candle } from "../types/market";
import type { LessonScript } from "../types/lesson";
import type { QuizQuestion } from "../types/lesson";
import { CandlestickEngineProvider } from "../hooks/candlestick-engine-provider";
import { ChartCanvas } from "./chart-canvas";
import { CrosshairTooltip } from "./crosshair-tooltip";
import { DrawingToolbar } from "./drawing-toolbar";
import { IndicatorPanel } from "./indicator-panel";
import { KeyboardHint } from "./keyboard-hint";
import { LessonOverlay } from "./lesson-overlay";
import { QuizOverlay } from "./quiz-overlay";
import { ReplayControls } from "./replay-controls";
import { SmcPanel } from "./smc-panel";
import { TradePanel } from "./trade-panel";
import { useLessonStore } from "../stores/lesson-store";
import { useQuizStore } from "../stores/quiz-store";

interface CandlestickPlaygroundProps {
  candles?: Candle[];
  lessonScript?: LessonScript | null;
  quizQuestion?: QuizQuestion | null;
}

function PlaygroundInner({
  lessonScript,
  quizQuestion,
}: {
  lessonScript?: LessonScript | null;
  quizQuestion?: QuizQuestion | null;
}) {
  useEffect(() => {
    if (lessonScript) {
      useLessonStore.getState().setScript(lessonScript);
    }
    if (quizQuestion) {
      useQuizStore.getState().setQuestion(quizQuestion);
    }
  }, [lessonScript, quizQuestion]);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 md:p-6">
      <header className="space-y-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          System · Candlestick Engine
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Educational candlestick playground
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Seeded BTCUSDT simulation for lessons — not live data. Space to play, arrows to step,
          scroll to zoom.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="space-y-3">
          <DrawingToolbar />
          <div className="relative">
            <ChartCanvas height={520} />
            <CrosshairTooltip />
            <LessonOverlay />
            <QuizOverlay />
          </div>
          <ReplayControls />
        </div>

        <aside className="space-y-4">
          <TradePanel />
          <IndicatorPanel />
          <SmcPanel />
          <KeyboardHint />
        </aside>
      </div>
    </div>
  );
}

/**
 * Full playground composing chart, controls, and educational panels.
 */
export function CandlestickPlayground({
  candles,
  lessonScript = null,
  quizQuestion = null,
}: CandlestickPlaygroundProps) {
  const data = useMemo(
    () => candles ?? generateBtcusdtCandles({ count: 2000, seed: 42 }),
    [candles],
  );

  return (
    <CandlestickEngineProvider candles={data}>
      <PlaygroundInner lessonScript={lessonScript} quizQuestion={quizQuestion} />
    </CandlestickEngineProvider>
  );
}

import type { Metadata } from "next";

import { CandlestickPlayground } from "@/features/candlestick-engine/components/candlestick-playground";
import type { LessonScript } from "@/features/candlestick-engine/types/lesson";

export const metadata: Metadata = {
  title: "Candlestick Engine · Lesson",
  description: "Sample lesson script for the candlestick engine.",
  robots: { index: false, follow: false },
};

const SAMPLE_LESSON: LessonScript = {
  id: "sample-bos",
  title: "Break of Structure",
  actions: [
    {
      type: "show-explanation",
      title: "What is BOS?",
      body: "A break of structure occurs when price closes beyond a prior swing high or low, signaling a potential trend shift.",
    },
    { type: "continue" },
    { type: "highlight-candle", indices: [42, 43, 44], color: "var(--chart-accent)" },
    { type: "pause", durationMs: 1500 },
    {
      type: "animate-bos",
      direction: "bullish",
      index: 44,
    },
    {
      type: "show-explanation",
      title: "Bullish BOS",
      body: "Price closed above the previous swing high — buyers took control of structure.",
    },
    { type: "set-speed", speed: 2 },
  ],
};

export default function CandlestickLessonPage() {
  return <CandlestickPlayground lessonScript={SAMPLE_LESSON} />;
}

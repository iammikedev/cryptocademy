import type { Metadata } from "next";

import { CandlestickPlayground } from "@/features/candlestick-engine/components/candlestick-playground";
import type { QuizQuestion } from "@/features/candlestick-engine/types/lesson";

export const metadata: Metadata = {
  title: "Candlestick Engine · Quiz",
  description: "Sample SMC quiz for the candlestick engine.",
  robots: { index: false, follow: false },
};

const SAMPLE_QUIZ: QuizQuestion = {
  id: "quiz-bos-1",
  prompt: "Click the candle where bullish structure breaks the prior swing high.",
  type: "find-bos",
  correctIndices: [44],
  explanation:
    "Bar 45 (index 44) closed above the swing high — that is the bullish break of structure.",
};

export default function CandlestickQuizPage() {
  return <CandlestickPlayground quizQuestion={SAMPLE_QUIZ} />;
}

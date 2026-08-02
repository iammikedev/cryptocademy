"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { QUIZ_PASS_THRESHOLD, QUIZ_QUESTIONS } from "../data/quiz-questions";
import { useModuleProgressStore } from "../stores/progress-store";
import type { QuizQuestion } from "../types/lesson";
import { ConfettiBurst } from "./confetti-burst";

interface QuizCardProps {
  onComplete?: (score: number, passed: boolean) => void;
  className?: string;
}

export function QuizCard({ onComplete, className }: QuizCardProps) {
  const reduced = useReducedMotion();
  const setQuizResult = useModuleProgressStore((s) => s.setQuizResult);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const question: QuizQuestion | undefined = QUIZ_QUESTIONS[index];
  const total = QUIZ_QUESTIONS.length;

  const score = useMemo(() => correctCount / total, [correctCount, total]);

  function answer(optionIndex: number) {
    if (!question || locked) return;
    setSelected(optionIndex);
    setLocked(true);
    const isCorrect = optionIndex === question.correctIndex;
    if (isCorrect) setCorrectCount((c) => c + 1);
  }

  function next() {
    if (!question) return;
    if (index >= total - 1) {
      const finalCorrect =
        selected === question.correctIndex
          ? correctCount
          : correctCount; // already counted on answer
      const finalScore = finalCorrect / total;
      const passed = finalScore >= QUIZ_PASS_THRESHOLD;
      setFinished(true);
      setQuizResult(finalScore, passed);
      if (passed) setShowConfetti(true);
      onComplete?.(finalScore, passed);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setLocked(false);
  }

  if (finished) {
    const passed = score >= QUIZ_PASS_THRESHOLD;
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/5 bg-[#141A22] p-6 text-center",
          className,
        )}
      >
        {showConfetti ? <ConfettiBurst /> : null}
        <p className="text-sm text-white/50">Quiz complete</p>
        <p className="mt-2 text-3xl font-semibold text-white">{Math.round(score * 100)}%</p>
        <p className={cn("mt-2 text-sm font-medium", passed ? "text-[#4ADE80]" : "text-[#F87171]")}>
          {passed ? "Passed — structure locked in." : "Keep drilling — replay the visual lessons."}
        </p>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div
      className={cn("rounded-2xl border border-white/5 bg-[#141A22] p-5", className)}
      role="group"
      aria-label={`Question ${index + 1} of ${total}`}
    >
      <div className="mb-4 flex items-center justify-between text-xs text-white/40">
        <span>
          Question {index + 1} / {total}
        </span>
        <span>
          Score {correctCount} · Pass {Math.round(QUIZ_PASS_THRESHOLD * 100)}%
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={reduced ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? undefined : { opacity: 0, x: -12 }}
          transition={{ duration: reduced ? 0 : 0.28 }}
        >
          <p className="text-base font-medium text-white">{question.prompt}</p>
          <ul className="mt-4 flex flex-col gap-2">
            {question.options.map((option, optionIndex) => {
              const isSelected = selected === optionIndex;
              const isCorrect = optionIndex === question.correctIndex;
              const showResult = locked;
              return (
                <li key={option}>
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => answer(optionIndex)}
                    className={cn(
                      "w-full rounded-xl border px-3 py-3 text-left text-sm transition-colors",
                      "border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/[0.06]",
                      showResult && isCorrect && "border-[#4ADE80]/50 bg-[#4ADE80]/15 text-[#4ADE80]",
                      showResult && isSelected && !isCorrect && "border-[#F87171]/50 bg-[#F87171]/10 text-[#F87171]",
                    )}
                  >
                    {option}
                  </button>
                </li>
              );
            })}
          </ul>

          {locked ? (
            <p className="mt-3 text-sm text-white/55">{question.explain}</p>
          ) : null}

          {locked ? (
            <Button
              type="button"
              className="mt-4 rounded-2xl bg-[#60A5FA] text-[#05070B] hover:bg-[#60A5FA]/90"
              onClick={next}
            >
              {index >= total - 1 ? "Finish" : "Next"}
            </Button>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

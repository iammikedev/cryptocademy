"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { MODULE_XP_BONUS, QUIZ_PASS_THRESHOLD } from "../../constants/chapters";
import { LIQUIDITY_QUIZ } from "../../quiz/questions";
import { useLiquidityProgressStore } from "../../stores/progress-store";
import { CompletionBanner } from "./completion-banner";
import { StatisticBadge } from "./statistic-badge";

interface QuizCardProps {
  onComplete?: (score: number, passed: boolean, xp: number) => void;
  className?: string;
}

export function QuizCard({ onComplete, className }: QuizCardProps) {
  const reduced = useReducedMotion();
  const setQuizResult = useLiquidityProgressStore((s) => s.setQuizResult);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);
  const correctRef = useRef(0);
  const xpRef = useRef(0);

  const question = LIQUIDITY_QUIZ[index];
  const total = LIQUIDITY_QUIZ.length;
  const score = total === 0 ? 0 : correctCount / total;

  function answer(optionIndex: number) {
    if (!question || locked) return;
    setSelected(optionIndex);
    setLocked(true);
    if (optionIndex === question.correctIndex) {
      correctRef.current += 1;
      xpRef.current += question.xp;
      setCorrectCount(correctRef.current);
      setEarnedXp(xpRef.current);
    }
  }

  function next() {
    if (!question) return;
    if (index >= total - 1) {
      const finalScore = correctRef.current / total;
      const passed = finalScore >= QUIZ_PASS_THRESHOLD;
      const xp = xpRef.current + (passed ? MODULE_XP_BONUS : 0);
      setFinished(true);
      setQuizResult(finalScore, passed, xp);
      onComplete?.(finalScore, passed, xp);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setLocked(false);
  }

  if (finished) {
    const passed = score >= QUIZ_PASS_THRESHOLD;
    const xp = earnedXp + (passed ? MODULE_XP_BONUS : 0);
    return (
      <div className="space-y-4">
        <CompletionBanner
          title={passed ? "Quiz passed" : "Keep drilling"}
          message={
            passed
              ? "You can spot liquidity pools and avoid becoming the stop hunt."
              : "Replay the sweep chapters, then try again."
          }
          xp={xp}
        />
        <div className={cn("flex flex-wrap gap-2", className)}>
          <StatisticBadge
            label="Score"
            value={`${Math.round(score * 100)}%`}
            tone={passed ? "success" : "danger"}
          />
          <StatisticBadge label="XP" value={xp} tone="warning" />
          <StatisticBadge label="Correct" value={`${correctCount}/${total}`} />
        </div>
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
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/40">
        <span>
          Question {index + 1} / {total}
        </span>
        <span>
          XP {earnedXp} · Pass {Math.round(QUIZ_PASS_THRESHOLD * 100)}%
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
              return (
                <li key={option}>
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => answer(optionIndex)}
                    className={cn(
                      "w-full rounded-xl border px-3 py-3 text-left text-sm transition-colors",
                      "border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/[0.06]",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]/40",
                      locked && isCorrect && "border-[#4ADE80]/50 bg-[#4ADE80]/15 text-[#4ADE80]",
                      locked &&
                        isSelected &&
                        !isCorrect &&
                        "border-[#F87171]/50 bg-[#F87171]/10 text-[#F87171]",
                    )}
                  >
                    {option}
                  </button>
                </li>
              );
            })}
          </ul>

          {locked ? <p className="mt-3 text-sm text-white/55">{question.explain}</p> : null}

          {locked ? (
            <Button
              type="button"
              className="mt-4 rounded-2xl bg-[#FACC15] text-[#05070B] hover:bg-[#FACC15]/90"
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

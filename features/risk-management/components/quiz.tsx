"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PartyPopper } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { QUIZ_PASS_THRESHOLD } from "@/lib/academy/risk/constants";
import { RISK_QUIZ, scoreQuiz, shuffleQuiz } from "@/lib/academy/risk/quiz";
import { cn } from "@/lib/utils";

import { useRiskProgressStore } from "../stores/progress-store";
import { AnimatedCard } from "./animated-card";
import { AnimatedSection } from "./animated-section";

export function Quiz() {
  const reduced = useReducedMotion();
  const setQuizResult = useRiskProgressStore((s) => s.setQuizResult);
  const storedScore = useRiskProgressStore((s) => s.quizScore);
  const storedPassed = useRiskProgressStore((s) => s.quizPassed);

  const [seed] = useState(() => Date.now());
  const questions = useMemo(() => shuffleQuiz(RISK_QUIZ, seed), [seed]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const progress = Math.round(((index + (finished ? 1 : 0)) / questions.length) * 100);
  const finalScore = scoreQuiz(correctCount, questions.length);
  const passed = finalScore >= QUIZ_PASS_THRESHOLD;

  const submit = () => {
    if (selected === null || !question || revealed) return;
    const ok = selected === question.correctIndex;
    setCorrectCount((c) => c + (ok ? 1 : 0));
    setRevealed(true);
  };

  const next = () => {
    if (!question) return;
    if (index >= questions.length - 1) {
      // correctCount already includes this question from submit()
      const score = scoreQuiz(correctCount, questions.length);
      setQuizResult(score, score >= QUIZ_PASS_THRESHOLD);
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRevealed(false);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setRevealed(false);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <AnimatedSection
      id="quiz"
      eyebrow="Assessment"
      title="Risk Management Quiz"
      subtitle="20 questions in random order. Reveal answers with animation — pass at 70%."
    >
      <AnimatedCard className="space-y-5">
        <div>
          <div className="mb-2 flex justify-between text-sm text-white/50">
            <span>
              Question {Math.min(index + 1, questions.length)} / {questions.length}
            </span>
            <span className="tabular-nums">{finished ? 100 : progress}%</span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-white/5"
            role="progressbar"
            aria-valuenow={finished ? 100 : progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Quiz progress"
          >
            <motion.div
              className="h-full bg-[#4ADE80]"
              animate={{ width: `${finished ? 100 : progress}%` }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 20 }}
            />
          </div>
        </div>

        {finished ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4 text-center"
          >
            {passed ? (
              <PartyPopper className="mx-auto size-10 text-[#4ADE80]" aria-hidden />
            ) : null}
            <h3 className="text-2xl font-semibold text-white">
              {passed ? "You passed — capital protector unlocked" : "Review and retry"}
            </h3>
            <p className="text-white/60">
              Score{" "}
              <span className={passed ? "text-[#4ADE80]" : "text-[#EF4444]"}>
                {Math.round(finalScore * 100)}%
              </span>{" "}
              ({correctCount}/{questions.length})
            </p>
            <Button type="button" onClick={restart} variant="secondary">
              Retake quiz
            </Button>
          </motion.div>
        ) : question ? (
          <>
            <p className="text-lg font-medium text-white">{question.prompt}</p>
            <div className="grid gap-2" role="radiogroup" aria-label="Answer choices">
              {question.options.map((option, i) => {
                const isCorrect = i === question.correctIndex;
                const isSelected = selected === i;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={revealed}
                    onClick={() => setSelected(i)}
                    className={cn(
                      "rounded-xl border px-3 py-3 text-left text-sm transition focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
                      revealed && isCorrect && "border-[#4ADE80]/50 bg-[#4ADE80]/15 text-[#4ADE80]",
                      revealed && isSelected && !isCorrect && "border-[#EF4444]/50 bg-[#EF4444]/15 text-[#EF4444]",
                      !revealed && isSelected && "border-[#3B82F6]/50 bg-[#3B82F6]/15 text-white",
                      !revealed && !isSelected && "border-white/8 bg-white/[0.03] text-white/75 hover:bg-white/[0.06]",
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {revealed ? (
                <motion.p
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70"
                  role="status"
                >
                  {question.explain}
                </motion.p>
              ) : null}
            </AnimatePresence>

            <div className="flex flex-wrap gap-2">
              {!revealed ? (
                <Button
                  type="button"
                  onClick={submit}
                  disabled={selected === null}
                  className="bg-[#4ADE80] text-[#07090D] hover:bg-[#4ADE80]/90"
                >
                  Reveal answer
                </Button>
              ) : (
                <Button type="button" onClick={next} className="bg-[#3B82F6] hover:bg-[#3B82F6]/90">
                  {index >= questions.length - 1 ? "See score" : "Next question"}
                </Button>
              )}
            </div>
          </>
        ) : null}

        {storedScore !== null && !finished ? (
          <p className="text-xs text-white/35">
            Last saved score: {Math.round(storedScore * 100)}%
            {storedPassed ? " · passed" : " · not passed"}
          </p>
        ) : null}
      </AnimatedCard>
    </AnimatedSection>
  );
}

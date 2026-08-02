"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { MODULE_XP_BONUS, QUIZ_PASS_THRESHOLD } from "../../constants/sections";
import { ENTRY_QUIZ } from "../../data/quiz";
import { useEntryModelsProgressStore } from "../../stores/progress-store";
import { SectionShell } from "../academy/section-shell";
import { SuccessCard, TipCard, WarningCard } from "../academy/lesson-cards";

export function QuizSection() {
  const reduced = useReducedMotion();
  const setQuizResult = useEntryModelsProgressStore((s) => s.setQuizResult);
  const completeSection = useEntryModelsProgressStore((s) => s.completeSection);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);
  const correctRef = useRef(0);
  const xpRef = useRef(0);

  const question = ENTRY_QUIZ[index];
  const total = ENTRY_QUIZ.length;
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
      completeSection("quiz");
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setLocked(false);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setEarnedXp(0);
    setLocked(false);
    setFinished(false);
    correctRef.current = 0;
    xpRef.current = 0;
  }

  return (
    <SectionShell
      id="quiz"
      eyebrow="Assess"
      title="Entry Models Quiz"
      subtitle="10 questions. Prove you understand how to enter — not just when price moved."
      markCompleteOnView={false}
    >
      {finished ? (
        <div className="space-y-4">
          {score >= QUIZ_PASS_THRESHOLD ? (
            <SuccessCard title="Module cleared">
              You can describe confirmation, triggers, stops, and which model fits which tape.
            </SuccessCard>
          ) : (
            <WarningCard title="Keep drilling">
              Replay the model sections — especially continuation triggers and sweep logic — then retry.
            </WarningCard>
          )}
          <div className="flex flex-wrap gap-2 text-sm">
            <Badge label="Score" value={`${Math.round(score * 100)}%`} />
            <Badge label="Correct" value={`${correctCount}/${total}`} />
            <Badge
              label="XP"
              value={`${earnedXp + (score >= QUIZ_PASS_THRESHOLD ? MODULE_XP_BONUS : 0)}`}
            />
          </div>
          <Button type="button" variant="secondary" onClick={restart}>
            Retake quiz
          </Button>
        </div>
      ) : question ? (
        <div
          className="rounded-2xl border border-white/8 bg-[#141A22] p-5"
          role="group"
          aria-label={`Question ${index + 1} of ${total}`}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/40">
            <span>
              Question {index + 1} / {total}
            </span>
            <span>
              XP {earnedXp} · Need {Math.round(QUIZ_PASS_THRESHOLD * 100)}% to pass
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
            >
              <h3 className="text-lg font-semibold text-white">{question.prompt}</h3>
              <div className="mt-4 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const isCorrect = optionIndex === question.correctIndex;
                  const show = locked;
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={locked}
                      onClick={() => answer(optionIndex)}
                      className={cn(
                        "rounded-xl border px-4 py-3 text-left text-sm transition focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none",
                        !show && "border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/[0.06]",
                        show && isCorrect && "border-emerald-400/40 bg-emerald-500/15 text-emerald-100",
                        show && isSelected && !isCorrect && "border-rose-400/40 bg-rose-500/15 text-rose-100",
                        show && !isSelected && !isCorrect && "border-white/5 bg-white/[0.02] text-white/40",
                      )}
                    >
                      <span className="mr-2 font-mono text-xs opacity-60">
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {locked ? (
                <div className="mt-4 space-y-3">
                  <TipCard title="Why">
                    {question.explain}
                  </TipCard>
                  <Button type="button" onClick={next}>
                    {index >= total - 1 ? "Finish" : "Next question"}
                  </Button>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      ) : null}
    </SectionShell>
  );
}

function Badge({ label, value }: { label: string; value: string }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-white/70">
      <span className="text-white/40">{label}: </span>
      {value}
    </span>
  );
}

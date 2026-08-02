"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type { TrendBias } from "../../types";
import { createQuizDeck, scoreQuiz } from "../../utils/quiz-engine";
import { TrendChart } from "../chart/trend-chart";
import { GlowCard } from "./glow-card";

interface TrendQuizProps {
  onComplete: (score: number, passed: boolean) => void;
}

const OPTIONS: TrendBias[] = ["bullish", "bearish", "range"];

export function TrendQuiz({ onComplete }: TrendQuizProps) {
  const reduced = useReducedMotion();
  const deck = useMemo(() => createQuizDeck(8), []);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<TrendBias[]>([]);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [done, setDone] = useState(false);

  const item = deck[index];
  const progress = Math.round((answers.length / deck.length) * 100);

  function choose(bias: TrendBias) {
    if (!item || feedback || done) return;
    const ok = bias === item.answer;
    setFeedback(ok ? "correct" : "incorrect");
    const nextAnswers = [...answers, bias];
    setAnswers(nextAnswers);

    window.setTimeout(() => {
      if (index + 1 >= deck.length) {
        const result = scoreQuiz(nextAnswers, deck);
        setDone(true);
        onComplete(result.percent, result.passed);
      } else {
        setIndex((i) => i + 1);
        setFeedback(null);
      }
    }, reduced ? 0 : 650);
  }

  if (done) {
    const result = scoreQuiz(answers, deck);
    return (
      <GlowCard glow={result.passed ? "bullish" : "bearish"} className="text-center">
        <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">Quiz complete</p>
        <p className="mt-2 text-3xl font-semibold tabular-nums text-white">
          {result.correct}/{result.total}
        </p>
        <p className="mt-1 text-sm text-white/55">
          {result.passed ? "Passed — structure reads are locking in." : "Review HH/HL and range still."}
        </p>
      </GlowCard>
    );
  }

  if (!item) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-white/50">
        <span>
          Question {index + 1} / {deck.length}
        </span>
        <span className="tabular-nums">{progress}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-[var(--tr-accent)]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: reduced ? 0 : 0.35 }}
        />
      </div>

      <TrendChart candles={item.candles} height={280} ariaLabel="Quiz chart — identify the trend" />

      <p className="text-sm text-white/70">What is the dominant structure?</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => choose(opt)}
            disabled={Boolean(feedback)}
            className={cn(
              "rounded-2xl border px-4 py-3 text-sm font-medium capitalize transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
              "border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.06]",
              feedback && opt === item.answer && "border-[#4ADE80]/40 bg-[#4ADE80]/15",
              feedback === "incorrect" &&
                opt === answers[answers.length - 1] &&
                opt !== item.answer &&
                "border-[#F87171]/40 bg-[#F87171]/15",
            )}
          >
            {opt}
          </button>
        ))}
      </div>

      {feedback ? (
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "text-sm font-medium",
            feedback === "correct" ? "text-[#4ADE80]" : "text-[#F87171]",
          )}
          role="status"
        >
          {feedback === "correct" ? "Correct." : `Incorrect — it was ${item.answer}.`}
        </motion.p>
      ) : null}
    </div>
  );
}

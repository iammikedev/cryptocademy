"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type { AnatomyPhase } from "../../types";
import { generateAnatomySeries } from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { TrendCard } from "../ui/trend-card";

interface AnatomyLessonProps {
  onContinue: () => void;
}

const PHASES: Array<{ id: AnatomyPhase; title: string; copy: string }> = [
  {
    id: "impulse",
    title: "Impulse",
    copy: "Directional push. Strong candles in trend direction.",
  },
  {
    id: "pullback",
    title: "Pullback",
    copy: "Counter-move that holds structure — fuel for the next leg.",
  },
  {
    id: "continuation",
    title: "Continuation",
    copy: "Break of pullback high/low resumes the prior trend.",
  },
  {
    id: "expansion",
    title: "Expansion",
    copy: "Acceleration after confirmation — range widens.",
  },
  {
    id: "consolidation",
    title: "Consolidation",
    copy: "Energy pause. Overlapping candles before next decision.",
  },
];

export function AnatomyLesson({ onContinue }: AnatomyLessonProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<AnatomyPhase>("impulse");
  const active = PHASES.find((p) => p.id === phase) ?? PHASES[0]!;
  const candles = useMemo(() => generateAnatomySeries(phase), [phase]);

  return (
    <TrendCard
      eyebrow="Lesson 02"
      title="Anatomy of a Trend"
      subtitle="Every healthy trend is a sequence — not a straight line."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(240px,0.8fr)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: 8 }}
            transition={{ duration: reduced ? 0 : 0.28 }}
          >
            <TrendChart
              candles={candles}
              height={300}
              ariaLabel={`Anatomy phase: ${active.title}`}
              labels={[
                {
                  id: "phase",
                  index: Math.max(candles.length - 1, 0),
                  price: candles[candles.length - 1]?.high ?? 100,
                  text: active.title,
                  tone: "accent",
                },
              ]}
            />
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-col gap-2" role="listbox" aria-label="Trend phases">
          {PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              role="option"
              aria-selected={phase === p.id}
              onClick={() => setPhase(p.id)}
              className={cn(
                "rounded-2xl border px-3 py-3 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
                phase === p.id
                  ? "border-[var(--tr-accent)]/40 bg-[var(--tr-accent)]/12"
                  : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04]",
              )}
            >
              <p className="text-sm font-semibold text-white">{p.title}</p>
              <p className="mt-1 text-xs text-white/50">{p.copy}</p>
            </button>
          ))}
        </div>
      </div>
    </TrendCard>
  );
}

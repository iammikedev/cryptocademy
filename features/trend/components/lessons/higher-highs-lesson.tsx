"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type { SwingPoint } from "../../types";
import { generateBullishTrend } from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlowCard } from "../ui/glow-card";
import { TrendCard } from "../ui/trend-card";

interface HigherHighsLessonProps {
  onContinue: () => void;
}

const TARGETS: SwingPoint[] = [
  { id: "hl1", index: 2, price: 101.2, kind: "low", label: "HL" },
  { id: "hh1", index: 3, price: 105.4, kind: "high", label: "HH" },
  { id: "hl2", index: 4, price: 103.4, kind: "low", label: "HL" },
  { id: "hh2", index: 5, price: 108.2, kind: "high", label: "HH" },
];

type SlotStatus = "idle" | "correct" | "incorrect";

export function HigherHighsLesson({ onContinue }: HigherHighsLessonProps) {
  const reduced = useReducedMotion();
  const candles = useMemo(() => generateBullishTrend(), []);
  const [step, setStep] = useState(0);
  const [statuses, setStatuses] = useState<Record<string, SlotStatus>>({});
  const [message, setMessage] = useState("Tap swings in order: HL → HH → HL → HH");

  const revealed = TARGETS.slice(0, step).map((t) => ({
    ...t,
  }));
  const allDone = step >= TARGETS.length;
  const perfect = allDone && Object.values(statuses).every((s) => s === "correct");

  function onCandleClick(index: number) {
    if (allDone) return;
    const expected = TARGETS[step];
    if (!expected) return;
    const hit = Math.abs(index - expected.index) <= 0;
    const nextStatus: SlotStatus = hit ? "correct" : "incorrect";
    setStatuses((prev) => ({ ...prev, [expected.id]: nextStatus }));
    if (hit) {
      setStep((s) => s + 1);
      setMessage(
        step + 1 >= TARGETS.length
          ? "Bullish staircase complete — higher highs and higher lows."
          : `Locked ${expected.label}. Next…`,
      );
    } else {
      setMessage(`Incorrect — look for the ${expected.label} near candle ${expected.index + 1}.`);
    }
  }

  return (
    <TrendCard
      eyebrow="Lesson 03"
      title="Higher Highs & Higher Lows"
      subtitle="Click each swing in sequence. Green = structure. Red = miss."
      footer={<ContinueButton onClick={onContinue} label={perfect ? "Continue" : "Continue"} />}
    >
      <div className="flex flex-wrap gap-2">
        {TARGETS.map((t, i) => {
          const status = statuses[t.id] ?? "idle";
          return (
            <motion.span
              key={t.id}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduced ? 0 : i * 0.05 }}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-xs font-semibold",
                status === "correct" && "border-[#4ADE80]/40 bg-[#4ADE80]/15 text-[#4ADE80]",
                status === "incorrect" && "border-[#F87171]/40 bg-[#F87171]/15 text-[#F87171]",
                status === "idle" &&
                  (i === step
                    ? "border-[var(--tr-accent)]/40 bg-[var(--tr-accent)]/12 text-[var(--tr-accent)]"
                    : "border-white/10 text-white/40"),
              )}
            >
              {i + 1}. {t.label}
            </motion.span>
          );
        })}
      </div>

      <TrendChart
        className="mt-4"
        candles={candles}
        swings={revealed}
        interactive
        onCandleClick={onCandleClick}
        height={300}
        ariaLabel="Click swings to build higher highs and higher lows"
        lines={
          revealed.length >= 2
            ? [
                {
                  id: "hh-line",
                  fromIndex: revealed[0]!.index,
                  fromPrice: revealed[0]!.price,
                  toIndex: revealed[revealed.length - 1]!.index,
                  toPrice: revealed[revealed.length - 1]!.price,
                  tone: "bullish",
                },
              ]
            : []
        }
      />

      <GlowCard
        className="mt-3"
        glow={perfect ? "bullish" : message.startsWith("Incorrect") ? "bearish" : "none"}
      >
        <p className="text-sm text-white/70" role="status">
          {message}
        </p>
      </GlowCard>

      <button
        type="button"
        className="mt-2 text-xs text-white/40 underline-offset-2 hover:text-white/70 hover:underline"
        onClick={() => {
          setStep(0);
          setStatuses({});
          setMessage("Tap swings in order: HL → HH → HL → HH");
        }}
      >
        Reset drill
      </button>
    </TrendCard>
  );
}

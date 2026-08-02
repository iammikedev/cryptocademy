"use client";

import { useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { TipCard } from "../academy/lesson-cards";
import { SectionShell } from "../academy/section-shell";

const STEPS = [
  { id: "trend", label: "Trend?", pass: "Bullish", fail: "No clear trend" },
  { id: "pullback", label: "Pullback?", pass: "Into value", fail: "Extended" },
  { id: "ema", label: "EMA?", pass: "Aligned / held", fail: "Broken / ignored" },
  { id: "confirm", label: "Confirmation?", pass: "Rejection printed", fail: "No signal" },
  { id: "volume", label: "Volume?", pass: "Supports move", fail: "Dead tape" },
  { id: "rr", label: "RR?", pass: "> 2", fail: "≤ 2" },
] as const;

export function DecisionEngineSection() {
  const reduced = useReducedMotion();
  const [answers, setAnswers] = useState<Record<string, boolean | null>>(
    Object.fromEntries(STEPS.map((s) => [s.id, null])),
  );

  const ordered = STEPS.map((s) => answers[s.id]);
  const firstFail = ordered.findIndex((v) => v === false);
  const allPass = ordered.every((v) => v === true);
  const verdict = allPass ? "ENTER" : firstFail >= 0 || ordered.some((v) => v === null) ? "WAIT" : "WAIT";

  return (
    <SectionShell
      id="decision-engine"
      eyebrow="Flowchart"
      title="Entry Decision Engine"
      subtitle="Trend → Pullback → EMA → Confirmation → Volume → RR → Enter. Anything else is WAIT."
    >
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-[640px] flex-col items-center gap-3 py-2">
          {STEPS.map((step, i) => {
            const value = answers[step.id];
            const locked = i > 0 && answers[STEPS[i - 1]?.id ?? ""] !== true;
            return (
              <div key={step.id} className="flex w-full max-w-xl flex-col items-center gap-3">
                {i > 0 ? (
                  <div className="h-6 w-px bg-gradient-to-b from-white/30 to-white/10" aria-hidden />
                ) : null}
                <motion.div
                  layout
                  className={cn(
                    "w-full rounded-2xl border p-4",
                    value === true
                      ? "border-emerald-400/35 bg-emerald-400/10"
                      : value === false
                        ? "border-amber-400/35 bg-amber-400/10"
                        : "border-white/10 bg-white/[0.03]",
                    locked && "opacity-40",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-white">{step.label}</p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={locked}
                        aria-pressed={value === true}
                        onClick={() =>
                          setAnswers((a) => ({ ...a, [step.id]: true }))
                        }
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium",
                          value === true
                            ? "bg-emerald-500 text-white"
                            : "bg-white/5 text-white/70 hover:bg-white/10",
                        )}
                      >
                        {step.pass}
                      </button>
                      <button
                        type="button"
                        disabled={locked}
                        aria-pressed={value === false}
                        onClick={() =>
                          setAnswers((a) => ({ ...a, [step.id]: false }))
                        }
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium",
                          value === false
                            ? "bg-amber-500 text-black"
                            : "bg-white/5 text-white/70 hover:bg-white/10",
                        )}
                      >
                        {step.fail}
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}

          <div className="h-6 w-px bg-white/15" aria-hidden />

          <motion.div
            animate={
              reduced
                ? undefined
                : allPass
                  ? { scale: [1, 1.03, 1] }
                  : undefined
            }
            transition={{ duration: 1.6, repeat: Infinity }}
            className={cn(
              "rounded-2xl px-8 py-4 text-center text-lg font-semibold tracking-wide",
              allPass
                ? "border border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                : "border border-amber-400/40 bg-amber-500/15 text-amber-100",
            )}
            role="status"
            aria-live="polite"
          >
            {verdict}
          </motion.div>
        </div>
      </div>

      <TipCard title="Engine rule">
        One failed gate stops the flow. Do not skip ahead to Enter because the chart “feels ready.”
      </TipCard>
    </SectionShell>
  );
}

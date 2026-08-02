"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { SectionShell } from "../academy/section-shell";
import { MistakeCard, SuccessCard, TipCard } from "../academy/lesson-cards";

const TIERS = [
  {
    id: "bad",
    title: "Bad Entry",
    summary: "Impulse. No plan. No confirmation.",
    detail:
      "Chase a green candle, place a random stop, and hope. You are providing liquidity — not trading a model.",
    visual: "Chase → Hope → Stopped",
    tone: "border-rose-400/30 bg-rose-500/10",
  },
  {
    id: "average",
    title: "Average Entry",
    summary: "Sees the idea, still early or late.",
    detail:
      "Recognizes a pullback or breakout but enters without a trigger, or after the move already expanded. RR suffers.",
    visual: "See setup → Enter early/late → Weak RR",
    tone: "border-amber-400/30 bg-amber-500/10",
  },
  {
    id: "pro",
    title: "Professional Entry",
    summary: "Bias → location → confirmation → trigger.",
    detail:
      "Align HTF, wait for location (EMA / structure), demand confirmation, then enter on a defined trigger with stop and target set before clicking.",
    visual: "Bias → Location → Confirm → Trigger",
    tone: "border-emerald-400/30 bg-emerald-500/10",
  },
] as const;

export function OverviewSection() {
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>("pro");

  return (
    <SectionShell
      id="overview"
      eyebrow="Foundation"
      title="What is an Entry Model"
      subtitle="An entry model is a repeatable checklist for how you get in — not a prediction of when the market moves."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {TIERS.map((tier) => {
          const open = openId === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : tier.id)}
              className={cn(
                "rounded-2xl border p-4 text-left transition focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none",
                tier.tone,
                open ? "ring-1 ring-white/20" : "hover:brightness-110",
              )}
            >
              <p className="text-sm font-semibold text-white">{tier.title}</p>
              <p className="mt-1 text-xs text-white/60">{tier.summary}</p>
              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    key="detail"
                    initial={reduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 text-sm leading-relaxed text-white/75">{tier.detail}</p>
                    <p className="mt-3 rounded-lg bg-black/25 px-3 py-2 font-mono text-[11px] tracking-wide text-white/70">
                      {tier.visual}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <MistakeCard title="Bad habit">
          Entering because candles look exciting. Excitement is not a trigger.
        </MistakeCard>
        <TipCard title="Average upgrade">
          Write the stop and target before you enter. If you cannot, you are not ready.
        </TipCard>
        <SuccessCard title="Professional habit">
          The click is boring. The process is the edge.
        </SuccessCard>
      </div>
    </SectionShell>
  );
}

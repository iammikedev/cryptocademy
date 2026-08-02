"use client";

import { useMemo, useState } from "react";

import { useTrendStore } from "../../stores/trend-store";
import { generateEmaSeries } from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { EmaToggle } from "../ui/ema-toggle";
import { GlowCard } from "../ui/glow-card";
import { TrendCard } from "../ui/trend-card";

interface EmaLessonProps {
  onContinue: () => void;
}

const IDEAS = [
  {
    id: "above",
    title: "Above EMA",
    copy: "Bullish filter — prefer long ideas when price holds above rising EMA.",
  },
  {
    id: "below",
    title: "Below EMA",
    copy: "Bearish filter — prefer short ideas when price holds below falling EMA.",
  },
  {
    id: "cross",
    title: "Crossovers",
    copy: "Fast EMA crossing slow EMA is a lagging momentum shift — not a crystal ball.",
  },
  {
    id: "dynamic",
    title: "Dynamic S/R",
    copy: "In trends, pullbacks often react at EMA — living support / resistance.",
  },
] as const;

export function EmaLesson({ onContinue }: EmaLessonProps) {
  const emaVisibility = useTrendStore((s) => s.emaVisibility);
  const setEmaVisibility = useTrendStore((s) => s.setEmaVisibility);
  const markCardVisited = useTrendStore((s) => s.markCardVisited);
  const visitedCards = useTrendStore((s) => s.visitedCards);
  const [focus, setFocus] = useState<(typeof IDEAS)[number]["id"]>("above");
  const candles = useMemo(() => generateEmaSeries(), []);

  return (
    <TrendCard
      eyebrow="Lesson 06"
      title="EMA as a Trend Filter"
      subtitle="Toggle EMAs. Structure first — EMA confirms."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <EmaToggle value={emaVisibility} onChange={setEmaVisibility} />

      <TrendChart
        className="mt-4"
        candles={candles}
        ema={emaVisibility}
        height={300}
        ariaLabel="EMA trend filter demonstration"
      />

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {IDEAS.map((idea) => {
          const visited = visitedCards.includes(idea.id);
          return (
            <GlowCard
              key={idea.id}
              interactive
              selected={focus === idea.id}
              glow={visited ? "accent" : "none"}
              onClick={() => {
                setFocus(idea.id);
                markCardVisited(idea.id);
              }}
              aria-label={idea.title}
            >
              <p className="text-sm font-semibold text-white">{idea.title}</p>
              <p className="mt-1 text-xs text-white/55">{idea.copy}</p>
            </GlowCard>
          );
        })}
      </div>
    </TrendCard>
  );
}

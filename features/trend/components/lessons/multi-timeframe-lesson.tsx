"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import type { TimeframeId } from "../../types";
import { generateTimeframeSeries } from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlowCard } from "../ui/glow-card";
import { TrendCard } from "../ui/trend-card";
import { TrendTimeline } from "../ui/trend-timeline";

interface MultiTimeframeLessonProps {
  onContinue: () => void;
}

const COPY: Record<TimeframeId, string> = {
  daily: "Daily sets the bias. If Daily disagrees, everything below is noise for entries.",
  "4h": "4H confirms or challenges the Daily story with clearer swing structure.",
  "1h": "1H is where pullbacks become tradable — still inside higher-TF context.",
  "15m": "15M is a trigger only. Never enter from 15M without context above.",
};

export function MultiTimeframeLesson({ onContinue }: MultiTimeframeLessonProps) {
  const reduced = useReducedMotion();
  const [tf, setTf] = useState<TimeframeId>("daily");
  const candles = useMemo(() => generateTimeframeSeries(tf), [tf]);

  return (
    <TrendCard
      eyebrow="Lesson 08"
      title="Multi-Timeframe Trend"
      subtitle="Context cascades downward. Trigger never becomes the thesis."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
        <TrendTimeline active={tf} onSelect={setTf} />
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={tf}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.28 }}
            >
              <TrendChart
                candles={candles}
                height={300}
                ariaLabel={`${tf} educational chart`}
              />
            </motion.div>
          </AnimatePresence>
          <GlowCard glow="accent">
            <p className="text-sm text-white/75">{COPY[tf]}</p>
          </GlowCard>
        </div>
      </div>
    </TrendCard>
  );
}

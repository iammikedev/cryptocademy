"use client";

import { Download, Sparkles } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { LIQUIDITY_CHAPTERS } from "../../constants/chapters";
import { useChapter } from "../../hooks/use-chapter";
import { CompletionBanner } from "../ui/completion-banner";
import { GlassPanel } from "../ui/glass-panel";
import { GlowCard } from "../ui/glow-card";
import { LessonCard } from "../ui/lesson-card";
import { StatisticBadge } from "../ui/statistic-badge";

interface SummaryChapterProps {
  onComplete: () => void;
}

const RULES = [
  "Liquidity = resting orders price can trade against.",
  "Buy-side pools above highs; sell-side pools below lows.",
  "Equal highs / lows stack the densest stop clusters.",
  "Sweeps take liquidity; grabs reject. Breakouts accept.",
  "Don’t park stops on the obvious swing — wait for the hunt.",
] as const;

const CHEAT = [
  { term: "BSL", meaning: "Buy-side liquidity above highs" },
  { term: "SSL", meaning: "Sell-side liquidity below lows" },
  { term: "EQH / EQL", meaning: "Equal highs / equal lows magnets" },
  { term: "Sweep", meaning: "Take the pool, often reverse" },
  { term: "Stop hunt", meaning: "Engineered run on retail stops" },
] as const;

function downloadNotes() {
  const body = [
    "Liquidity Academy — Notes",
    "",
    "Rules",
    ...RULES.map((r, i) => `${i + 1}. ${r}`),
    "",
    "Cheat sheet",
    ...CHEAT.map((c) => `${c.term}: ${c.meaning}`),
    "",
    "Educational content only. Not financial advice.",
  ].join("\n");

  const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "liquidity-academy-notes.txt";
  a.click();
  URL.revokeObjectURL(url);
}

export function SummaryChapter({ onComplete }: SummaryChapterProps) {
  const reduced = useReducedMotion();
  const { quizScore, quizXp, completionPercent } = useChapter();

  return (
    <LessonCard
      eyebrow="Chapter 11"
      title="Summary"
      subtitle="Timeline · rules · cheat sheet · next steps."
    >
      <div className="space-y-5">
        <CompletionBanner
          title="Module wrap"
          message="You can identify liquidity zones and avoid becoming the stop run."
          xp={quizXp || undefined}
        />

        <div className="flex flex-wrap gap-2">
          <StatisticBadge label="Progress" value={`${completionPercent}%`} tone="success" />
          <StatisticBadge
            label="Quiz"
            value={quizScore === null ? "—" : `${Math.round(quizScore * 100)}%`}
            tone={quizScore !== null && quizScore >= 0.7 ? "success" : "neutral"}
          />
          <StatisticBadge label="XP" value={quizXp} tone="warning" />
        </div>

        <GlassPanel>
          <p className="mb-3 text-xs font-medium tracking-wide text-white/40 uppercase">
            Lesson timeline
          </p>
          <ol className="space-y-2">
            {LIQUIDITY_CHAPTERS.filter((c) => c.number > 0).map((chapter, i) => (
              <motion.li
                key={chapter.id}
                initial={reduced ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduced ? 0 : i * 0.04 }}
                className="flex items-center gap-3 text-sm text-white/70"
              >
                <span className="flex size-6 items-center justify-center rounded-lg bg-white/5 text-[11px] font-semibold text-[#FACC15]">
                  {chapter.number}
                </span>
                {chapter.title}
              </motion.li>
            ))}
          </ol>
        </GlassPanel>

        <div className="grid gap-4 md:grid-cols-2">
          <GlowCard glow="green">
            <p className="text-xs font-medium tracking-wide text-[#4ADE80] uppercase">Rules</p>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {RULES.map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span className="text-[#4ADE80]" aria-hidden>
                    ▸
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </GlowCard>

          <GlowCard glow="amber">
            <p className="text-xs font-medium tracking-wide text-[#FACC15] uppercase">
              Cheat sheet
            </p>
            <ul className="mt-3 space-y-2">
              {CHEAT.map((row) => (
                <li key={row.term} className="text-sm">
                  <span className="font-semibold text-white">{row.term}</span>
                  <span className="text-white/45"> — {row.meaning}</span>
                </li>
              ))}
            </ul>
          </GlowCard>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant="secondary"
            className="rounded-2xl bg-white/5 text-white hover:bg-white/10"
            onClick={downloadNotes}
          >
            <Download className="size-4" />
            Download notes
          </Button>
          <Button
            type="button"
            className="rounded-2xl bg-[#4ADE80] text-[#05070B] hover:bg-[#4ADE80]/90"
            onClick={onComplete}
          >
            <Sparkles className="size-4" />
            Mark module complete
          </Button>
        </div>
      </div>
    </LessonCard>
  );
}

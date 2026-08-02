"use client";

import type { ChallengeScores } from "@/types/psychology";

import { GlassCard } from "./glass-card";

const LABELS: { key: keyof Omit<ChallengeScores, "overall">; label: string }[] = [
  { key: "patience", label: "Patience" },
  { key: "discipline", label: "Discipline" },
  { key: "riskAwareness", label: "Risk awareness" },
  { key: "consistency", label: "Consistency" },
  { key: "emotionalControl", label: "Emotional control" },
  { key: "decisionQuality", label: "Decision quality" },
];

interface ScoreCardProps {
  scores: ChallengeScores;
  feedback: string[];
}

export function ScoreCard({ scores, feedback }: ScoreCardProps) {
  return (
    <GlassCard glow="violet" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] tracking-[0.14em] text-white/40 uppercase">Challenge score</p>
          <p className="text-3xl font-semibold text-white">{scores.overall}</p>
        </div>
        <p className="text-sm text-white/50">Process orientation · not P&L prediction</p>
      </div>

      <div className="space-y-3">
        {LABELS.map(({ key, label }) => (
          <div key={key} className="space-y-1">
            <div className="flex justify-between text-xs text-white/55">
              <span>{label}</span>
              <span>{scores[key]}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#22D3EE]"
                style={{ width: `${scores[key]}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <ul className="space-y-2">
        {feedback.map((line) => (
          <li
            key={line}
            className="rounded-xl border border-white/8 bg-black/20 px-3 py-2 text-sm text-white/65"
          >
            {line}
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}

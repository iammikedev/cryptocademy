"use client";

import { useMemo, useState } from "react";

import {
  buildChallengeFeedback,
  finalizeChallengeScores,
  shuffleChallengeSituations,
} from "@/lib/academy/psychology";
import type { ChallengeTrait } from "@/types/psychology";

import { usePsychologyStore } from "../stores/psychology-store";
import { GlassCard } from "./glass-card";
import { ScoreCard } from "./score-card";

type RawScores = Record<ChallengeTrait, number>;

const EMPTY_RAW: RawScores = {
  patience: 0,
  discipline: 0,
  riskAwareness: 0,
  consistency: 0,
  emotionalControl: 0,
  decisionQuality: 0,
};

export function FinalChallenge() {
  const setChallengeScores = usePsychologyStore((s) => s.setChallengeScores);
  const saved = usePsychologyStore((s) => s.challengeScores);
  const completeSection = usePsychologyStore((s) => s.completeSection);

  const [seed, setSeed] = useState(0);
  const situations = useMemo(() => shuffleChallengeSituations(20), [seed]);
  const [index, setIndex] = useState(0);
  const [raw, setRaw] = useState<RawScores>(EMPTY_RAW);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState<string[]>([]);

  const retake = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setRaw(EMPTY_RAW);
    setFinished(false);
    setFeedback([]);
  };

  if (finished) {
    const scores = saved ?? finalizeChallengeScores(raw, situations.length);
    return (
      <div className="space-y-4">
        <ScoreCard
          scores={scores}
          feedback={feedback.length ? feedback : buildChallengeFeedback(scores)}
        />
        <button
          type="button"
          onClick={retake}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
        >
          Retake challenge
        </button>
      </div>
    );
  }

  const current = situations[index];
  if (!current) return null;

  return (
    <GlassCard glow="violet" className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] tracking-[0.14em] text-white/40 uppercase">
          Situation {index + 1} / {situations.length}
        </p>
        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full bg-[#A78BFA]"
            style={{ width: `${((index + 1) / situations.length) * 100}%` }}
          />
        </div>
      </div>

      <p className="text-base leading-relaxed text-white/85">{current.situation}</p>

      <div className="grid gap-2">
        {current.options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => {
              const next = { ...raw };
              for (const [key, value] of Object.entries(option.scores) as [
                ChallengeTrait,
                number,
              ][]) {
                next[key] += value;
              }

              if (index >= situations.length - 1) {
                const scores = finalizeChallengeScores(next, situations.length);
                const lines = buildChallengeFeedback(scores);
                setRaw(next);
                setChallengeScores(scores);
                setFeedback(lines);
                setFinished(true);
                completeSection("final-challenge");
              } else {
                setRaw(next);
                setIndex((i) => i + 1);
              }
            }}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white/75 transition hover:border-[#A78BFA]/40 hover:bg-[#A78BFA]/10 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
          >
            {option.label}
          </button>
        ))}
      </div>
    </GlassCard>
  );
}

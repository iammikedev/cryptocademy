"use client";

import { useEffect, useMemo, useRef } from "react";

import { SAMPLE_JOURNAL_ENTRIES } from "@/lib/academy/psychology/sample-journal";
import { computeReflectionStats } from "@/lib/academy/psychology/scoring";

import { usePsychologyStore } from "../stores/psychology-store";
import { GlassCard } from "./glass-card";

export function ReflectionChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const journalEntries = usePsychologyStore((s) => s.journalEntries);
  const usingSample = journalEntries.length === 0;
  const entries = usingSample ? SAMPLE_JOURNAL_ENTRIES : journalEntries;
  const stats = useMemo(() => computeReflectionStats(entries), [entries]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const emotionCounts = new Map<string, number>();
    for (const entry of entries) {
      emotionCounts.set(
        entry.emotionBefore,
        (emotionCounts.get(entry.emotionBefore) ?? 0) + 1,
      );
    }
    const bars = [...emotionCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    const max = Math.max(...bars.map(([, c]) => c), 1);
    const barW = (width - 40) / Math.max(bars.length, 1);

    bars.forEach(([label, count], i) => {
      const h = (count / max) * (height - 50);
      const x = 20 + i * barW;
      const y = height - 28 - h;
      const grad = ctx.createLinearGradient(0, y, 0, height);
      grad.addColorStop(0, "rgba(167,139,250,0.9)");
      grad.addColorStop(1, "rgba(34,211,238,0.35)");
      ctx.fillStyle = grad;
      const bw = barW - 12;
      const radius = 8;
      ctx.beginPath();
      ctx.moveTo(x + 6 + radius, y);
      ctx.arcTo(x + 6 + bw, y, x + 6 + bw, y + h, radius);
      ctx.arcTo(x + 6 + bw, y + h, x + 6, y + h, radius);
      ctx.arcTo(x + 6, y + h, x + 6, y, radius);
      ctx.arcTo(x + 6, y, x + 6 + bw, y, radius);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.font = "10px ui-sans-serif, system-ui";
      ctx.textAlign = "center";
      ctx.fillText(label.slice(0, 8), x + barW / 2, height - 10);
    });
  }, [entries]);

  return (
    <div className="space-y-4">
      {usingSample ? (
        <p className="text-xs text-[#FACC15]/80">
          Showing sample journal data — add your own entries to personalize this dashboard.
        </p>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Most common emotion" value={stats.mostCommonEmotion ?? "—"} />
        <Stat label="Avg confidence" value={String(stats.averageConfidence)} />
        <Stat
          label="Common mistake"
          value={stats.mostCommonMistake ?? "—"}
          small
        />
        <Stat label="Entries" value={String(stats.entryCount)} />
        <Stat
          label="Winning states"
          value={stats.winningEmotions.join(", ") || "—"}
          small
        />
        <Stat
          label="Losing states"
          value={stats.losingEmotions.join(", ") || "—"}
          small
        />
        <Stat label="Discipline streak" value={String(stats.longestDisciplinedStreak)} />
        <Stat label="Losing streak" value={String(stats.longestLosingStreak)} />
      </div>

      <GlassCard glow="violet" className="p-3">
        <p className="mb-2 text-[11px] tracking-wide text-white/40 uppercase">
          Emotion frequency (before trade)
        </p>
        <canvas
          ref={canvasRef}
          className="h-48 w-full"
          role="img"
          aria-label="Bar chart of most common emotions before trades"
        />
      </GlassCard>
    </div>
  );
}

function Stat({
  label,
  value,
  small,
}: {
  label: string;
  value: string;
  small?: boolean;
}) {
  return (
    <GlassCard glow="none" className="space-y-1">
      <p className="text-[11px] text-white/40">{label}</p>
      <p className={small ? "text-sm capitalize text-white/80" : "text-lg capitalize text-white"}>
        {value}
      </p>
    </GlassCard>
  );
}

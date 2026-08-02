"use client";

import { motion } from "motion/react";
import {
  Activity,
  Award,
  Flame,
  Percent,
  Scale,
  Target,
  TrendingDown,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";

import { AnimatedCounter } from "@/features/journal/components/animated-counter";
import { GlassCard } from "@/features/journal/components/glass-card";
import { fadeUp, staggerContainer } from "@/features/journal/animations/variants";
import { formatPercent, formatRr, formatUsd, pnlTone } from "@/features/journal/lib/format";
import type { HeroStatistics } from "@/features/journal/lib/statistics";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface StatisticsProps {
  hero: HeroStatistics;
}

interface StatDef {
  key: string;
  label: string;
  value: number;
  format: (value: number) => string;
  icon: typeof Activity;
  tone?: "profit" | "loss" | "neutral";
}

export function Statistics({ hero }: StatisticsProps) {
  const reduced = useReducedMotion();

  const stats: StatDef[] = [
    {
      key: "trades",
      label: "Total Trades",
      value: hero.totalTrades,
      format: (v) => String(Math.round(v)),
      icon: Activity,
    },
    {
      key: "winRate",
      label: "Win Rate",
      value: hero.winRate,
      format: formatPercent,
      icon: Percent,
      tone: hero.winRate >= 50 ? "profit" : "loss",
    },
    {
      key: "avgRr",
      label: "Average RR",
      value: hero.averageRr,
      format: formatRr,
      icon: Scale,
    },
    {
      key: "netPnl",
      label: "Net PnL",
      value: hero.netPnL,
      format: (v) => formatUsd(v, { signed: true }),
      icon: hero.netPnL >= 0 ? TrendingUp : TrendingDown,
      tone: pnlTone(hero.netPnL),
    },
    {
      key: "pf",
      label: "Profit Factor",
      value: Number.isFinite(hero.profitFactor) ? hero.profitFactor : 99,
      format: (v) => (Number.isFinite(hero.profitFactor) ? v.toFixed(2) : "∞"),
      icon: Zap,
      tone: hero.profitFactor >= 1.5 ? "profit" : "neutral",
    },
    {
      key: "expectancy",
      label: "Expectancy",
      value: hero.expectancy,
      format: (v) => formatUsd(v, { signed: true }),
      icon: Target,
      tone: pnlTone(hero.expectancy),
    },
    {
      key: "avgWin",
      label: "Average Win",
      value: hero.averageWin,
      format: (v) => formatUsd(v),
      icon: Trophy,
      tone: "profit",
    },
    {
      key: "avgLoss",
      label: "Average Loss",
      value: hero.averageLoss,
      format: (v) => formatUsd(v),
      icon: TrendingDown,
      tone: "loss",
    },
    {
      key: "streak",
      label: "Current Streak",
      value: hero.currentStreak,
      format: (v) => (v > 0 ? `W${Math.round(v)}` : v < 0 ? `L${Math.abs(Math.round(v))}` : "—"),
      icon: Flame,
      tone: hero.currentStreak > 0 ? "profit" : hero.currentStreak < 0 ? "loss" : "neutral",
    },
    {
      key: "largestWin",
      label: "Largest Win",
      value: hero.largestWin,
      format: (v) => formatUsd(v, { signed: true }),
      icon: Award,
      tone: "profit",
    },
    {
      key: "largestLoss",
      label: "Largest Loss",
      value: hero.largestLoss,
      format: (v) => formatUsd(v, { signed: true }),
      icon: TrendingDown,
      tone: "loss",
    },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial={reduced ? false : "hidden"}
      animate="visible"
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div key={stat.key} variants={fadeUp}>
            <GlassCard className="h-full gap-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {stat.label}
                </p>
                <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </div>
              <AnimatedCounter
                value={stat.value}
                format={stat.format}
                className={cn(
                  "text-2xl font-semibold tracking-tight tabular-nums",
                  stat.tone === "profit" && "text-[var(--badge-profit)]",
                  stat.tone === "loss" && "text-[var(--badge-loss)]",
                )}
              />
            </GlassCard>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

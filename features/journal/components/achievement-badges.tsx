"use client";

import { Award, Flame, Shield, Sparkles, Target } from "lucide-react";

import { GlassCard } from "@/features/journal/components/glass-card";
import type { AnalyticsInsights, HeroStatistics } from "@/features/journal/lib/statistics";
import type { Trade } from "@/features/journal/types/trade";
import { cn } from "@/lib/utils";

interface AchievementBadgesProps {
  trades: Trade[];
  hero: HeroStatistics;
  insights: AnalyticsInsights;
}

export function AchievementBadges({ trades, hero, insights }: AchievementBadgesProps) {
  const badges = [
    {
      id: "first-ten",
      label: "First 10 trades",
      earned: trades.length >= 10,
      icon: Target,
    },
    {
      id: "process-a",
      label: "A-grade streak",
      earned: trades.filter((trade) => trade.grade === "A").length >= 3,
      icon: Sparkles,
    },
    {
      id: "risk-monk",
      label: "Risk monk",
      earned: insights.riskDisciplineScore >= 80,
      icon: Shield,
    },
    {
      id: "consistency",
      label: "Consistency",
      earned: insights.consistencyScore >= 70,
      icon: Flame,
    },
    {
      id: "edge",
      label: "Positive expectancy",
      earned: hero.expectancy > 0 && hero.totalTrades >= 8,
      icon: Award,
    },
  ];

  return (
    <GlassCard hover={false} className="space-y-3">
      <div>
        <h3 className="text-sm font-medium">Achievement badges</h3>
        <p className="text-xs text-muted-foreground">Process milestones from your journal</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {badges.map((badge) => {
          const Icon = badge.icon;
          return (
            <div
              key={badge.id}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs",
                badge.earned
                  ? "border-amber-400/30 bg-amber-400/10 text-amber-100"
                  : "border-white/8 bg-white/[0.02] text-muted-foreground opacity-60",
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {badge.label}
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

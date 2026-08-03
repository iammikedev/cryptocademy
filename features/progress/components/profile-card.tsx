"use client";

import { UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/features/progress/components/progress-ring";
import { XpBar } from "@/features/progress/components/xp-bar";
import { useAchievements } from "@/features/progress/hooks/use-achievements";
import { useProgressSummary } from "@/features/progress/hooks/use-progress-summary";
import { cn } from "@/lib/utils";

interface ProfileCardProps {
  className?: string;
  displayName?: string | null;
}

export function ProfileCard({ className, displayName }: ProfileCardProps) {
  const summary = useProgressSummary();
  const { unlockedCount, total, completionPercent } = useAchievements();
  const borderClass = summary.level.unlocks.profileBorder;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <CardTitle className="text-base">Trader profile</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "flex size-16 items-center justify-center rounded-full border-2 bg-muted text-muted-foreground",
              borderClass === "border-rookie" && "border-muted-foreground",
              borderClass === "border-novice" && "border-sky-400",
              borderClass === "border-student" && "border-emerald-400",
              borderClass === "border-trader" && "border-amber-400",
              borderClass === "border-advanced" && "border-violet-400",
              borderClass === "border-professional" && "border-yellow-400",
              borderClass === "border-technician" && "border-cyan-400",
              borderClass === "border-risk-manager" && "border-orange-400",
              borderClass === "border-wizard" && "border-fuchsia-400",
              borderClass === "border-elite" &&
                "border-[var(--accent)] shadow-[0_0_24px_oklch(0.55_0.12_165_/_0.4)]",
            )}
            aria-hidden="true"
          >
            <UserRound className="size-7" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-lg font-semibold text-foreground">
              {displayName?.trim() || "Anonymous trader"}
            </p>
            <p className="text-sm text-muted-foreground">
              Level {summary.level.level} · {summary.level.title}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Badge variant="outline">{summary.level.xp.toLocaleString()} XP</Badge>
              <Badge variant="outline">Rank {summary.level.title}</Badge>
            </div>
          </div>
          <ProgressRing progress={completionPercent} size={64} className="ml-auto" />
        </div>

        <XpBar
          progress={summary.level.progress}
          xpIntoLevel={summary.level.xpIntoLevel}
          xpForNextLevel={summary.level.xpForNextLevel}
          level={summary.level.level}
          title={summary.level.title}
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <ProfileStat label="Achievements" value={`${unlockedCount}/${total}`} />
          <ProfileStat label="Current streak" value={`${summary.streaks.login}d`} />
          <ProfileStat label="Longest streak" value={`${summary.streaks.longestLogin}d`} />
          <ProfileStat label="Favorite module" value={summary.favoriteModule ?? "Not set"} />
        </div>

        <p className="text-xs text-muted-foreground">
          Completion {summary.progress.overallCompletion}% · Accuracy {summary.progress.accuracy}%
        </p>
      </CardContent>
    </Card>
  );
}

function ProfileStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

"use client";

import { UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/features/progress/components/progress-ring";
import { XpBar } from "@/features/progress/components/xp-bar";
import { useAchievements } from "@/features/progress/hooks/use-achievements";
import { useDiscipline } from "@/features/progress/hooks/use-discipline";
import { useProgressSummary } from "@/features/progress/hooks/use-progress-summary";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import { cn } from "@/lib/utils";

interface ProfileCardProps {
  className?: string;
  displayName?: string | null;
}

const BORDER_CLASS: Record<string, string> = {
  "border-beginner": "border-muted-foreground",
  "border-student": "border-sky-400",
  "border-apprentice": "border-emerald-400",
  "border-junior": "border-lime-400",
  "border-trader": "border-amber-400",
  "border-advanced": "border-violet-400",
  "border-professional": "border-yellow-400",
  "border-elite": "border-orange-400",
  "border-master": "border-fuchsia-400",
  "border-mentor": "border-[var(--accent)] shadow-[0_0_24px_oklch(0.55_0.12_165_/_0.4)]",
  // Legacy persisted borders
  "border-rookie": "border-muted-foreground",
  "border-novice": "border-sky-400",
  "border-technician": "border-cyan-400",
  "border-risk-manager": "border-orange-400",
  "border-wizard": "border-fuchsia-400",
};

export function ProfileCard({ className, displayName }: ProfileCardProps) {
  const summary = useProgressSummary();
  const { unlockedCount, total, completionPercent } = useAchievements();
  const { score: disciplineScore } = useDiscipline();
  const counters = useProgressStore((state) => state.counters);
  const borderClass = summary.level.unlocks.profileBorder;
  const pendingLessons = Math.max(0, 40 - counters.lessonsCompleted);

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
              BORDER_CLASS[borderClass] ?? "border-muted-foreground",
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
              <Badge variant="outline">Discipline {disciplineScore}</Badge>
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
          <ProfileStat label="Lessons done" value={String(counters.lessonsCompleted)} />
          <ProfileStat label="Pending lessons" value={String(pendingLessons)} />
          <ProfileStat label="Learning hours" value={String(summary.learningHours)} />
          <ProfileStat label="Avg quiz" value={`${summary.averageQuizScore}%`} />
          <ProfileStat label="Replay accuracy" value={`${summary.replayAccuracy}%`} />
          <ProfileStat label="Journal entries" value={String(counters.journalEntries)} />
          <ProfileStat label="Current streak" value={`${summary.streaks.login}d`} />
          <ProfileStat label="Longest streak" value={`${summary.streaks.longestLogin}d`} />
          <ProfileStat label="Practice streak" value={`${summary.streaks.practice}d`} />
          <ProfileStat label="Sims finished" value={String(counters.simulationsFinished)} />
          <ProfileStat label="Favorite module" value={summary.favoriteModule ?? "Not set"} />
        </div>

        <p className="text-xs text-muted-foreground">
          Completion {summary.progress.overallCompletion}% · Process accuracy{" "}
          {summary.progress.accuracy}%
        </p>
      </CardContent>
    </Card>
  );
}

function ProfileStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 transition-colors hover:bg-white/[0.04]">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

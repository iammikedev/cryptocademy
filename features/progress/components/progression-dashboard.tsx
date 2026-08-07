"use client";

import {
  Award,
  BarChart3,
  Flame,
  Gauge,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityHeatmap } from "@/features/progress/components/activity-heatmap";
import { DisciplineGauge } from "@/features/progress/components/discipline-gauge";
import { FloatingXp } from "@/features/progress/components/floating-xp";
import { ProgressRing } from "@/features/progress/components/progress-ring";
import { XpBar } from "@/features/progress/components/xp-bar";
import { useDiscipline } from "@/features/progress/hooks/use-discipline";
import { useProgressSummary } from "@/features/progress/hooks/use-progress-summary";
import { useNotificationStore } from "@/features/progress/stores/notification-store";
import { useProgressStore } from "@/features/progress/stores/progress-store";

export function OverallProgressCard() {
  const { progress } = useProgressSummary();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          <Gauge className="size-4 text-primary" aria-hidden="true" />
          Overall progress
        </CardTitle>
        <ProgressRing progress={progress.overallCompletion} size={56} />
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
        <Stat label="Lessons" value={`${progress.lessonProgress}%`} />
        <Stat label="Quizzes" value={`${progress.quizProgress}%`} />
        <Stat label="Sims" value={`${progress.simulationProgress}%`} />
        <Stat label="Journal" value={`${progress.journalProgress}%`} />
      </CardContent>
    </Card>
  );
}

export function XpCard() {
  const summary = useProgressSummary();
  const xp = useProgressStore((state) => state.xp);
  const lastXpFloat = useNotificationStore((state) => state.lastXpFloat);

  return (
    <Card className="relative overflow-hidden">
      {lastXpFloat ? <FloatingXp amount={lastXpFloat.amount} id={lastXpFloat.id} /> : null}
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="size-4 text-primary" aria-hidden="true" />
          Experience
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-3xl font-semibold tabular-nums text-foreground">{xp.toLocaleString()} XP</p>
        <XpBar
          progress={summary.level.progress}
          xpIntoLevel={summary.level.xpIntoLevel}
          xpForNextLevel={summary.level.xpForNextLevel}
          level={summary.level.level}
          title={summary.level.title}
        />
      </CardContent>
    </Card>
  );
}

export function LevelCards() {
  const { level } = useProgressSummary();

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Current level</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold text-foreground">
            {level.level} · {level.title}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{level.unlocks.profileBorder}</p>
          <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
            <li>Lessons: {level.unlocks.lessons.join(", ") || "—"}</li>
            <li>Simulations: {level.unlocks.simulations.join(", ") || "—"}</li>
            <li>Quizzes: {level.unlocks.quizzes.join(", ") || "—"}</li>
            <li>Replay: {level.unlocks.replay.join(", ") || "—"}</li>
            <li>Psychology: {level.unlocks.psychology.join(", ") || "—"}</li>
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Next level</CardTitle>
        </CardHeader>
        <CardContent>
          {level.nextLevel ? (
            <>
              <p className="text-2xl font-semibold text-foreground">
                {level.nextLevel.level} · {level.nextLevel.title}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{level.nextLevel.reward}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">You have reached Mentor.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export function AchievementStatsCard() {
  const { achievementsUnlocked, achievementsRemaining, achievementsTotal, progress } =
    useProgressSummary();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          <Trophy className="size-4 text-primary" aria-hidden="true" />
          Achievements
        </CardTitle>
        <Button asChild variant="ghost" size="sm">
          <Link href="/achievements">View all</Link>
        </Button>
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-3 text-center">
        <Stat label="Unlocked" value={String(achievementsUnlocked)} icon={Award} />
        <Stat label="Remaining" value={String(achievementsRemaining)} icon={Target} />
        <Stat label="Complete" value={`${progress.overallCompletion}%`} icon={BarChart3} />
        <p className="col-span-3 text-xs text-muted-foreground">
          {achievementsUnlocked} of {achievementsTotal} achievements collected
        </p>
      </CardContent>
    </Card>
  );
}

export function StreakStatsCard() {
  const { streaks } = useProgressSummary();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Flame className="size-4 text-[var(--chart-vwap)]" aria-hidden="true" />
          Streaks
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
        <Stat label="Learning" value={`${streaks.login}d`} />
        <Stat label="Practice" value={`${streaks.practice}d`} />
        <Stat label="Journal" value={`${streaks.journal}d`} />
        <Stat label="Replay" value={`${streaks.replay}d`} />
        <Stat label="Weekly" value={`${streaks.weekly}w`} />
        <Stat label="Longest" value={`${streaks.longestLogin}d`} />
      </CardContent>
    </Card>
  );
}

export function DisciplineCard() {
  const { score, label } = useDiscipline();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Discipline score</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <DisciplineGauge score={score} label={label} />
      </CardContent>
    </Card>
  );
}

export function ProgressionDashboard() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <XpCard />
        <OverallProgressCard />
      </div>
      <LevelCards />
      <div className="grid gap-4 lg:grid-cols-2">
        <AchievementStatsCard />
        <StreakStatsCard />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <DisciplineCard />
        <ActivityHeatmap />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon?: typeof Award;
}) {
  return (
    <div className="rounded-lg bg-muted/40 px-3 py-2">
      <div className="flex items-center justify-center gap-1 text-[11px] uppercase tracking-wide text-muted-foreground">
        {Icon ? <Icon className="size-3" aria-hidden="true" /> : null}
        {label}
      </div>
      <p className="mt-1 text-center text-base font-semibold tabular-nums text-foreground">{value}</p>
    </div>
  );
}

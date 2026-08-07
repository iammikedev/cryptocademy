"use client";

import { Gift } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useMissions } from "@/features/progress/hooks/use-missions";
import type { MissionRuntime } from "@/features/progress/types/mission";
import { resolveAchievementIcon } from "@/features/progress/utils/icon-map";

function MissionRow({
  mission,
  onClaim,
}: {
  mission: MissionRuntime;
  onClaim: (id: string) => void;
}) {
  const Icon = resolveAchievementIcon(mission.icon);
  const percent = Math.round((mission.progress / mission.target) * 100);

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-white/8 bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.04]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <Icon className="mt-0.5 size-4 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-foreground">{mission.title}</p>
            <p className="text-xs text-muted-foreground">{mission.description}</p>
          </div>
        </div>
        <span className="shrink-0 text-xs font-semibold text-[var(--accent)]">+{mission.xpReward}</span>
      </div>
      <Progress value={percent} />
      <div className="flex items-center justify-between">
        <span className="text-xs tabular-nums text-muted-foreground">
          {mission.progress} / {mission.target}
        </span>
        {mission.completed && !mission.claimed ? (
          <Button type="button" size="sm" onClick={() => onClaim(mission.id)}>
            Claim
          </Button>
        ) : mission.claimed ? (
          <span className="text-xs text-muted-foreground">Claimed</span>
        ) : null}
      </div>
    </div>
  );
}

function MissionCardShell({
  title,
  empty,
  missions,
  onClaim,
}: {
  title: string;
  empty: string;
  missions: MissionRuntime[];
  onClaim: (id: string) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Gift className="size-4 text-primary" aria-hidden="true" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {missions.length === 0 ? (
          <p className="text-sm text-muted-foreground">{empty}</p>
        ) : (
          missions.map((mission) => (
            <MissionRow key={mission.id} mission={mission} onClaim={onClaim} />
          ))
        )}
      </CardContent>
    </Card>
  );
}

export function DailyMissionsCard() {
  const { dailyMissions, claimMission } = useMissions();
  return (
    <MissionCardShell
      title="Daily challenges"
      empty="Challenges refresh after login."
      missions={dailyMissions}
      onClaim={claimMission}
    />
  );
}

export function WeeklyMissionsCard() {
  const { weeklyMissions, claimMission } = useMissions();
  return (
    <MissionCardShell
      title="Weekly challenges"
      empty="Weekly objectives appear after login."
      missions={weeklyMissions}
      onClaim={claimMission}
    />
  );
}

export function MonthlyMissionsCard() {
  const { monthlyMissions, claimMission } = useMissions();
  return (
    <MissionCardShell
      title="Monthly challenges"
      empty="Monthly challenges appear at the start of each month."
      missions={monthlyMissions}
      onClaim={claimMission}
    />
  );
}

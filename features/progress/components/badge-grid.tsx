"use client";

import { StaggerGroup, StaggerItem } from "@/components/motion";
import { AchievementCard } from "@/features/progress/components/achievement-card";
import { AchievementFilters } from "@/features/progress/components/achievement-filters";
import { ProgressRing } from "@/features/progress/components/progress-ring";
import { useAchievements } from "@/features/progress/hooks/use-achievements";

/** @deprecated Prefer AchievementGallery — kept as alias for existing imports. */
export function BadgeGrid() {
  return <AchievementGallery />;
}

export function AchievementGallery() {
  const { filtered, filters, setFilters, completionPercent, unlockedCount, total } = useAchievements();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/8 bg-card/70 p-4">
        <div>
          <p className="text-sm text-muted-foreground">Collection progress</p>
          <p className="text-lg font-semibold text-foreground">
            {unlockedCount} / {total} unlocked
          </p>
        </div>
        <ProgressRing progress={completionPercent} size={64} label={`${completionPercent}%`} />
      </div>

      <AchievementFilters filters={filters} onChange={setFilters} />

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-muted-foreground">
          No achievements match these filters.
        </p>
      ) : (
        <StaggerGroup className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((achievement) => (
            <StaggerItem key={achievement.id}>
              <AchievementCard achievement={achievement} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}
    </div>
  );
}

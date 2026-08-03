import { PageHeader } from "@/components/layout";
import { AchievementGallery } from "@/features/progress";

export default function AchievementsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Achievements"
        description="Milestones across lessons, simulations, journaling, and discipline."
      />
      <AchievementGallery />
    </div>
  );
}

"use client";

import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { useSettings } from "@/features/settings/hooks/use-settings";

interface SectionProps {
  hidden?: boolean;
}

export function NotificationsSettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const n = settings.notifications;

  return (
    <SettingsSection
      id="notifications"
      title="Notifications"
      description="Reminders and achievement alerts for your learning cadence."
      hidden={hidden}
    >
      <SettingsCard title="Learning alerts">
        {isFieldVisible("notifications.lessonComplete", "notifications") ? (
          <SettingsSwitch
            id="notif-lesson"
            label="Lesson complete"
            description="Notify when a lesson is finished."
            checked={n.lessonComplete}
            onCheckedChange={(checked) => update("notifications.lessonComplete", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("notifications.achievementUnlocked", "notifications") ? (
          <SettingsSwitch
            id="notif-achievement"
            label="Achievement unlocked"
            description="Celebrate new badges and milestones."
            checked={n.achievementUnlocked}
            onCheckedChange={(checked) => update("notifications.achievementUnlocked", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("notifications.dailyReminder", "notifications") ? (
          <SettingsSwitch
            id="notif-daily"
            label="Daily reminder"
            description="Prompt to complete your daily learning goal."
            checked={n.dailyReminder}
            onCheckedChange={(checked) => update("notifications.dailyReminder", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("notifications.weeklyReview", "notifications") ? (
          <SettingsSwitch
            id="notif-weekly"
            label="Weekly review"
            description="Remind you to review journal and analytics."
            checked={n.weeklyReview}
            onCheckedChange={(checked) => update("notifications.weeklyReview", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("notifications.newLessons", "notifications") ? (
          <SettingsSwitch
            id="notif-new-lessons"
            label="New lessons"
            description="Hear about newly published curriculum."
            checked={n.newLessons}
            onCheckedChange={(checked) => update("notifications.newLessons", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Practice & system">
        {isFieldVisible("notifications.tradingChallenge", "notifications") ? (
          <SettingsSwitch
            id="notif-challenge"
            label="Trading challenge"
            description="Alerts for challenge start and deadlines."
            checked={n.tradingChallenge}
            onCheckedChange={(checked) => update("notifications.tradingChallenge", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("notifications.simulatorReady", "notifications") ? (
          <SettingsSwitch
            id="notif-sim"
            label="Simulator ready"
            description="Notify when a long simulation finishes loading."
            checked={n.simulatorReady}
            onCheckedChange={(checked) => update("notifications.simulatorReady", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("notifications.browserNotifications", "notifications") ? (
          <SettingsSwitch
            id="notif-browser"
            label="Browser notifications"
            description="Allow system notifications when permitted."
            checked={n.browserNotifications}
            onCheckedChange={async (checked) => {
              if (checked && typeof window !== "undefined" && "Notification" in window) {
                if (Notification.permission === "default") {
                  await Notification.requestPermission();
                }
              }
              update("notifications.browserNotifications", checked);
            }}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}

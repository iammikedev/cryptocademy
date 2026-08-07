"use client";

import { useSettings } from "@/features/settings/hooks/use-settings";
import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSelect } from "@/features/settings/components/settings-select";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { SettingsTextField } from "@/features/settings/components/settings-text-field";
import type { DateFormat, NumberFormat } from "@/features/settings/types/settings";

interface SectionProps {
  hidden?: boolean;
}

export function GeneralSettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const g = settings.general;

  return (
    <SettingsSection
      id="general"
      title="General"
      description="Profile, locale, and session defaults for your learning workspace."
      hidden={hidden}
    >
      <SettingsCard title="Profile & locale" description="How you appear and how values are formatted.">
        {isFieldVisible("general.username", "general") ? (
          <SettingsTextField
            id="general-username"
            label="Username"
            description="Display name shown on your profile and leaderboard."
            value={g.username}
            onChange={(value) => update("general.username", value)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("general.language", "general") ? (
          <SettingsSelect
            id="general-language"
            label="Preferred language"
            description="Interface language for lessons and UI copy."
            value={g.language}
            onChange={(value) => update("general.language", value)}
            options={[
              { value: "en", label: "English" },
              { value: "es", label: "Español" },
              { value: "pt", label: "Português" },
              { value: "tl", label: "Filipino" },
            ]}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("general.timezone", "general") ? (
          <SettingsSelect
            id="general-timezone"
            label="Timezone"
            description="Used for daily reminders and streak resets."
            value={g.timezone}
            onChange={(value) => update("general.timezone", value)}
            options={[
              { value: "UTC", label: "UTC" },
              { value: "America/New_York", label: "Eastern (US)" },
              { value: "America/Los_Angeles", label: "Pacific (US)" },
              { value: "Europe/London", label: "London" },
              { value: "Asia/Manila", label: "Manila" },
              { value: "Asia/Singapore", label: "Singapore" },
              { value: "Asia/Tokyo", label: "Tokyo" },
            ]}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("general.dateFormat", "general") ? (
          <SettingsSelect
            id="general-date-format"
            label="Date format"
            description="How dates appear in the journal and analytics."
            value={g.dateFormat}
            onChange={(value) => update("general.dateFormat", value as DateFormat)}
            options={[
              { value: "mdy", label: "MM/DD/YYYY" },
              { value: "dmy", label: "DD/MM/YYYY" },
              { value: "ymd", label: "YYYY-MM-DD" },
            ]}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("general.numberFormat", "general") ? (
          <SettingsSelect
            id="general-number-format"
            label="Number format"
            description="Decimal and thousands separators for prices and PnL."
            value={g.numberFormat}
            onChange={(value) => update("general.numberFormat", value as NumberFormat)}
            options={[
              { value: "en-US", label: "1,234.56 (US)" },
              { value: "de-DE", label: "1.234,56 (EU)" },
              { value: "en-PH", label: "1,234.56 (PH)" },
            ]}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Session" description="Autosave and onboarding helpers.">
        {isFieldVisible("general.autosave", "general") ? (
          <SettingsSwitch
            id="general-autosave"
            label="Autosave"
            description="Persist progress and preferences automatically."
            checked={g.autosave}
            onCheckedChange={(checked) => update("general.autosave", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("general.rememberLastLesson", "general") ? (
          <SettingsSwitch
            id="general-remember-lesson"
            label="Remember last lesson"
            description="Resume where you left off on the home dashboard."
            checked={g.rememberLastLesson}
            onCheckedChange={(checked) => update("general.rememberLastLesson", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("general.onboardingTips", "general") ? (
          <SettingsSwitch
            id="general-onboarding-tips"
            label="Enable onboarding tips"
            description="Show contextual tips while you learn the product."
            checked={g.onboardingTips}
            onCheckedChange={(checked) => update("general.onboardingTips", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}

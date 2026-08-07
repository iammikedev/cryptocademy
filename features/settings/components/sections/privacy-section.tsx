"use client";

import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSelect } from "@/features/settings/components/settings-select";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { useSettings } from "@/features/settings/hooks/use-settings";
import type { DataStorageLocation } from "@/features/settings/types/settings";

interface SectionProps {
  hidden?: boolean;
}

export function PrivacySettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const p = settings.privacy;

  return (
    <SettingsSection
      id="privacy"
      title="Privacy"
      description="Analytics and storage preferences. Educational data stays under your control."
      hidden={hidden}
    >
      <SettingsCard title="Telemetry">
        {isFieldVisible("privacy.analytics", "privacy") ? (
          <SettingsSwitch
            id="privacy-analytics"
            label="Analytics"
            description="Share anonymized product usage to improve lessons."
            checked={p.analytics}
            onCheckedChange={(checked) => update("privacy.analytics", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("privacy.crashReports", "privacy") ? (
          <SettingsSwitch
            id="privacy-crash"
            label="Crash reports"
            description="Send diagnostic reports when something fails."
            checked={p.crashReports}
            onCheckedChange={(checked) => update("privacy.crashReports", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("privacy.anonymousUsage", "privacy") ? (
          <SettingsSwitch
            id="privacy-anonymous"
            label="Anonymous usage"
            description="Strip personal identifiers from telemetry."
            checked={p.anonymousUsage}
            onCheckedChange={(checked) => update("privacy.anonymousUsage", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("privacy.cookiePreferences", "privacy") ? (
          <SettingsSwitch
            id="privacy-cookies"
            label="Cookie preferences"
            description="Allow non-essential cookies when syncing."
            checked={p.cookiePreferences}
            onCheckedChange={(checked) => update("privacy.cookiePreferences", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Storage">
        {isFieldVisible("privacy.dataStorageLocation", "privacy") ? (
          <SettingsSelect
            id="privacy-storage"
            label="Data storage location"
            description="Keep data on-device or enable cloud sync scaffold."
            value={p.dataStorageLocation}
            onChange={(value) =>
              update("privacy.dataStorageLocation", value as DataStorageLocation)
            }
            options={[
              { value: "local", label: "This device only" },
              { value: "synced", label: "Cloud sync (scaffold)" },
            ]}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}

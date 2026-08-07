"use client";

import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { useSettings } from "@/features/settings/hooks/use-settings";

interface SectionProps {
  hidden?: boolean;
}

export function ExperimentalSettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const e = settings.experimental;

  return (
    <SettingsSection
      id="experimental"
      title="Experimental"
      description="Feature flags and developer tools. Expect unfinished edges."
      hidden={hidden}
    >
      <SettingsCard title="Feature flags" description="Opt into early product experiments.">
        {isFieldVisible("experimental.featureFlags", "experimental") ? (
          <SettingsSwitch
            id="exp-flags"
            label="Feature flags"
            description="Opt into staged rollouts early."
            checked={e.featureFlags}
            onCheckedChange={(checked) => update("experimental.featureFlags", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("experimental.betaAnimations", "experimental") ? (
          <SettingsSwitch
            id="exp-animations"
            label="Beta animations"
            description="Try unfinished motion experiments."
            checked={e.betaAnimations}
            onCheckedChange={(checked) => update("experimental.betaAnimations", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("experimental.newChartEngine", "experimental") ? (
          <SettingsSwitch
            id="exp-chart"
            label="New chart engine"
            description="Preview the next-generation canvas renderer."
            checked={e.newChartEngine}
            onCheckedChange={(checked) => update("experimental.newChartEngine", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("experimental.advancedSimulator", "experimental") ? (
          <SettingsSwitch
            id="exp-sim"
            label="Advanced simulator"
            description="Unlock experimental scenario tooling."
            checked={e.advancedSimulator}
            onCheckedChange={(checked) => update("experimental.advancedSimulator", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Developer">
        {isFieldVisible("experimental.developerMode", "experimental") ? (
          <SettingsSwitch
            id="exp-dev"
            label="Developer mode"
            description="Expose debug panels and internal ids."
            checked={e.developerMode}
            onCheckedChange={(checked) => update("experimental.developerMode", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("experimental.verboseLogging", "experimental") ? (
          <SettingsSwitch
            id="exp-verbose"
            label="Verbose logging"
            description="Log detailed client diagnostics to the console."
            checked={e.verboseLogging}
            onCheckedChange={(checked) => update("experimental.verboseLogging", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}

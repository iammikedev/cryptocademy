"use client";

import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSelect } from "@/features/settings/components/settings-select";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { useSettings } from "@/features/settings/hooks/use-settings";
import type { ColorBlindMode } from "@/features/settings/types/settings";

interface SectionProps {
  hidden?: boolean;
}

export function AccessibilitySettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const a = settings.accessibility;

  return (
    <SettingsSection
      id="accessibility"
      title="Accessibility"
      description="Motion, contrast, and keyboard support for inclusive learning."
      hidden={hidden}
    >
      <SettingsCard title="Vision & motion">
        {isFieldVisible("accessibility.highContrast", "accessibility") ? (
          <SettingsSwitch
            id="a11y-contrast"
            label="High contrast"
            description="Increase contrast for text and borders."
            checked={a.highContrast}
            onCheckedChange={(checked) => update("accessibility.highContrast", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("accessibility.reducedMotion", "accessibility") ? (
          <SettingsSwitch
            id="a11y-motion"
            label="Reduced motion"
            description="Prefer static transitions app-wide."
            checked={a.reducedMotion}
            onCheckedChange={(checked) => update("accessibility.reducedMotion", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("accessibility.largeButtons", "accessibility") ? (
          <SettingsSwitch
            id="a11y-buttons"
            label="Large buttons"
            description="Increase tap targets for primary actions."
            checked={a.largeButtons}
            onCheckedChange={(checked) => update("accessibility.largeButtons", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("accessibility.largeText", "accessibility") ? (
          <SettingsSwitch
            id="a11y-text"
            label="Large text"
            description="Boost reading size beyond font scale."
            checked={a.largeText}
            onCheckedChange={(checked) => update("accessibility.largeText", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("accessibility.colorBlindMode", "accessibility") ? (
          <SettingsSelect
            id="a11y-colorblind"
            label="Color blind mode"
            description="Adjust chart colors for color vision needs."
            value={a.colorBlindMode}
            onChange={(value) => update("accessibility.colorBlindMode", value as ColorBlindMode)}
            options={[
              { value: "none", label: "None" },
              { value: "protanopia", label: "Protanopia" },
              { value: "deuteranopia", label: "Deuteranopia" },
              { value: "tritanopia", label: "Tritanopia" },
            ]}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Assistive tech" description="Screen reader and keyboard helpers.">
        {isFieldVisible("accessibility.screenReaderLabels", "accessibility") ? (
          <SettingsSwitch
            id="a11y-sr"
            label="Screen reader labels"
            description="Expose richer accessible names on controls."
            checked={a.screenReaderLabels}
            onCheckedChange={(checked) => update("accessibility.screenReaderLabels", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("accessibility.keyboardNavigation", "accessibility") ? (
          <SettingsSwitch
            id="a11y-keyboard"
            label="Keyboard navigation"
            description="Enable full keyboard traversal helpers."
            checked={a.keyboardNavigation}
            onCheckedChange={(checked) => update("accessibility.keyboardNavigation", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("accessibility.focusRing", "accessibility") ? (
          <SettingsSwitch
            id="a11y-focus"
            label="Focus ring"
            description="Always show a visible focus indicator."
            checked={a.focusRing}
            onCheckedChange={(checked) => update("accessibility.focusRing", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("accessibility.tabNavigation", "accessibility") ? (
          <SettingsSwitch
            id="a11y-tab"
            label="Tab navigation"
            description="Optimize tab order for sequential browsing."
            checked={a.tabNavigation}
            onCheckedChange={(checked) => update("accessibility.tabNavigation", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}

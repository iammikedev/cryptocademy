"use client";

import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsColorPicker } from "@/features/settings/components/settings-color-picker";
import { SettingsRadio } from "@/features/settings/components/settings-radio";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { useSettings } from "@/features/settings/hooks/use-settings";
import type {
  AnimationSpeed,
  FontScale,
  ThemePreference,
} from "@/features/settings/types/settings";

interface SectionProps {
  hidden?: boolean;
}

export function AppearanceSettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const a = settings.appearance;

  return (
    <SettingsSection
      id="appearance"
      title="Appearance"
      description="Theme, typography, and visual density for a calmer study surface."
      hidden={hidden}
    >
      <SettingsCard title="Theme" description="Color mode and accent across the product.">
        {isFieldVisible("appearance.theme", "appearance") ? (
          <SettingsRadio
            id="appearance-theme"
            label="Theme"
            description="System, light, or dark appearance."
            value={a.theme}
            onChange={(value) => update("appearance.theme", value as ThemePreference)}
            options={[
              { value: "system", label: "System" },
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("appearance.accentColor", "appearance") ? (
          <SettingsColorPicker
            id="appearance-accent"
            label="Accent color"
            description="Primary highlight color across the interface."
            value={a.accentColor}
            onChange={(value) => update("appearance.accentColor", value)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Typography & motion" description="Reading comfort and transition pace.">
        {isFieldVisible("appearance.fontScale", "appearance") ? (
          <SettingsRadio
            id="appearance-font-scale"
            label="Font scale"
            description="Base text size for reading comfort."
            value={a.fontScale}
            onChange={(value) => update("appearance.fontScale", value as FontScale)}
            options={[
              { value: "small", label: "Small" },
              { value: "medium", label: "Medium" },
              { value: "large", label: "Large" },
            ]}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("appearance.animationSpeed", "appearance") ? (
          <SettingsRadio
            id="appearance-animation-speed"
            label="Animation speed"
            description="How quickly UI transitions play."
            value={a.animationSpeed}
            onChange={(value) => update("appearance.animationSpeed", value as AnimationSpeed)}
            options={[
              { value: "slow", label: "Slow" },
              { value: "normal", label: "Normal" },
              { value: "fast", label: "Fast" },
            ]}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("appearance.reducedMotion", "appearance") ? (
          <SettingsSwitch
            id="appearance-reduced-motion"
            label="Reduced motion"
            description="Minimize decorative animations."
            checked={a.reducedMotion}
            onCheckedChange={(checked) => update("appearance.reducedMotion", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Surface" description="Corners, density, and glass treatments.">
        {isFieldVisible("appearance.roundedUi", "appearance") ? (
          <SettingsSwitch
            id="appearance-rounded"
            label="Rounded UI"
            description="Softer corner radii on cards and controls."
            checked={a.roundedUi}
            onCheckedChange={(checked) => update("appearance.roundedUi", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("appearance.compactMode", "appearance") ? (
          <SettingsSwitch
            id="appearance-compact"
            label="Compact mode"
            description="Tighter spacing for dense dashboards."
            checked={a.compactMode}
            onCheckedChange={(checked) => update("appearance.compactMode", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("appearance.glassEffect", "appearance") ? (
          <SettingsSwitch
            id="appearance-glass"
            label="Glass effect"
            description="Translucent surfaces with backdrop blur."
            checked={a.glassEffect}
            onCheckedChange={(checked) => update("appearance.glassEffect", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}

"use client";

import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsRadio } from "@/features/settings/components/settings-radio";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSlider } from "@/features/settings/components/settings-slider";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { SettingsTextField } from "@/features/settings/components/settings-text-field";
import { useSettings } from "@/features/settings/hooks/use-settings";
import type { SimulatorMarket } from "@/features/settings/types/settings";

interface SectionProps {
  hidden?: boolean;
}

export function SimulatorSettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const s = settings.simulator;

  return (
    <SettingsSection
      id="simulator"
      title="Simulator"
      description="Practice session behavior for process-scored scenarios."
      hidden={hidden}
    >
      <SettingsCard title="Session defaults" description="Market, speed, and reproducibility.">
        {isFieldVisible("simulator.defaultMarket", "simulator") ? (
          <SettingsRadio
            id="simulator-market"
            label="Default market"
            description="Starting symbol for practice sessions."
            value={s.defaultMarket}
            onChange={(value) => update("simulator.defaultMarket", value as SimulatorMarket)}
            options={[
              { value: "BTC", label: "BTC" },
              { value: "ETH", label: "ETH" },
              { value: "SOL", label: "SOL" },
            ]}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("simulator.simulationSpeed", "simulator") ? (
          <SettingsSlider
            id="simulator-speed"
            label="Simulation speed"
            description="Candle playback rate in the simulator."
            value={s.simulationSpeed}
            min={0.25}
            max={4}
            step={0.25}
            formatValue={(value) => `${value.toFixed(2)}×`}
            onChange={(value) => update("simulator.simulationSpeed", value)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("simulator.randomSeed", "simulator") ? (
          <SettingsTextField
            id="simulator-seed"
            label="Random seed"
            description="Optional seed for reproducible scenarios."
            value={s.randomSeed}
            onChange={(value) => update("simulator.randomSeed", value)}
            placeholder="Leave empty for random"
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Controls" description="Replay, grading, and coaching helpers.">
        {isFieldVisible("simulator.showTradeHistory", "simulator") ? (
          <SettingsSwitch
            id="simulator-history"
            label="Show trade history"
            description="Keep a visible list of simulated fills."
            checked={s.showTradeHistory}
            onCheckedChange={(checked) => update("simulator.showTradeHistory", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("simulator.enableReplayControls", "simulator") ? (
          <SettingsSwitch
            id="simulator-replay"
            label="Enable replay controls"
            description="Scrub, pause, and step through candles."
            checked={s.enableReplayControls}
            onCheckedChange={(checked) => update("simulator.enableReplayControls", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("simulator.pauseAfterSetup", "simulator") ? (
          <SettingsSwitch
            id="simulator-pause"
            label="Pause after setup"
            description="Freeze playback once a setup forms."
            checked={s.pauseAfterSetup}
            onCheckedChange={(checked) => update("simulator.pauseAfterSetup", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("simulator.autoGrade", "simulator") ? (
          <SettingsSwitch
            id="simulator-grade"
            label="Auto grade"
            description="Score process automatically after each run."
            checked={s.autoGrade}
            onCheckedChange={(checked) => update("simulator.autoGrade", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("simulator.enableHints", "simulator") ? (
          <SettingsSwitch
            id="simulator-hints"
            label="Enable hints"
            description="Show coaching hints during practice."
            checked={s.enableHints}
            onCheckedChange={(checked) => update("simulator.enableHints", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("simulator.autoResetAfterCompletion", "simulator") ? (
          <SettingsSwitch
            id="simulator-reset"
            label="Auto reset after completion"
            description="Reload the scenario when grading finishes."
            checked={s.autoResetAfterCompletion}
            onCheckedChange={(checked) => update("simulator.autoResetAfterCompletion", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}

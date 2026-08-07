"use client";

import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { SettingsSelect } from "@/features/settings/components/settings-select";
import { SettingsSlider } from "@/features/settings/components/settings-slider";
import { SettingsSwitch } from "@/features/settings/components/settings-switch";
import { useSettings } from "@/features/settings/hooks/use-settings";
import type {
  ChartTimeframe,
  PreferredCurrency,
} from "@/features/settings/types/settings";

interface SectionProps {
  hidden?: boolean;
}

export function TradingSettingsSection({ hidden }: SectionProps) {
  const { settings, update, searchQuery, isFieldVisible } = useSettings();
  const q = searchQuery;
  const t = settings.trading;

  return (
    <SettingsSection
      id="trading"
      title="Trading"
      description="Educational chart defaults and simulated risk parameters — not live trading."
      hidden={hidden}
    >
      <SettingsCard title="Defaults" description="Currency, leverage, and risk targets for practice.">
        {isFieldVisible("trading.preferredCurrency", "trading") ? (
          <SettingsSelect
            id="trading-currency"
            label="Preferred currency"
            description="Display currency for educational PnL examples."
            value={t.preferredCurrency}
            onChange={(value) => update("trading.preferredCurrency", value as PreferredCurrency)}
            options={[
              { value: "USD", label: "USD" },
              { value: "EUR", label: "EUR" },
              { value: "PHP", label: "PHP" },
            ]}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.defaultLeverage", "trading") ? (
          <SettingsSlider
            id="trading-leverage"
            label="Default leverage"
            description="Starting leverage for simulator scenarios."
            value={t.defaultLeverage}
            min={1}
            max={25}
            step={1}
            formatValue={(value) => `${value}×`}
            onChange={(value) => update("trading.defaultLeverage", value)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.defaultRiskPerTrade", "trading") ? (
          <SettingsSlider
            id="trading-risk"
            label="Default risk per trade"
            description="Percent of account risked per simulated trade."
            value={t.defaultRiskPerTrade}
            min={0.25}
            max={5}
            step={0.25}
            formatValue={(value) => `${value.toFixed(2)}%`}
            onChange={(value) => update("trading.defaultRiskPerTrade", value)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.defaultRrTarget", "trading") ? (
          <SettingsSlider
            id="trading-rr"
            label="Default RR target"
            description="Risk-to-reward target used in planning tools."
            value={t.defaultRrTarget}
            min={0.5}
            max={5}
            step={0.1}
            formatValue={(value) => `${value.toFixed(1)}R`}
            onChange={(value) => update("trading.defaultRrTarget", value)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.preferredTimeframe", "trading") ? (
          <SettingsSelect
            id="trading-timeframe"
            label="Preferred chart timeframe"
            description="Default interval for educational charts."
            value={t.preferredTimeframe}
            onChange={(value) => update("trading.preferredTimeframe", value as ChartTimeframe)}
            options={[
              { value: "1m", label: "1m" },
              { value: "5m", label: "5m" },
              { value: "15m", label: "15m" },
              { value: "1h", label: "1h" },
              { value: "4h", label: "4h" },
              { value: "1d", label: "1d" },
            ]}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>

      <SettingsCard title="Overlays" description="Educational indicators and Smart Money concepts.">
        {isFieldVisible("trading.showEma20", "trading") ? (
          <SettingsSwitch
            id="trading-ema20"
            label="Show EMA 20"
            description="Toggle the 20-period EMA overlay."
            checked={t.showEma20}
            onCheckedChange={(checked) => update("trading.showEma20", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.showEma50", "trading") ? (
          <SettingsSwitch
            id="trading-ema50"
            label="Show EMA 50"
            description="Toggle the 50-period EMA overlay."
            checked={t.showEma50}
            onCheckedChange={(checked) => update("trading.showEma50", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.showEma200", "trading") ? (
          <SettingsSwitch
            id="trading-ema200"
            label="Show EMA 200"
            description="Toggle the 200-period EMA overlay."
            checked={t.showEma200}
            onCheckedChange={(checked) => update("trading.showEma200", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.showVwap", "trading") ? (
          <SettingsSwitch
            id="trading-vwap"
            label="Show VWAP"
            description="Volume-weighted average price overlay."
            checked={t.showVwap}
            onCheckedChange={(checked) => update("trading.showVwap", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.showVolume", "trading") ? (
          <SettingsSwitch
            id="trading-volume"
            label="Show volume"
            description="Display volume histogram under the chart."
            checked={t.showVolume}
            onCheckedChange={(checked) => update("trading.showVolume", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.showLiquidityZones", "trading") ? (
          <SettingsSwitch
            id="trading-liquidity"
            label="Show liquidity zones"
            description="Highlight equal highs/lows and pools."
            checked={t.showLiquidityZones}
            onCheckedChange={(checked) => update("trading.showLiquidityZones", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.showFairValueGaps", "trading") ? (
          <SettingsSwitch
            id="trading-fvg"
            label="Show fair value gaps"
            description="Mark FVG imbalances on the chart."
            checked={t.showFairValueGaps}
            onCheckedChange={(checked) => update("trading.showFairValueGaps", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.showOrderBlocks", "trading") ? (
          <SettingsSwitch
            id="trading-ob"
            label="Show order blocks"
            description="Highlight institutional order block zones."
            checked={t.showOrderBlocks}
            onCheckedChange={(checked) => update("trading.showOrderBlocks", checked)}
            highlightQuery={q}
          />
        ) : null}
        {isFieldVisible("trading.enableSmartMoneyOverlays", "trading") ? (
          <SettingsSwitch
            id="trading-smc"
            label="Enable Smart Money overlays"
            description="Master toggle for SMC educational overlays."
            checked={t.enableSmartMoneyOverlays}
            onCheckedChange={(checked) => update("trading.enableSmartMoneyOverlays", checked)}
            highlightQuery={q}
          />
        ) : null}
      </SettingsCard>
    </SettingsSection>
  );
}

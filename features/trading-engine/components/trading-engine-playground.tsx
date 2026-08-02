"use client";

import { TradingEngineProvider } from "../hooks/trading-engine-provider";
import { getDemoScenarios } from "../scenarios";
import { AnnotationOverlay } from "./annotation-overlay";
import { ChartTooltip } from "./chart-tooltip";
import { Crosshair } from "./crosshair";
import { EmaOverlayControls } from "./ema-overlay-controls";
import { LessonOverlay } from "./lesson-overlay";
import { MarketStructurePanel } from "./market-structure-panel";
import { PlaybackToolbar } from "./playback-toolbar";
import { PriceScale } from "./price-scale";
import { ScenarioPicker } from "./scenario-picker";
import { ScenarioProgress } from "./scenario-progress";
import { TimeScale } from "./time-scale";
import { TradingCanvas } from "./trading-canvas";
import { VolumeChart } from "./volume-chart";

const DEMO_SCENARIOS = getDemoScenarios();

/**
 * Developer playground — exercise the full trading engine without lesson chrome.
 */
export function TradingEnginePlayground() {
  return (
    <TradingEngineProvider scenarios={DEMO_SCENARIOS} initialScenarioId="trend-continuation">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 md:p-6">
        <header className="space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            System · Trading Engine
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Educational simulation playground
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Scripted market replay for lessons — not live data, not paper trading. Shortcuts: Space,
            ← →, R, 1–5 for speed.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
          <div className="space-y-3">
            <ScenarioProgress />
            <div className="relative">
              <TradingCanvas height={520} />
              <ChartTooltip />
              <LessonOverlay />
            </div>
            <PlaybackToolbar />
            <div className="flex flex-wrap items-center gap-2">
              <EmaOverlayControls />
              <PriceScale />
              <TimeScale />
              <Crosshair />
            </div>
          </div>

          <aside className="space-y-4 rounded-xl border border-border/50 bg-[var(--glass-bg)] p-3 shadow-[var(--elevation-glass)] backdrop-blur-[var(--glass-blur)]">
            <ScenarioPicker />
            <MarketStructurePanel />
            <VolumeChart />
            <AnnotationOverlay />
          </aside>
        </div>
      </div>
    </TradingEngineProvider>
  );
}

/**
 * Convert GeneratedMarket → TradingEngine Scenario with structure annotations.
 */

import type { Annotation, Scenario, ScenarioArchetype } from "@/features/trading-engine";

import type { GeneratedMarket, StructureLabel } from "../types/market";
import { toEngineCandles } from "./market-generator";

const LABEL_COLOR: Record<StructureLabel, string> = {
  HH: "#4ADE80",
  HL: "#4ADE80",
  LH: "#F87171",
  LL: "#F87171",
  BOS: "#60A5FA",
  CHOCH: "#A78BFA",
};

function archetypeForBias(bias: GeneratedMarket["bias"]): ScenarioArchetype {
  if (bias === "bullish") return "trend-continuation";
  if (bias === "bearish") return "reversal";
  return "consolidation";
}

export interface ScenarioBuildOptions {
  id: string;
  title: string;
  description: string;
  difficulty?: Scenario["meta"]["difficulty"];
  hideLabels?: boolean;
  extraAnnotations?: Annotation[];
}

export function marketToScenario(
  market: GeneratedMarket,
  options: ScenarioBuildOptions,
): Scenario {
  const candles = toEngineCandles(market.candles);
  const annotations: Annotation[] = [];

  if (!options.hideLabels) {
    for (const marker of market.markers) {
      const color = LABEL_COLOR[marker.label];
      const isHigh = marker.label === "HH" || marker.label === "LH" || marker.label === "BOS";
      annotations.push({
        id: `label-${marker.id}`,
        kind: "callout",
        appearAt: marker.index,
        from: { index: marker.index, price: marker.price },
        label: marker.label,
        offset: { x: 0, y: isHigh ? -22 : 22 },
        animation: marker.label === "BOS" || marker.label === "CHOCH" ? "glow" : "fade",
        style: { stroke: color, fill: color, fontSize: 13 },
      });

      if (marker.level !== undefined && (marker.label === "BOS" || marker.label === "CHOCH")) {
        annotations.push({
          id: `level-${marker.id}`,
          kind: "horizontal-line",
          appearAt: Math.max(marker.index - 8, 0),
          from: { index: Math.max(marker.index - 12, 0), price: marker.level },
          to: { index: marker.index + 2, price: marker.level },
          label: marker.label === "BOS" ? "Break level" : "Broken HL",
          animation: "draw",
          style: { stroke: color, strokeWidth: 1.5, dash: [6, 4], opacity: 0.85 },
        });
        annotations.push({
          id: `glow-${marker.id}`,
          kind: "glow",
          appearAt: marker.index,
          from: { index: marker.index, price: marker.price },
          to: { index: marker.index, price: marker.level },
          animation: "glow",
          style: { stroke: color, fill: color, opacity: 0.35 },
        });
        annotations.push({
          id: `arrow-${marker.id}`,
          kind: "arrow",
          appearAt: marker.index,
          from: {
            index: marker.index - 1,
            price: marker.level,
          },
          to: { index: marker.index, price: marker.price },
          label: marker.label,
          animation: "fade",
          style: { stroke: color, strokeWidth: 2 },
        });
      }
    }

    for (const zone of market.zones) {
      const color =
        zone.kind === "support" || zone.kind === "equal-lows" ? "#4ADE80" : "#FACC15";
      annotations.push({
        id: `zone-${zone.id}`,
        kind: "rectangle",
        appearAt: zone.startIndex,
        from: { index: zone.startIndex, price: zone.high },
        to: { index: zone.endIndex, price: zone.low },
        label:
          zone.kind === "equal-highs"
            ? "Equal highs"
            : zone.kind === "equal-lows"
              ? "Equal lows"
              : zone.kind === "support"
                ? "Support"
                : "Resistance",
        animation: "pulse",
        style: { fill: color, stroke: color, opacity: 0.18 },
      });
    }

    // Rising / falling trend line for HL / LH lessons
    const hlMarkers = market.markers.filter((m) => m.label === "HL");
    if (hlMarkers.length >= 1) {
      const first = market.markers.find((m) => m.label === "HL");
      if (first) {
        const endIdx = Math.min(candles.length - 1, first.index + 10);
        annotations.push({
          id: "trend-support",
          kind: "trend-line",
          appearAt: first.index,
          from: { index: Math.max(first.index - 8, 0), price: first.price * 0.998 },
          to: { index: endIdx, price: (candles[endIdx]?.low ?? first.price) * 0.999 },
          label: "Trend line",
          animation: "draw",
          style: { stroke: "#4ADE80", strokeWidth: 1.5, opacity: 0.7 },
        });
      }
    }
  }

  if (options.extraAnnotations) {
    annotations.push(...options.extraAnnotations);
  }

  return {
    meta: {
      id: options.id,
      title: options.title,
      description: options.description,
      archetype: archetypeForBias(market.bias),
      symbol: market.symbol,
      timeframe: market.timeframe,
      difficulty: options.difficulty ?? "intro",
      tags: ["market-structure", market.bias],
      seed: market.seed,
    },
    candles,
    annotations,
    events: market.markers.map((m) => ({
      id: `evt-${m.id}`,
      index: m.index,
      type: "highlight" as const,
      payload: m.label,
    })),
    checkpoints: market.markers
      .filter((m) => m.label === "BOS" || m.label === "CHOCH" || m.label === "HH")
      .map((m) => ({
        id: `cp-${m.id}`,
        index: m.index,
        title: m.label,
        description: `Observe ${m.label}`,
        expectedAction: "identify-structure" as const,
      })),
  };
}

import type { Scenario } from "../types/scenario";
import { createBreakoutScenario } from "./breakout";
import { createConsolidationScenario } from "./consolidation";
import { createFalseBreakoutScenario } from "./false-breakout";
import { createLiquidityGrabScenario } from "./liquidity-grab";
import { createReversalScenario } from "./reversal";
import { createStopHuntScenario } from "./stop-hunt";
import { createTrendContinuationScenario } from "./trend-continuation";

/** All built-in educational demo scenarios. */
export function getDemoScenarios(): Scenario[] {
  return [
    createTrendContinuationScenario(),
    createBreakoutScenario(),
    createLiquidityGrabScenario(),
    createStopHuntScenario(),
    createReversalScenario(),
    createConsolidationScenario(),
    createFalseBreakoutScenario(),
  ];
}

export {
  createTrendContinuationScenario,
  createBreakoutScenario,
  createLiquidityGrabScenario,
  createStopHuntScenario,
  createReversalScenario,
  createConsolidationScenario,
  createFalseBreakoutScenario,
};

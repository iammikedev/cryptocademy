import type { Metadata } from "next";

import { LiquidityPageClient } from "@/features/liquidity/components/liquidity-page-client";

export const metadata: Metadata = {
  title: "Liquidity · Academy",
  description:
    "Visually learn buy-side and sell-side liquidity, equal highs/lows, stop hunts, and sweeps.",
};

export default function LiquidityAcademyPage() {
  return <LiquidityPageClient />;
}

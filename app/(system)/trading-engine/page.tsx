import type { Metadata } from "next";

import { TradingEnginePlayground } from "@/features/trading-engine/components/trading-engine-playground";

export const metadata: Metadata = {
  title: "Trading Engine",
  description: "Educational market simulation engine playground for Crypto Futures Academy.",
  robots: { index: false, follow: false },
};

export default function TradingEnginePage() {
  return <TradingEnginePlayground />;
}

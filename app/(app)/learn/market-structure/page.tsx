import type { Metadata } from "next";

import { MarketStructurePageClient } from "@/features/market-structure/components/market-structure-page-client";

export const metadata: Metadata = {
  title: "Market Structure · Module 01",
  description:
    "Visually learn higher highs, higher lows, BOS, and CHOCH with interactive chart lessons.",
};

export default function MarketStructurePage() {
  return <MarketStructurePageClient />;
}

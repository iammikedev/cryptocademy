import type { Metadata } from "next";

import { TrendPageClient } from "@/features/trend/components/trend-page-client";

export const metadata: Metadata = {
  title: "Trend · Interactive Module",
  description:
    "Visually learn bullish and bearish trends, ranges, EMA filters, multi-timeframe alignment, reversals, and practice drills.",
};

export default function TrendPage() {
  return <TrendPageClient />;
}

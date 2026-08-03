import type { Metadata } from "next";

import { CandlestickPlayground } from "@/features/candlestick-engine/components/candlestick-playground";

export const metadata: Metadata = {
  title: "Candlestick Engine",
  description: "Educational candlestick chart engine playground for Crypto Futures Academy.",
  robots: { index: false, follow: false },
};

export default function CandlestickEnginePage() {
  return <CandlestickPlayground />;
}

import type { Metadata } from "next";

import { MotionShowcase } from "@/shared/components/motion-showcase";

export const metadata: Metadata = {
  title: "Motion Engine",
  description: "Reusable animation primitives showcase for Crypto Futures Academy.",
  robots: { index: false, follow: false },
};

export default function MotionPage() {
  return <MotionShowcase />;
}

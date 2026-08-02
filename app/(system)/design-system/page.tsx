import type { Metadata } from "next";

import { DesignSystemGallery } from "@/shared/components/design-system-gallery";

export const metadata: Metadata = {
  title: "Design System",
  description: "Crypto Futures Academy design token and component gallery.",
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return <DesignSystemGallery />;
}

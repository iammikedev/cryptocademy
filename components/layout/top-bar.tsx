import { TrendingUp } from "lucide-react";
import Link from "next/link";

import { CommandPaletteTrigger } from "@/features/command-palette";
import { PlanBadge } from "@/features/saas";
import { DisclaimerBanner } from "@/shared/components/disclaimer-banner";

export function TopBar() {
  return (
    <header className="glass sticky top-0 z-40 flex flex-col gap-2 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <Link href="/" className="flex items-center gap-2">
        <TrendingUp className="size-5 text-primary" aria-hidden="true" />
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold tracking-tight">Crypto Futures Academy</span>
          <span className="text-xs text-muted-foreground">
            Learn market structure through simulation
          </span>
        </div>
      </Link>
      <div className="flex items-center gap-3 sm:justify-end">
        <PlanBadge />
        <CommandPaletteTrigger />
        <DisclaimerBanner compact className="sm:max-w-md" />
      </div>
    </header>
  );
}

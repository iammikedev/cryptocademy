import { ShieldAlert } from "lucide-react";

import { cn } from "@/lib/utils";

interface DisclaimerBannerProps {
  className?: string;
  compact?: boolean;
}

/**
 * Educational-only disclaimer. This platform never executes live trades or handles real funds —
 * every chart, fill, and P&L figure is simulated for learning purposes.
 */
export function DisclaimerBanner({ className, compact = false }: DisclaimerBannerProps) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-2 rounded-md border border-border bg-muted/60 text-muted-foreground",
        compact ? "px-3 py-1.5 text-xs" : "px-4 py-3 text-sm",
        className,
      )}
    >
      <ShieldAlert className={cn("mt-0.5 shrink-0", compact ? "size-3.5" : "size-4")} aria-hidden="true" />
      <p>
        Educational content only — not financial advice. All charts, trades, and results are{" "}
        <span className="font-medium text-foreground">simulated</span>; no real funds or live
        execution are involved.
      </p>
    </div>
  );
}

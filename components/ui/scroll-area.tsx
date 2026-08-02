import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Simple overflow-based scroll wrapper.
 * Swap for @radix-ui/react-scroll-area (not yet installed) if custom scrollbar styling is needed.
 */
function ScrollArea({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="scroll-area" className={cn("relative overflow-auto", className)} {...props}>
      {children}
    </div>
  );
}

export { ScrollArea };

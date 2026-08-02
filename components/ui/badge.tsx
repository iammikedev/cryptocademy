import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium transition-colors [&_svg]:pointer-events-none [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        outline: "border-border text-foreground",
        success: "border-transparent bg-success text-success-foreground",
        warning: "border-transparent bg-warning text-warning-foreground",
        info: "border-transparent bg-info text-info-foreground",
        beginner: "border-transparent bg-[var(--badge-beginner)] text-primary-foreground",
        intermediate: "border-transparent bg-[var(--badge-intermediate)] text-[var(--warning-foreground)]",
        advanced: "border-transparent bg-[var(--badge-advanced)] text-destructive-foreground",
        completed: "border-transparent bg-[var(--badge-completed)] text-success-foreground",
        locked: "border-transparent bg-[var(--badge-locked)] text-background",
        progress: "border-transparent bg-[var(--badge-progress)] text-primary-foreground",
        bullish: "border-transparent bg-[var(--badge-bullish)]/15 text-[var(--badge-bullish)] border-[var(--badge-bullish)]/30",
        bearish: "border-transparent bg-[var(--badge-bearish)]/15 text-[var(--badge-bearish)] border-[var(--badge-bearish)]/30",
        long: "border-transparent bg-[var(--badge-long)]/15 text-[var(--badge-long)] border-[var(--badge-long)]/30",
        short: "border-transparent bg-[var(--badge-short)]/15 text-[var(--badge-short)] border-[var(--badge-short)]/30",
        profit: "border-transparent bg-[var(--badge-profit)]/15 text-[var(--badge-profit)] border-[var(--badge-profit)]/30",
        loss: "border-transparent bg-[var(--badge-loss)]/15 text-[var(--badge-loss)] border-[var(--badge-loss)]/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return <Comp data-slot="badge" className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { Badge, badgeVariants };

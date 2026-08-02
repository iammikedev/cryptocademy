"use client";

import { Building2 } from "lucide-react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface InstitutionTraderProps {
  label?: string;
  action?: "collecting" | "entering" | "distributing";
  className?: string;
}

const COPY: Record<NonNullable<InstitutionTraderProps["action"]>, string> = {
  collecting: "Collecting liquidity",
  entering: "Entering against the crowd",
  distributing: "Distributing into demand",
};

export function InstitutionTrader({
  label = "Institutions",
  action = "collecting",
  className,
}: InstitutionTraderProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-[#FACC15]/25 bg-[#FACC15]/08 px-3 py-2 text-xs text-white/75",
        className,
      )}
    >
      <Building2 className="size-3.5 text-[#FACC15]" aria-hidden />
      <div>
        <p className="font-semibold text-[#FACC15]">{label}</p>
        <p className="text-white/45">{COPY[action]}</p>
      </div>
    </motion.div>
  );
}

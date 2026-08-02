"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { MINDSET_PAIRS } from "@/lib/academy/psychology/constants";

import { staggerChild, staggerParent } from "../animations/variants";

export function MindsetComparison() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      variants={staggerParent}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="space-y-3"
    >
      <div className="grid grid-cols-2 gap-3 px-1 text-[11px] tracking-[0.14em] text-white/40 uppercase">
        <p>Amateur</p>
        <p className="text-right sm:text-left">Professional</p>
      </div>

      {MINDSET_PAIRS.map((pair) => (
        <motion.div
          key={pair.id}
          variants={staggerChild}
          className="grid gap-2 rounded-2xl border border-white/8 bg-[#10151C]/80 p-3 sm:grid-cols-2 sm:gap-4 sm:p-4"
        >
          <div className="rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/8 px-3 py-3">
            <p className="text-[10px] tracking-wide text-[#EF4444]/70 uppercase sm:hidden">
              Amateur
            </p>
            <p className="text-sm text-white/80">&ldquo;{pair.amateur}&rdquo;</p>
          </div>
          <div className="rounded-xl border border-[#4ADE80]/20 bg-[#4ADE80]/8 px-3 py-3">
            <p className="text-[10px] tracking-wide text-[#4ADE80]/70 uppercase sm:hidden">
              Professional
            </p>
            <p className="text-sm text-white/90">&ldquo;{pair.professional}&rdquo;</p>
          </div>
          <p className="col-span-full text-[11px] text-white/35">{pair.theme}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}

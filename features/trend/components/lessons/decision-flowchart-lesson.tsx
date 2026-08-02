"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { ContinueButton } from "../ui/continue-button";
import { GlowCard } from "../ui/glow-card";
import { TrendCard } from "../ui/trend-card";

interface DecisionFlowchartLessonProps {
  onContinue: () => void;
}

type NodeId = "daily" | "4h" | "1h" | "15m" | "enter" | "wait";

interface FlowNode {
  id: NodeId;
  question: string;
  yes?: NodeId;
  no: NodeId;
}

const NODES: Record<Exclude<NodeId, "enter" | "wait">, FlowNode> = {
  daily: { id: "daily", question: "Daily trend clear?", yes: "4h", no: "wait" },
  "4h": { id: "4h", question: "4H agrees?", yes: "1h", no: "wait" },
  "1h": { id: "1h", question: "1H pullback?", yes: "15m", no: "wait" },
  "15m": { id: "15m", question: "15M confirmation?", yes: "enter", no: "wait" },
};

const ORDER: Array<Exclude<NodeId, "enter" | "wait">> = ["daily", "4h", "1h", "15m"];

export function DecisionFlowchartLesson({ onContinue }: DecisionFlowchartLessonProps) {
  const reduced = useReducedMotion();
  const [path, setPath] = useState<NodeId[]>(["daily"]);
  const current = path[path.length - 1]!;
  const terminal = current === "enter" || current === "wait";

  function answer(yes: boolean) {
    if (current === "enter" || current === "wait") return;
    const node = NODES[current];
    const next = yes ? (node.yes ?? "wait") : node.no;
    setPath((p) => [...p, next]);
  }

  function reset() {
    setPath(["daily"]);
  }

  return (
    <TrendCard
      eyebrow="Lesson 14"
      title="Trend Decision Flowchart"
      subtitle="Walk every branch. Enter only when the stack says yes."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <ol className="space-y-2" aria-label="Decision flowchart">
        {ORDER.map((id, index) => {
          const reached = path.includes(id);
          const isCurrent = current === id;
          const passed = path.indexOf(id) > -1 && path.indexOf(id) < path.length - 1;
          return (
            <li key={id} className="flex flex-col items-center">
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{
                  opacity: reached ? 1 : 0.35,
                  scale: isCurrent ? 1.02 : 1,
                }}
                className={cn(
                  "w-full max-w-md rounded-2xl border px-4 py-3 text-center",
                  isCurrent && "border-[var(--tr-accent)]/45 bg-[var(--tr-accent)]/12",
                  passed && "border-[#4ADE80]/30 bg-[#4ADE80]/08",
                  !reached && "border-white/5 bg-white/[0.02]",
                )}
              >
                <p className="text-sm font-semibold text-white">{NODES[id].question}</p>
              </motion.div>
              {index < ORDER.length - 1 ? (
                <div className="my-1 h-4 w-px bg-white/15" aria-hidden />
              ) : null}
            </li>
          );
        })}
      </ol>

      <AnimatePresence mode="wait">
        {terminal ? (
          <motion.div
            key={current}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <GlowCard glow={current === "enter" ? "bullish" : "bearish"} className="text-center">
              <p className="text-lg font-semibold text-white">
                {current === "enter" ? "Enter" : "Wait"}
              </p>
              <p className="mt-1 text-sm text-white/60">
                {current === "enter"
                  ? "Stack aligned. Manage risk — education first."
                  : "A no anywhere in the chain means stand aside."}
              </p>
            </GlowCard>
          </motion.div>
        ) : (
          <motion.div
            key="controls"
            className="mt-4 flex flex-wrap items-center justify-center gap-2"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <button
              type="button"
              onClick={() => answer(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#4ADE80]/30 bg-[#4ADE80]/15 px-5 py-2.5 text-sm font-medium text-[#4ADE80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
            >
              <Check className="size-4" aria-hidden />
              Yes
            </button>
            <button
              type="button"
              onClick={() => answer(false)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#F87171]/30 bg-[#F87171]/15 px-5 py-2.5 text-sm font-medium text-[#F87171] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F87171]/40"
            >
              <X className="size-4" aria-hidden />
              No
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={reset}
        className="mt-3 block w-full text-center text-xs text-white/40 underline-offset-2 hover:underline"
      >
        Replay flowchart
      </button>
    </TrendCard>
  );
}

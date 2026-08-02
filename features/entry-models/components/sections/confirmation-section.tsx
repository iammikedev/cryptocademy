"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { SuccessCard, WarningCard } from "../academy/lesson-cards";
import { SectionShell } from "../academy/section-shell";

type NodeId =
  | "htf"
  | "location"
  | "confirm"
  | "trigger"
  | "rr"
  | "enter"
  | "wait";

interface TreeNode {
  id: NodeId;
  question: string;
  yesLabel?: string;
  noLabel?: string;
  yes?: NodeId;
  no?: NodeId;
  terminal?: "enter" | "wait";
  explain: string;
}

const NODES: Record<NodeId, TreeNode> = {
  htf: {
    id: "htf",
    question: "Has higher timeframe confirmed the bias?",
    yesLabel: "Yes",
    noLabel: "No",
    yes: "location",
    no: "wait",
    explain: "HTF is the first filter. Fighting it is optional pain.",
  },
  location: {
    id: "location",
    question: "Are you at a valid location (EMA / structure / level)?",
    yesLabel: "Yes",
    noLabel: "No",
    yes: "confirm",
    no: "wait",
    explain: "Good ideas in bad locations still lose.",
  },
  confirm: {
    id: "confirm",
    question: "Do you have candle confirmation (rejection / engulfing / reclaim)?",
    yesLabel: "Yes",
    noLabel: "No",
    yes: "trigger",
    no: "wait",
    explain: "Confirmation is evidence — not decoration.",
  },
  trigger: {
    id: "trigger",
    question: "Has the entry trigger printed (e.g. break of confirmation high)?",
    yesLabel: "Yes",
    noLabel: "No",
    yes: "rr",
    no: "wait",
    explain: "The trigger times the risk. Without it, you are guessing.",
  },
  rr: {
    id: "rr",
    question: "Is risk/reward greater than 2 with a logical target?",
    yesLabel: "Yes — Enter",
    noLabel: "No — Wait",
    yes: "enter",
    no: "wait",
    explain: "Even A+ setups are skipped if math does not pay.",
  },
  enter: {
    id: "enter",
    question: "Enter the trade.",
    terminal: "enter",
    explain: "Stop and target were defined before the click.",
  },
  wait: {
    id: "wait",
    question: "WAIT",
    terminal: "wait",
    explain: "Passing is a professional action. Capital is finite; setups are not.",
  },
};

export function ConfirmationSection() {
  const reduced = useReducedMotion();
  const [nodeId, setNodeId] = useState<NodeId>("htf");
  const [path, setPath] = useState<NodeId[]>(["htf"]);
  const node = NODES[nodeId];

  function choose(next: NodeId) {
    setNodeId(next);
    setPath((p) => [...p, next]);
  }

  function reset() {
    setNodeId("htf");
    setPath(["htf"]);
  }

  return (
    <SectionShell
      id="confirmation"
      eyebrow="Interactive"
      title="Entry Confirmation"
      subtitle="Walk the decision tree. Every No routes to WAIT — that is a feature, not a failure."
    >
      <div className="rounded-2xl border border-white/8 bg-[#0E141C] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap gap-2" aria-label="Decision path">
          {path.map((id, i) => (
            <span
              key={`${id}-${i}`}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium",
                id === "wait"
                  ? "bg-amber-400/15 text-amber-200"
                  : id === "enter"
                    ? "bg-emerald-400/15 text-emerald-200"
                    : "bg-white/5 text-white/60",
              )}
            >
              {NODES[id].question.length > 28 ? NODES[id].id : NODES[id].question}
            </span>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={nodeId}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-white sm:text-2xl">{node.question}</h3>
            <p className="text-sm text-white/55">{node.explain}</p>

            {node.terminal ? (
              <div className="space-y-3">
                {node.terminal === "enter" ? (
                  <SuccessCard title="Green light">
                    Checklist complete. Execute mechanically — no improvisation mid-click.
                  </SuccessCard>
                ) : (
                  <WarningCard title="Stand down">
                    Conditions are incomplete. Protect attention and capital until the tree lights up.
                  </WarningCard>
                )}
                <Button type="button" variant="secondary" onClick={reset}>
                  Restart tree
                </Button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  className="bg-emerald-500 text-white hover:bg-emerald-400"
                  onClick={() => node.yes && choose(node.yes)}
                >
                  {node.yesLabel ?? "Yes"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="border-white/15 bg-transparent text-white hover:bg-white/10"
                  onClick={() => node.no && choose(node.no)}
                >
                  {node.noLabel ?? "No"}
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionShell>
  );
}

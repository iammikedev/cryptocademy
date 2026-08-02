"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { usePsychologyStore } from "../stores/psychology-store";
import { GlassCard } from "./glass-card";

export function RuleBuilder() {
  const rules = usePsychologyStore((s) => s.rules);
  const toggleRule = usePsychologyStore((s) => s.toggleRule);
  const updateRuleValue = usePsychologyStore((s) => s.updateRuleValue);
  const addCustomRule = usePsychologyStore((s) => s.addCustomRule);
  const [label, setLabel] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {rules.map((rule) => (
          <GlassCard
            key={rule.id}
            glow={rule.enabled ? "green" : "none"}
            className={cn(!rule.enabled && "opacity-60")}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="font-medium text-white">{rule.label}</p>
                <p className="text-xs leading-relaxed text-white/50">{rule.description}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={rule.enabled}
                aria-label={`Toggle ${rule.label}`}
                onClick={() => toggleRule(rule.id)}
                className={cn(
                  "relative h-6 w-11 shrink-0 rounded-full transition focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none",
                  rule.enabled ? "bg-[#4ADE80]" : "bg-white/15",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition",
                    rule.enabled && "translate-x-5",
                  )}
                />
              </button>
            </div>
            {rule.enabled ? (
              <label className="mt-3 block space-y-1">
                <span className="text-[11px] text-white/40">Value</span>
                <input
                  value={rule.value ?? ""}
                  onChange={(e) => updateRuleValue(rule.id, e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                  placeholder="Customize…"
                />
              </label>
            ) : null}
          </GlassCard>
        ))}
      </div>

      <GlassCard glow="violet" className="space-y-3">
        <p className="text-sm font-medium text-white">Add a custom rule</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Rule name"
            aria-label="Custom rule name"
            className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description"
            aria-label="Custom rule description"
            className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          />
        </div>
        <button
          type="button"
          disabled={!label.trim()}
          onClick={() => {
            addCustomRule(label.trim(), description.trim() || "Personal trading rule");
            setLabel("");
            setDescription("");
          }}
          className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition enabled:hover:bg-white/15 disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
        >
          Save rule
        </button>
        <p className="text-xs text-white/40">Rules persist locally in your browser.</p>
      </GlassCard>
    </div>
  );
}

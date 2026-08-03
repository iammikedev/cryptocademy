"use client";

import { motion, useReducedMotion } from "motion/react";
import { Lock, type LucideIcon } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { AchievementViewModel } from "@/features/progress/types/achievement";
import { resolveAchievementIcon } from "@/features/progress/utils/icon-map";
import { cn } from "@/lib/utils";

interface AchievementCardProps {
  achievement: AchievementViewModel;
}

const DIFFICULTY_LABEL: Record<AchievementViewModel["difficulty"], string> = {
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
  platinum: "Platinum",
  secret: "Secret",
};

export function AchievementCard({ achievement }: AchievementCardProps) {
  const reduce = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const isSecret = achievement.status === "secret";
  const Icon: LucideIcon = isSecret ? Lock : resolveAchievementIcon(achievement.icon);
  const progressPercent = Math.round((achievement.progress / achievement.maxProgress) * 100);

  return (
    <motion.article
      layout
      whileHover={reduce ? undefined : { y: -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "group flex flex-col rounded-xl border border-white/8 bg-card/80 p-4 shadow-[var(--elevation-subtle)] backdrop-blur-sm",
        achievement.completed && "border-[var(--accent)]/30 shadow-[0_0_24px_oklch(0.55_0.12_165_/_0.15)]",
        !achievement.completed && "opacity-90",
      )}
    >
      <button
        type="button"
        className="flex flex-col gap-3 text-left"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        aria-label={`${isSecret ? "Secret achievement" : achievement.title}. ${achievement.completed ? "Unlocked" : "Locked"}`}
      >
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              "flex size-10 items-center justify-center rounded-lg",
              achievement.completed ? "bg-[var(--accent)]/15 text-[var(--accent)]" : "bg-muted text-muted-foreground",
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-wrap justify-end gap-1.5">
            <Badge variant={achievement.completed ? "success" : "outline"}>
              {achievement.completed ? "Unlocked" : isSecret ? "Secret" : achievement.status === "in-progress" ? "In progress" : "Locked"}
            </Badge>
            <Badge variant="outline">{DIFFICULTY_LABEL[achievement.difficulty]}</Badge>
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-foreground">
            {isSecret ? "Hidden achievement" : achievement.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {isSecret ? "Keep exploring to reveal this secret." : achievement.description}
          </p>
        </div>

        {!isSecret && achievement.maxProgress > 1 ? (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>
                {achievement.progress} / {achievement.maxProgress}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <Progress value={progressPercent} />
          </div>
        ) : null}
      </button>

      {expanded && !isSecret ? (
        <motion.div
          initial={reduce ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-3 border-t border-white/8 pt-3 text-sm"
        >
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Requirements</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            {achievement.requirements.map((req) => (
              <li key={req.description}>• {req.description}</li>
            ))}
          </ul>
          <p className="mt-3 text-[var(--accent)]">+{achievement.xpReward} XP</p>
          {achievement.dateUnlocked ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Unlocked {new Date(achievement.dateUnlocked).toLocaleDateString()}
            </p>
          ) : null}
        </motion.div>
      ) : null}
    </motion.article>
  );
}

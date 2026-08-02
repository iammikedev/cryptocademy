"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Lightbulb,
  XCircle,
} from "lucide-react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { fadeUp } from "../../animations/variants";

interface BaseCardProps {
  title: string;
  children: ReactNode;
  className?: string;
  eyebrow?: string;
}

export function LessonCard({ title, children, className, eyebrow }: BaseCardProps) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      variants={fadeUp}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={cn(
        "rounded-2xl border border-white/8 bg-[#121820]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-1 text-[11px] font-medium tracking-[0.12em] text-sky-300/80 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h3 className="text-base font-semibold text-white sm:text-lg">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed text-white/60">{children}</div>
    </motion.article>
  );
}

function ToneCard({
  title,
  children,
  className,
  icon,
  toneClass,
}: BaseCardProps & { icon: ReactNode; toneClass: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.aside
      variants={fadeUp}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={cn("rounded-2xl border px-4 py-3.5", toneClass, className)}
    >
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0" aria-hidden>
          {icon}
        </span>
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <div className="mt-1 text-sm leading-relaxed opacity-90">{children}</div>
        </div>
      </div>
    </motion.aside>
  );
}

export function WarningCard(props: BaseCardProps) {
  return (
    <ToneCard
      {...props}
      icon={<AlertTriangle className="size-4" />}
      toneClass="border-amber-400/25 bg-amber-400/10 text-amber-100"
    />
  );
}

export function TipCard(props: BaseCardProps) {
  return (
    <ToneCard
      {...props}
      icon={<Lightbulb className="size-4" />}
      toneClass="border-sky-400/25 bg-sky-400/10 text-sky-100"
    />
  );
}

export function SuccessCard(props: BaseCardProps) {
  return (
    <ToneCard
      {...props}
      icon={<CheckCircle2 className="size-4" />}
      toneClass="border-emerald-400/25 bg-emerald-400/10 text-emerald-100"
    />
  );
}

export function MistakeCard(props: BaseCardProps) {
  return (
    <ToneCard
      {...props}
      icon={<XCircle className="size-4" />}
      toneClass="border-rose-400/25 bg-rose-400/10 text-rose-100"
    />
  );
}

export function InfoCard(props: BaseCardProps) {
  return (
    <ToneCard
      {...props}
      icon={<Info className="size-4" />}
      toneClass="border-white/10 bg-white/[0.04] text-white/80"
    />
  );
}

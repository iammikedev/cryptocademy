"use client";

import { createContext, useContext, type ReactNode } from "react";
import { motion, type Variants } from "motion/react";

import { useStagger, type UseStaggerOptions } from "@/hooks/motion/use-stagger";
import { cn } from "@/lib/utils";

const StaggerItemContext = createContext<Variants | null>(null);

export type StaggerGroupProps = UseStaggerOptions & {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "section";
};

/** Parent container that staggers children via StaggerItem */
export function StaggerGroup({
  children,
  className,
  as = "div",
  ...options
}: StaggerGroupProps) {
  const { container, item, initial, animate } = useStagger(options);
  const Comp = motion[as];

  return (
    <StaggerItemContext.Provider value={item}>
      <Comp
        className={cn(className)}
        variants={container}
        initial={initial}
        whileInView={animate}
        viewport={{ once: true, amount: 0.2 }}
      >
        {children}
      </Comp>
    </StaggerItemContext.Provider>
  );
}

export type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
};

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const variants = useContext(StaggerItemContext);
  const Comp = motion[as];

  return (
    <Comp className={cn(className)} variants={variants ?? undefined}>
      {children}
    </Comp>
  );
}

/** Explicit bound item when not using StaggerGroup context */
export function StaggerItemBound({
  children,
  className,
  as = "div",
  variants,
}: StaggerItemProps & { variants: Variants }) {
  const Comp = motion[as];
  return (
    <Comp className={cn(className)} variants={variants}>
      {children}
    </Comp>
  );
}

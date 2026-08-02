"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { EMOTIONS } from "@/lib/academy/psychology/constants";

import { staggerChild, staggerParent } from "../animations/variants";
import { usePsychologyStore } from "../stores/psychology-store";
import { EmotionCard } from "./emotion-card";

const SIMULATOR_IDS = ["fear", "greed", "fomo", "revenge", "hope"] as const;

export function EmotionSimulator() {
  const reduced = useReducedMotion();
  const setSelectedEmotion = usePsychologyStore((s) => s.setSelectedEmotion);

  const cards = EMOTIONS.filter((e) =>
    SIMULATOR_IDS.includes(e.id as (typeof SIMULATOR_IDS)[number]),
  );

  return (
    <motion.div
      variants={staggerParent}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="grid gap-4 lg:grid-cols-2"
    >
      {cards.map((emotion) => (
        <motion.div key={emotion.id} variants={staggerChild}>
          <EmotionCard
            emotion={emotion}
            expanded
            onSelect={() => {
              setSelectedEmotion(emotion.id);
              document.getElementById("emotion-wheel")?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

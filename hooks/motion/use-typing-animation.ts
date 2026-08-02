"use client";

import { useEffect, useState } from "react";

import { DURATION_MS } from "@/lib/motion";

import { useReducedMotion } from "./use-reduced-motion";

export type UseTypingAnimationOptions = {
  text: string;
  /** Ms per character */
  speed?: number;
  /** Start delay ms */
  delay?: number;
  enabled?: boolean;
  /** Loop / delete after complete */
  loop?: boolean;
  pauseMs?: number;
};

export type UseTypingAnimationReturn = {
  display: string;
  isComplete: boolean;
  isTyping: boolean;
};

export function useTypingAnimation(
  options: UseTypingAnimationOptions,
): UseTypingAnimationReturn {
  const {
    text,
    speed = 36,
    delay = 0,
    enabled = true,
    loop = false,
    pauseMs = DURATION_MS.slower * 2,
  } = options;

  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? text : "");
  const [isComplete, setIsComplete] = useState(reduce);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    if (reduce) {
      setDisplay(text);
      setIsComplete(true);
      setIsTyping(false);
      return;
    }

    let i = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    setIsComplete(false);
    setDisplay("");

    const tick = () => {
      setIsTyping(true);
      if (!deleting) {
        i += 1;
        setDisplay(text.slice(0, i));
        if (i >= text.length) {
          setIsComplete(true);
          setIsTyping(false);
          if (loop) {
            timer = setTimeout(() => {
              deleting = true;
              setIsComplete(false);
              tick();
            }, pauseMs);
          }
          return;
        }
        timer = setTimeout(tick, speed);
      } else {
        i -= 1;
        setDisplay(text.slice(0, i));
        if (i <= 0) {
          deleting = false;
          timer = setTimeout(tick, speed * 4);
          return;
        }
        timer = setTimeout(tick, speed / 2);
      }
    };

    timer = setTimeout(tick, delay);
    return () => clearTimeout(timer);
  }, [text, speed, delay, enabled, loop, pauseMs, reduce]);

  return { display, isComplete, isTyping };
}

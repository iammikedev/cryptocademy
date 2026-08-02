"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

type Phase = "pump" | "late-entry" | "dump" | "hunt" | "recovery" | "done";

const PHASE_LABELS: Record<Phase, string> = {
  pump: "Price pumps",
  "late-entry": "Retail buys late",
  dump: "Price dumps",
  hunt: "Stop hunt / liquidity",
  recovery: "Partial recovery",
  done: "Complete",
};

export function FomoChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("pump");
  const [playing, setPlaying] = useState(true);
  const progressRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const points = buildFomoPath(120);
    const speed = reduced ? 1 : 0.0045;

    const draw = () => {
      if (!playing && progressRef.current > 0 && progressRef.current < 1) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      if (playing) {
        progressRef.current = Math.min(1, progressRef.current + speed);
      }

      const t = progressRef.current;
      const visible = Math.max(2, Math.floor(t * points.length));

      ctx.clearRect(0, 0, width, height);

      // grid
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const y = (height / 5) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const min = Math.min(...points);
      const max = Math.max(...points);
      const pad = 24;
      const scaleY = (v: number) =>
        height - pad - ((v - min) / (max - min || 1)) * (height - pad * 2);
      const scaleX = (i: number) => (i / (points.length - 1)) * width;

      // area
      ctx.beginPath();
      ctx.moveTo(scaleX(0), scaleY(points[0] ?? 0));
      for (let i = 1; i < visible; i++) {
        ctx.lineTo(scaleX(i), scaleY(points[i] ?? 0));
      }
      ctx.lineTo(scaleX(visible - 1), height);
      ctx.lineTo(scaleX(0), height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "rgba(167,139,250,0.28)");
      grad.addColorStop(1, "rgba(167,139,250,0)");
      ctx.fillStyle = grad;
      ctx.fill();

      // line
      ctx.beginPath();
      ctx.moveTo(scaleX(0), scaleY(points[0] ?? 0));
      for (let i = 1; i < visible; i++) {
        ctx.lineTo(scaleX(i), scaleY(points[i] ?? 0));
      }
      ctx.strokeStyle = "#A78BFA";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // markers
      const lateIdx = Math.floor(points.length * 0.42);
      const dumpIdx = Math.floor(points.length * 0.62);
      const huntIdx = Math.floor(points.length * 0.72);
      const markers: { idx: number; label: string; color: string }[] = [
        { idx: lateIdx, label: "Late entry", color: "#FACC15" },
        { idx: dumpIdx, label: "Dump", color: "#EF4444" },
        { idx: huntIdx, label: "Liquidity / stop hunt", color: "#EF4444" },
      ];

      for (const marker of markers) {
        if (visible <= marker.idx) continue;
        const x = scaleX(marker.idx);
        const y = scaleY(points[marker.idx] ?? 0);
        ctx.fillStyle = marker.color;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.font = "11px ui-sans-serif, system-ui";
        ctx.fillText(marker.label, x + 8, y - 8);
      }

      // phase
      let nextPhase: Phase = "pump";
      if (t > 0.85) nextPhase = "done";
      else if (t > 0.72) nextPhase = "recovery";
      else if (t > 0.58) nextPhase = "hunt";
      else if (t > 0.42) nextPhase = "dump";
      else if (t > 0.28) nextPhase = "late-entry";
      setPhase((prev) => (prev === nextPhase ? prev : nextPhase));

      if (t < 1 && playing) {
        rafRef.current = requestAnimationFrame(draw);
      } else if (t >= 1) {
        setPlaying(false);
      }
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, reduced]);

  const replay = () => {
    progressRef.current = 0;
    setPhase("pump");
    setPlaying(true);
  };

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-white/8 bg-[#0B0F14]">
        <canvas
          ref={canvasRef}
          className="h-64 w-full sm:h-72"
          role="img"
          aria-label="FOMO animation chart showing pump, late entry, dump, stop hunt, and recovery"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-white/60">
          Phase: <span className="text-white">{PHASE_LABELS[phase]}</span>
        </p>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-white/75 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          Replay
        </button>
      </div>
      <p className="text-sm text-white/50">
        Late buyers often become exit liquidity. Professionals wait for location — not the loudest
        candle.
      </p>
    </div>
  );
}

function buildFomoPath(n: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    let v = 40;
    if (t < 0.35) v = 40 + t * 120;
    else if (t < 0.45) v = 82 + (t - 0.35) * 40;
    else if (t < 0.62) v = 86 - (t - 0.45) * 220;
    else if (t < 0.72) v = 48 - (t - 0.62) * 90;
    else v = 39 + (t - 0.72) * 55;
    out.push(v + Math.sin(i * 0.7) * 1.2);
  }
  return out;
}

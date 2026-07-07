"use client";

import { motion } from "framer-motion";
import { clampScore } from "@/lib/utils";

export function ScoreRing({ score, label }: { score: number; label: string }) {
  const safeScore = clampScore(score);
  const circumference = 2 * Math.PI * 52;

  return (
    <div className="relative grid size-36 place-items-center">
      <svg className="size-36 -rotate-90" viewBox="0 0 120 120" aria-hidden>
        <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="10" className="text-muted" fill="none" />
        <motion.circle
          cx="60"
          cy="60"
          r="52"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="10"
          className="text-primary"
          fill="none"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - (safeScore / 100) * circumference }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-semibold">{safeScore}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

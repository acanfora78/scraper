"use client";

import { motion } from "framer-motion";

export default function XPBar({
  level,
  xp,
  xpToNext,
}: {
  level: number;
  xp: number;
  xpToNext: number;
}) {
  const pct = Math.min(100, (xp / xpToNext) * 100);

  return (
    <div className="flex items-center gap-5">
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
        <svg viewBox="0 0 80 80" className="absolute h-full w-full -rotate-90">
          <circle cx="40" cy="40" r="34" stroke="rgba(244,241,234,0.08)" strokeWidth="6" fill="none" />
          <motion.circle
            cx="40"
            cy="40"
            r="34"
            stroke="#0fe873"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 34}
            initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
            whileInView={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - pct / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ filter: "drop-shadow(0 0 6px rgba(15,232,115,0.7))" }}
          />
        </svg>
        <span className="font-display text-2xl text-ivory">{level}</span>
      </div>
      <div className="flex-1">
        <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-widest text-smoke">
          <span>Livello {level}</span>
          <span>
            {xp} / {xpToNext} XP
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-ivory/10">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="h-full rounded-full bg-gradient-to-r from-padel-600 via-padel-400 to-padel-300 shadow-glow-sm"
          />
        </div>
      </div>
    </div>
  );
}

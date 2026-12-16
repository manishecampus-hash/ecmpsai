"use client";

import { motion } from "framer-motion";

/* Segmented progress bar: one segment per step, the current one fills in */
export function ProgressHeader({ current, total }: { current: number; total: number }) {
  return (
    <div
      className="flex gap-1"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-label={`Step ${current} of ${total}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
          <motion.span
            className="block h-full rounded-full bg-red-600"
            initial={false}
            animate={{ width: i < current ? "100%" : "0%" }}
            transition={{ duration: 0.35, ease: "easeOut", delay: i === current - 1 ? 0.1 : 0 }}
          />
        </span>
      ))}
    </div>
  );
}

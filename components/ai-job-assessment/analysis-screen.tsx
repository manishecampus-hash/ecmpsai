"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Loader2, Sparkles } from "lucide-react";
import { ANALYSIS_STAGES } from "@/data/ai-job-assessment";
import { withArticle } from "@/lib/ai-job-assessment";

const STAGE_MS = 900;

/* "Analyzing Your Career Future..." screen: ticks through each stage, then calls onDone */
export function AnalysisScreen({ role, onDone }: { role: string; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (done >= ANALYSIS_STAGES.length) {
      const t = setTimeout(onDone, 450);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setDone((d) => d + 1), reduce ? 350 : STAGE_MS);
    return () => clearTimeout(t);
  }, [done, onDone, reduce]);

  const percent = Math.round((done / ANALYSIS_STAGES.length) * 100);

  return (
    <div className="mx-auto w-full max-w-md px-5 py-8 text-center sm:px-8">
      {/* Turning ring around the icon */}
      <div className="relative mx-auto h-24 w-24">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r="44" fill="none" stroke="#fee2e2" strokeWidth="6" />
          <motion.circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#dc2626"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="70 207"
            style={{ originX: "50%", originY: "50%" }}
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          />
        </svg>
        <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
          <Sparkles className="h-6 w-6" />
        </span>
      </div>

      <h2 id="assessment-dialog-title" className="mt-6 text-[22px] font-bold tracking-tight text-slate-900 sm:text-[26px]">
        Analyzing Your Career Future...
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Building a personalised report for you as {withArticle(role).split(" ")[0]}{" "}
        <span className="font-semibold text-slate-900">{role}</span>.
      </p>

      <ul className="mx-auto mt-7 max-w-sm space-y-3 text-left" aria-live="polite">
        {ANALYSIS_STAGES.map((stage, i) => {
          const state = i < done ? "done" : i === done ? "active" : "pending";
          return (
            <motion.li
              key={stage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: state === "pending" ? 0.45 : 1, y: 0 }}
              transition={{ duration: 0.3, delay: reduce ? 0 : i * 0.06 }}
              className="flex items-center gap-3"
            >
              <span
                className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                  state === "done"
                    ? "bg-red-600 text-white"
                    : state === "active"
                      ? "bg-red-50 text-red-600"
                      : "bg-slate-100 text-slate-300"
                }`}
              >
                {state === "done" ? (
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                ) : state === "active" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                )}
              </span>
              <span
                className={`text-sm ${state === "pending" ? "text-slate-500" : "font-semibold text-slate-900"}`}
              >
                {stage}
              </span>
            </motion.li>
          );
        })}
      </ul>

      <div className="mx-auto mt-7 max-w-sm">
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
          <motion.div
            className="h-full rounded-full bg-red-600"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <p className="mt-2 text-xs font-semibold tabular-nums text-slate-500">{percent}% complete</p>
      </div>
    </div>
  );
}

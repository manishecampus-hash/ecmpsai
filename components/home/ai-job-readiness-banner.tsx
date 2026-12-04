"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, Briefcase, Check, GraduationCap, TrendingUp } from "lucide-react";

// Illustrative examples of how roles are evolving (the card is labelled "Example").
// The student's real readiness report comes from the eCampus Agent.
const ROLE_SHIFTS = [
  { from: "Accountant", to: "FinTech Analyst", skills: ["Automation", "Data analysis", "Python"] },
  { from: "Content Writer", to: "AI Content Strategist", skills: ["Prompt design", "SEO", "Editing"] },
  { from: "HR Executive", to: "People Analytics Lead", skills: ["HR analytics", "AI tools", "Strategy"] },
  { from: "Sales Executive", to: "Growth & CRM Specialist", skills: ["CRM automation", "Insights", "Negotiation"] },
  { from: "Software Tester", to: "QA Automation Engineer", skills: ["Test automation", "Python", "CI/CD"] },
] as const;

const CYCLE_MS = 4200;
const TYPE_START_MS = 850;
const TYPE_STEP_MS = 42;
const AGENT_PATH = "/dashboard/agent";

function isLoggedIn() {
  try {
    const raw = localStorage.getItem("ecampus_student");
    if (!raw) return false;
    const s = JSON.parse(raw);
    return Boolean(s && (s.id || s.phone || s.email));
  } catch {
    return false;
  }
}

// Typewriter for the new role; shows the whole text at once when motion is reduced or off screen
function useTypewriter(text: string, enabled: boolean) {
  const [count, setCount] = useState(enabled ? 0 : text.length);
  useEffect(() => {
    if (!enabled) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let interval: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, TYPE_STEP_MS);
    }, TYPE_START_MS);
    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [text, enabled]);
  return text.slice(0, count);
}

const FLOATING_BADGES = [
  { Icon: Bot, className: "-left-4 -top-4", delay: 0, tone: "bg-stone-900 text-amber-300 ring-stone-900" },
  { Icon: GraduationCap, className: "-right-4 top-[calc(50%-18px)]", delay: 0.8, tone: "bg-white text-emerald-700 ring-emerald-100" },
  { Icon: Briefcase, className: "-bottom-5 left-12", delay: 1.6, tone: "bg-amber-400 text-stone-900 ring-amber-300" },
];

export default function AiJobReadinessBanner() {
  const router = useRouter();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;
  const playing = animate && inView;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLE_SHIFTS.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [playing]);

  const shift = ROLE_SHIFTS[index];
  const typed = useTypewriter(shift.to, playing);
  const typing = playing && typed.length < shift.to.length;

  // Signed-in students go straight to the agent; everyone else signs up first and lands there after
  const start = () => {
    router.push(isLoggedIn() ? AGENT_PATH : `/signup?returnUrl=${encodeURIComponent(AGENT_PATH)}`);
  };

  return (
    <section ref={ref} aria-labelledby="ai-job-banner-title" className="relative w-full">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-16">
        <motion.div
          initial={animate ? { opacity: 0, y: 18 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[24px] border border-[#f1e3c8] bg-[#fff8ec]"
        >
          {/* Dot texture */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_right,transparent,black_55%)]"
            style={{
              backgroundImage: "radial-gradient(#ecd9b4 1.1px, transparent 1.1px)",
              backgroundSize: "18px 18px",
            }}
          />

          <div className="relative flex flex-col gap-5 p-5 sm:p-7 lg:grid lg:grid-cols-[1fr_400px] lg:items-center lg:gap-x-14 lg:gap-y-6 lg:px-12 lg:py-9">
            {/* ── Copy ── */}
            <div className="lg:col-start-1 lg:row-start-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-stone-700 ring-1 ring-[#f1e3c8]">
                <span className="relative flex h-2 w-2">
                  {animate && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-amber-400 [animation-duration:2.2s]" />
                  )}
                  <span className="relative h-2 w-2 rounded-full bg-amber-500" />
                </span>
                AI Career Check
              </span>

              <h2
                id="ai-job-banner-title"
                className="mt-3 text-[27px] font-extrabold leading-[1.12] tracking-tight text-stone-900 sm:text-[34px] lg:text-[40px]"
              >
                Will{" "}
                <span className="relative inline-block px-1">
                  {/* Highlighter sweep */}
                  <motion.span
                    aria-hidden
                    className="absolute inset-x-0 bottom-[0.08em] top-[0.42em] -z-0 origin-left rounded-[4px] bg-amber-300/80"
                    initial={animate ? { scaleX: 0 } : false}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
                  />
                  <span className="relative">AI</span>
                </span>{" "}
                take my job?
              </h2>

              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                Roles aren&apos;t disappearing. They&apos;re being rewritten. See where yours is heading and the
                skills that keep you ahead.
              </p>
            </div>

            {/* ── Role rewriter card ── */}
            <div aria-hidden className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
              {/* Slowly turning dashed rings behind the card */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 sm:block">
                <div className={`absolute inset-0 rounded-full border border-dashed border-[#e6cc98] ${animate ? "animate-[spin_40s_linear_infinite]" : ""}`} />
                <div className={`absolute -inset-[70px] rounded-full border border-dashed border-[#efdcb8] ${animate ? "animate-[spin_60s_linear_infinite_reverse]" : ""}`} />
              </div>

              {/* Floating badges on the card's corners */}
              {FLOATING_BADGES.map(({ Icon, className, delay, tone }) => (
                <motion.span
                  key={className}
                  className={`absolute z-10 flex h-8 w-8 items-center justify-center rounded-xl shadow-md ring-1 sm:h-9 sm:w-9 ${tone} ${className}`}
                  animate={animate ? { y: [0, -6, 0] } : undefined}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay }}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </motion.span>
              ))}

              <div className="relative rounded-2xl border border-stone-200/80 bg-white p-4 pb-6 shadow-[0_18px_40px_-24px_rgba(68,52,24,0.45)] sm:p-5 sm:pb-6">
                <div className="flex items-center justify-between pl-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-stone-400">
                    How roles are evolving
                  </span>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-semibold text-stone-500">
                    Example
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-[58px_1fr] items-center gap-x-3 gap-y-2">
                  <span className="text-[11px] font-semibold text-stone-400">Today</span>
                  <div className="h-6 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={shift.from}
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -14, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="relative inline-block text-[15px] font-semibold leading-6 text-stone-400"
                      >
                        {shift.from}
                        <motion.span
                          className="absolute left-0 right-0 top-1/2 h-[2px] origin-left rounded-full bg-rose-400"
                          initial={{ scaleX: animate ? 0 : 1 }}
                          animate={{ scaleX: inView || !animate ? 1 : 0 }}
                          transition={{ duration: 0.45, delay: animate ? 0.35 : 0, ease: "easeOut" }}
                        />
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <span className="text-[11px] font-semibold text-emerald-700">With AI</span>
                  <p className="flex h-7 min-w-0 items-center text-[17px] font-bold leading-7 text-emerald-700">
                    <span className="truncate">{typed}</span>
                    <span
                      className={`ml-0.5 inline-block h-5 w-[2px] flex-shrink-0 bg-emerald-600 ${
                        typing ? "" : animate ? "animate-pulse" : "opacity-0"
                      }`}
                    />
                  </p>
                </div>

                <div className="mt-3 flex min-h-[26px] flex-nowrap gap-1.5 overflow-hidden">
                  {shift.skills.map((skill, i) => (
                    <motion.span
                      key={`${index}-${skill}`}
                      initial={animate ? { opacity: 0, scale: 0.6, y: 6 } : false}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 22,
                        delay: animate ? 1.7 + i * 0.12 : 0,
                      }}
                      className="inline-flex flex-shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200 sm:px-2.5"
                    >
                      <TrendingUp className="hidden h-3 w-3 sm:block" strokeWidth={2.4} />
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Cycle timer */}
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-stone-100">
                  <motion.div
                    key={`timer-${index}-${playing}`}
                    className="h-full rounded-full bg-stone-900"
                    initial={{ width: playing ? "0%" : "100%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: playing ? CYCLE_MS / 1000 : 0, ease: "linear" }}
                  />
                </div>
              </div>
            </div>

            {/* ── CTA ── */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4 lg:col-start-1 lg:row-start-2">
              <button
                type="button"
                onClick={start}
                className="group inline-flex h-12 w-full items-center justify-between gap-3 rounded-full bg-stone-900 pl-6 pr-1.5 text-sm font-bold text-white shadow-[0_12px_26px_-14px_rgba(28,25,23,0.9)] transition-all duration-200 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fff8ec] active:scale-[0.98] sm:w-auto sm:text-[15px]"
              >
                Find my career readiness for AI
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-amber-400 text-stone-900 transition-transform duration-300 group-hover:-rotate-45">
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </button>
              <span className="flex items-center justify-center gap-1.5 text-xs font-medium text-stone-500 sm:justify-start">
                <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
                Free · Takes 2 minutes
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

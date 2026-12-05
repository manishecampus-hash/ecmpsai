"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarClock } from "lucide-react";
import { MAX_SPIN_REWARD } from "./spin-wheel/data";
import CountUp from "./invite-earn/count-up";

/** Days after admission before the cashback is paid out */
const CASHBACK_DAYS = 7;

// Sparks that burst out of the coin when a claimed reward lands (angle in degrees, distance in px)
const SPARKS = [
  { a: -90, d: 22, c: "bg-amber-400" },
  { a: -30, d: 24, c: "bg-red-500" },
  { a: 30, d: 22, c: "bg-amber-300" },
  { a: 90, d: 20, c: "bg-red-400" },
  { a: 150, d: 24, c: "bg-amber-400" },
  { a: 210, d: 22, c: "bg-red-500" },
];

/**
 * Top-bar wallet: a gold ₹ coin and the scholarship amount won on the spin wheel.
 * `landed` goes up by one each time "Claim Reward" flies into it, which replays the landing effect.
 */
export default function WalletChip({
  amount,
  landed,
  title,
}: {
  amount: number;
  landed: number;
  title?: string;
}) {
  const reduce = useReducedMotion();
  const empty = amount <= 0;
  const popupId = useId();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // Short delay so the pointer can travel from the chip into the popup
  const hide = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  };

  // Tap-to-open on phones: close on an outside tap or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  return (
    <div ref={wrapRef} className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <motion.button
        type="button"
        data-reward-target
        aria-label={`Wallet balance ₹${amount.toLocaleString("en-IN")}. Show cashback details`}
        aria-expanded={open}
        aria-controls={popupId}
        title={open ? undefined : title}
        onClick={() => setOpen((o) => !o)}
        onFocus={show}
        onBlur={hide}
        whileHover={reduce ? undefined : { y: -1 }}
        className={`group relative inline-flex h-10 items-center gap-2 rounded-full p-[1.5px] shadow-[0_8px_20px_-10px_rgba(217,119,6,0.55)] transition-shadow duration-300 hover:shadow-[0_12px_26px_-10px_rgba(220,38,38,0.5)] ${
          empty ? "bg-gradient-to-r from-gray-200 to-gray-300" : "bg-gradient-to-r from-amber-300 via-amber-400 to-red-400"
        }`}
      >
        {/* Landing ring: a soft pulse around the whole pill */}
        <AnimatePresence>
          {landed > 0 && (
            <motion.span
              key={`ring-${landed}`}
              aria-hidden
              initial={{ opacity: 0.7, scale: 1 }}
              animate={{ opacity: 0, scale: 1.35 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-amber-400"
            />
          )}
        </AnimatePresence>

        <span className="relative flex h-full items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-amber-50 via-white to-red-50 pl-1 pr-3.5">
          {/* Shine that sweeps across every few seconds */}
          {!reduce && !empty && (
            <motion.span
              aria-hidden
              initial={{ x: "-150%" }}
              animate={{ x: "450%" }}
              transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.2 }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/90 to-transparent"
            />
          )}

          {/* Gold ₹ coin — flips when a reward lands */}
          <span className="relative flex-shrink-0 [perspective:200px]">
            <motion.span
              key={`coin-${landed}`}
              initial={landed && !reduce ? { rotateY: 0, scale: 1 } : false}
              animate={landed && !reduce ? { rotateY: 720, scale: [1, 1.25, 1] } : { rotateY: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex h-7 w-7 items-center justify-center rounded-full text-[15px] font-black leading-none shadow-[inset_0_-2px_0_rgba(0,0,0,0.18),inset_0_2px_0_rgba(255,255,255,0.55),0_3px_8px_-2px_rgba(180,83,9,0.6)] transition-transform duration-300 group-hover:rotate-[-10deg] ${
                empty
                  ? "bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 text-gray-600"
                  : "bg-gradient-to-br from-yellow-200 via-amber-400 to-amber-600 text-amber-900"
              }`}
            >
              {/* inner rim of the coin */}
              <span aria-hidden className={`absolute inset-[3px] rounded-full border ${empty ? "border-white/50" : "border-amber-100/70"}`} />
              <span className="relative drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">₹</span>
            </motion.span>

            {/* Spark burst on landing */}
            {landed > 0 && !reduce && (
              <span key={`sparks-${landed}`} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
                {SPARKS.map(({ a, d, c }) => {
                  const rad = (a * Math.PI) / 180;
                  return (
                    <motion.span
                      key={a}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{ x: Math.cos(rad) * d, y: Math.sin(rad) * d, scale: [0, 1.2, 0.4], opacity: [1, 1, 0] }}
                      transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
                      className={`absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full ${c}`}
                    />
                  );
                })}
              </span>
            )}
          </span>

          <span className="relative flex flex-col items-start leading-none">
            <span className="hidden text-[9px] font-bold uppercase tracking-[0.14em] text-amber-700/80 sm:block">Wallet</span>
            <span
              className={`text-[15px] font-extrabold tracking-tight sm:mt-0.5 ${
                empty ? "text-gray-500" : "bg-gradient-to-r from-gray-900 via-red-700 to-gray-900 bg-clip-text text-transparent"
              }`}
            >
              <CountUp key={`amt-${landed}`} value={amount} duration={landed ? 1.2 : 0.8} delay={landed ? 0.2 : 0} />
            </span>
          </span>
        </span>
      </motion.button>

      {/* Cashback details — hover (desktop), tap (phones) or keyboard focus */}
      <AnimatePresence>
        {open && (
          <motion.div
            id={popupId}
            role="tooltip"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed inset-x-3 top-[68px] z-50 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-72"
          >
            <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-lg">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-gray-500">Scholarship cashback</p>
                <p className="text-base font-bold text-gray-900">₹{amount.toLocaleString("en-IN")}</p>
              </div>
              <div className="my-3 border-t border-gray-100" />
              {empty ? (
                <p className="text-[13px] leading-relaxed text-gray-600">
                  Spin the wheel on your dashboard to win a cashback of up to ₹{MAX_SPIN_REWARD.toLocaleString("en-IN")}.
                </p>
              ) : (
                <p className="flex items-start gap-2.5 text-[13px] leading-relaxed text-gray-600">
                  <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                    <CalendarClock className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    You&apos;ll receive this cashback <span className="font-semibold text-gray-900">{CASHBACK_DAYS} days after</span> you
                    take admission at your university.
                  </span>
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

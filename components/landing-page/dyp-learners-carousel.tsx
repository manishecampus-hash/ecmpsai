"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * "See What Our Learners Say" slider, as on dypatiledu.com: native horizontal scroll with snap points
 * (swipe on touch), round prev / next buttons and a progress bar between them.
 * The cards are server-rendered children; this component only adds the scrolling controls.
 */
export function DypLearnersCarousel({ label, children }: { label: string; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  // Same values on the server and on the first client render (no hydration mismatch); measured on mount.
  const [state, setState] = useState({ progress: 0.5, atStart: true, atEnd: false });
  const frame = useRef(0);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const next = {
      progress: el.scrollWidth > 0 ? Math.min(1, (el.scrollLeft + el.clientWidth) / el.scrollWidth) : 1,
      atStart: el.scrollLeft <= 4,
      atEnd: el.scrollLeft >= max - 4,
    };
    setState((prev) =>
      Math.abs(prev.progress - next.progress) < 0.005 && prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next,
    );
  }, []);

  // One measurement per animation frame while scrolling
  const onScroll = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(update);
  }, [update]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: "smooth" });
  };

  const fits = state.atStart && state.atEnd;
  const btn =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#9f1c34]/50 disabled:cursor-default";
  const active = "bg-[#f1f1f1] text-black hover:bg-[#9f1c34] hover:text-white";
  const inactive = "bg-[#d9d9d9] text-white";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] sm:gap-10 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      {!fits && (
        <div className="mt-7 flex items-center justify-center gap-4 sm:mt-10 sm:gap-5">
          <button type="button" aria-label="Previous" onClick={() => move(-1)} disabled={state.atStart} className={`${btn} ${state.atStart ? inactive : active}`}>
            <ChevronLeft className="h-5 w-5" strokeWidth={2} />
          </button>
          <div className="h-1 w-[200px] overflow-hidden rounded-full bg-[#d9d9d9] sm:w-[290px]" aria-hidden>
            <div className="h-full rounded-full bg-[#222222] transition-[width] duration-300" style={{ width: `${state.progress * 100}%` }} />
          </div>
          <button type="button" aria-label="Next" onClick={() => move(1)} disabled={state.atEnd} className={`${btn} ${state.atEnd ? inactive : active}`}>
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
      )}
    </div>
  );
}

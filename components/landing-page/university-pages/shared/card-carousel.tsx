"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Card row for the LPU and Amity pages: native scrolling with snap points (swipe on touch) plus the arrows of the
 * university's own site.
 *   square – two joined square buttons at the top right of the section (lpuonline.com)
 *   round  – white round buttons at both ends of the row (amityonline.com)
 * The arrows are only shown when the cards don't all fit.
 */
export function CardCarousel({
  label,
  arrows,
  header,
  itemClassName,
  panel,
  panelKey,
  children,
}: {
  label: string;
  arrows: "square" | "round";
  /** Heading or tabs; with square arrows they share its row */
  header?: React.ReactNode;
  /** Width classes of one card */
  itemClassName: string;
  /** When `header` holds tabs: tab panel attributes for the card row, and a key that restarts the row at the first card */
  panel?: React.HTMLAttributes<HTMLDivElement>;
  panelKey?: string;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const overflowing = !(edge.start && edge.end);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const start = el.scrollLeft <= 4;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, children]);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    // As many whole cards as are visible, at least one
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: direction * step * Math.max(1, Math.floor((el.clientWidth + 8) / step)), behavior: "smooth" });
  };

  const square = "flex h-11 w-11 items-center justify-center transition-colors duration-200 disabled:cursor-default sm:h-[50px] sm:w-[50px]";
  const round =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1a325d] shadow-[0_3px_12px_rgba(15,23,42,0.25)] transition duration-200 hover:bg-[#1a325d] hover:text-white disabled:pointer-events-none disabled:opacity-0 sm:h-11 sm:w-11";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      {(header || arrows === "square") && (
        <div className="relative mb-5 sm:mb-7">
          {header}
          {arrows === "square" && overflowing && (
            <div className="mt-4 flex w-fit border border-[#f5eee6] max-lg:mx-auto lg:absolute lg:bottom-0 lg:right-0 lg:mt-0">
              <button type="button" aria-label="Previous" onClick={() => move(-1)} disabled={edge.start} className={`${square} bg-[#fffefa] text-[#222] hover:bg-[#fadbc6] disabled:text-[#bbb] disabled:hover:bg-[#fffefa]`}>
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" aria-label="Next" onClick={() => move(1)} disabled={edge.end} className={`${square} bg-[#f58220] text-[#222] hover:bg-[#e06f10] disabled:bg-[#fadbc6] disabled:text-[#999]`}>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      )}
      <div className="relative">
        <div
          key={panelKey}
          {...panel}
          ref={track}
          onScroll={update}
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-6 pt-3 [scrollbar-width:none] sm:-mx-2 sm:scroll-px-2 sm:gap-6 sm:px-2 [&::-webkit-scrollbar]:hidden"
        >
          {React.Children.map(children, (child) => (
            <div className={`flex shrink-0 snap-start ${itemClassName}`}>{child}</div>
          ))}
        </div>
        {arrows === "round" && overflowing && (
          <>
            <button type="button" aria-label="Previous" onClick={() => move(-1)} disabled={edge.start} className={`${round} -left-2 sm:-left-4`}>
              <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
            </button>
            <button type="button" aria-label="Next" onClick={() => move(1)} disabled={edge.end} className={`${round} -right-2 sm:-right-4`}>
              <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

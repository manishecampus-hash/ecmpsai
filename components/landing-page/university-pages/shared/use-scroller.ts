"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Arrow buttons for a natively scrolling card row: which ends are reached, how far it is scrolled, and a step by
 * as many whole cards as are visible. Spread `track` on the row; pass whatever changes its cards as `content`.
 */
export function useScroller(content?: unknown) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ start: true, end: false, progress: 0 });

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const start = el.scrollLeft <= 4;
    const end = el.scrollLeft >= max - 4;
    // Whole percents, so scrolling doesn't re-render on every pixel
    const progress = max > 4 ? Math.round((el.scrollLeft / max) * 100) : 0;
    setState((prev) => (prev.start === start && prev.end === end && prev.progress === progress ? prev : { start, end, progress }));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    onScroll();
    const observer = new ResizeObserver(onScroll);
    observer.observe(el);
    return () => observer.disconnect();
  }, [onScroll, content]);

  const move = (direction: 1 | -1) => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: direction * step * Math.max(1, Math.floor((el.clientWidth + 8) / step)), behavior: "smooth" });
  };

  return { track: { ref, onScroll }, ...state, overflowing: !(state.start && state.end), move };
}

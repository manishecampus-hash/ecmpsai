import React from "react";

export const ATLAS_SERIF = "[font-family:var(--font-atlas-serif),Georgia,serif]";
const FADE = "bg-gradient-to-r from-white from-40% to-[#a3a3a3] bg-clip-text text-transparent";

/** Two-line white heading of the dark ATLAS sections: small line, then the large one ("serif" says which is Merriweather) */
export function AtlasHeading({ small, big, serif = "big" }: { small: string; big: string; serif?: "small" | "big" }) {
  return (
    <h2>
      <span className={`block text-[21px] font-semibold leading-[1.4] sm:text-[30px] ${serif === "small" ? `text-[#ccc] ${ATLAS_SERIF}` : "text-white"}`}>{small}</span>
      <span className={`block w-fit pb-1 text-[38px] font-bold leading-[1.2] sm:text-[60px] ${FADE} ${serif === "big" ? ATLAS_SERIF : ""}`}>{big}</span>
    </h2>
  );
}

/** Round arrow, progress line, round arrow: under the leaders and the learners */
export function AtlasProgress({ value, onMove, start = false, end = false }: { value: number; onMove: (direction: 1 | -1) => void; start?: boolean; end?: boolean }) {
  const arrow = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 bg-white/10 text-white transition hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-40";
  const chevron = (d: string) => (
    <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]">
      <path d={d} />
    </svg>
  );
  return (
    <div className="mx-auto flex w-full max-w-[422px] items-center gap-5">
      <button type="button" aria-label="Previous" disabled={start} onClick={() => onMove(-1)} className={arrow}>
        {chevron("M15 5l-7 7 7 7")}
      </button>
      <span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
        <span className="block h-full rounded-full bg-white transition-[width] duration-300" style={{ width: `${value}%` }} />
      </span>
      <button type="button" aria-label="Next" disabled={end} onClick={() => onMove(1)} className={arrow}>
        {chevron("M9 5l7 7-7 7")}
      </button>
    </div>
  );
}

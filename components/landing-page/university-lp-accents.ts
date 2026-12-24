// Accent colours of the university-styled LPs (SMU, MUJ, D. Y. Patil, Shoolini).
// A plain module (no "use client") so both the client programme carousel (university-lp-variants.tsx) and the
// server-rendered sections (university-lp-sections.tsx) get the real values.

export type UniVariantKey = "smu" | "muj" | "dypatil" | "shoolini";

/** SMU / MUJ / D. Y. Patil / Shoolini: the LPs styled after the university's own site */
export const isUniVariant = (key: string): key is UniVariantKey =>
  key === "smu" || key === "muj" || key === "dypatil" || key === "shoolini";

export interface Accent {
  /** Active tab text */
  tab: string;
  /** Active tab underline */
  bar: string;
  /** Active carousel dot */
  dot: string;
  /** Carousel arrow icon colour + hover fill */
  arrow: string;
}

// Full class strings so Tailwind keeps them.
// SMU & MUJ share the Online Manipal look: navy #074A76 with orange #F78D2D. D. Y. Patil: maroon #9F1C34.
// Shoolini: red #E03A3C with its red → pink gradient.
const MANIPAL_ACCENT: Accent = {
  tab: "text-[#074a76]",
  bar: "from-[#074a76] to-[#f78d2d]",
  dot: "bg-[#f78d2d]",
  arrow: "text-[#074a76] hover:border-[#074a76] hover:bg-[#074a76]",
};

export const ACCENT: Record<UniVariantKey, Accent> = {
  smu: MANIPAL_ACCENT,
  muj: MANIPAL_ACCENT,
  dypatil: { tab: "text-[#9f1c34]", bar: "from-[#9f1c34] to-[#d9536b]", dot: "bg-[#9f1c34]", arrow: "text-[#9f1c34] hover:border-[#9f1c34] hover:bg-[#9f1c34]" },
  shoolini: { tab: "text-[#e03a3c]", bar: "from-[#fd1d1d] to-[#ff50fb]", dot: "bg-[#e03a3c]", arrow: "text-[#e03a3c] hover:border-[#e03a3c] hover:bg-[#e03a3c]" },
};

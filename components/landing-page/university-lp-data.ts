import { CU_LP } from "./cu-online-data";
import { VGU_LP } from "./vgu-online-data";
import { SMU_LP } from "./smu-online-data";
import { MUJ_LP } from "./muj-online-data";
import { DYPATIL_LP } from "./dypatil-online-data";
import { SHOOLINI_LP } from "./shoolini-online-data";
import type { UniLpConfig } from "./university-lp-types";

// Single-university landing pages: programmes, fees, eligibility,
// admission steps and accreditations, taken from each university's eCampus microsite and official site.
// Plain modules (no "use client") so the server-rendered template and client sections can both import them.
// (The GLA page has its own data in gla-online-data.ts.)

export type { UniLpConfig, UniProgram, UniLevel } from "./university-lp-types";
export { UNI_FEE_CARD_TITLES } from "./university-lp-types";

/** The single-university page config for a landing page slug / name, if it is one */
export function getUniLp(slugOrName?: string | null): UniLpConfig | null {
  const s = (slugOrName || "").toLowerCase();
  if (/^cu-online$|chandigarh university/.test(s)) return CU_LP;
  if (/^vgu-online$|vivekananda global/.test(s)) return VGU_LP;
  if (/^smu-online$|sikkim manipal/.test(s)) return SMU_LP;
  if (/^muj-online$|manipal university jaipur/.test(s)) return MUJ_LP;
  if (/^dypatil-online$|d\.?\s*y\.?\s*patil/.test(s)) return DYPATIL_LP;
  if (/^shoolini-online$|shoolini/.test(s)) return SHOOLINI_LP;
  return null;
}

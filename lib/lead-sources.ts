/**
 * CRM lead "source" values. Every form sends DEFAULT_LEAD_SOURCE unless its page sets its own.
 * The names must match the sources set up in the CRM exactly.
 */
export const DEFAULT_LEAD_SOURCE = "ECAMPUS NEW WB";

/** Landing pages (/lp/<slug>) with their own CRM source, keyed by exact slug */
export const LP_LEAD_SOURCES: Record<string, string> = {
  "gla-online": "GLA ECAMPUS LP",
  "cu-online": "CU ECAMPUS LP",
  "vgu-online": "VGU ECAMPUS LP",
  "smu-online": "SMU ECAMPUS LP",
  "muj-online": "MUJ ECAMPUS LP",
  "shoolini-online": "SU ECAMPUS LP",
  "dypatil-online": "DYP ECAMPUS LP",
  "amity-online": "AMITY ECAMPUS LP",
  "online-lpu": "LPU ECAMPUS LP",
  "atlas-online": "ATLAS ECAMPUS LP",
};

/** The CRM source for a landing page slug, or undefined to keep the default */
export function getLpLeadSource(slug?: string | null): string | undefined {
  if (!slug) return undefined;
  const key = slug.trim().toLowerCase().replace(/^\/+/, "").replace(/^lp\//, "").replace(/\/+$/, "");
  return LP_LEAD_SOURCES[key];
}

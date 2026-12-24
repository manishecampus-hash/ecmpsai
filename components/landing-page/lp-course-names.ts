// Turns the CRM course values used in the landing-page forms ("MSC_(Data_Science)", "MA_English", "BCOM")
// into readable text for the hero sentence, so the hero always names exactly the courses in the form.

const BASE_NAMES: Record<string, string> = {
  MSC: "M.Sc",
  BCOM: "B.Com (Hons.)",
};

const SPEC_NAMES: Record<string, string> = {
  "Journalism & Mass Communication": "JMC",
};

/** Words that name a programme variant, not a specialisation: "BCA Plus" stays "BCA Plus", not "BCA (Plus)" */
const VARIANT_WORDS = new Set(["plus", "premium"]);

/**
 * CRM values shown differently in the hero sentence: a readable name, or null for a CRM code that is
 * kept in the form but not named in the sentence (its readable programme name isn't published).
 */
const DISPLAY_NAMES: Record<string, string | null> = {
  "MA.JMC": "MA JMC",
  "1Y MBA": "1-Year MBA",
  "BBA (BBA)": null,
  "MBA_BA_PwC": null,
};

/** "MSC_(Data_Science)" → { base: "M.Sc", spec: "Data Science" }; "MA_English" → { base: "MA", spec: "English" } */
function parseCourse(raw: string): { base: string; spec?: string } {
  const name = raw.replace(/_/g, " ").replace(/\s+/g, " ").trim();
  const m = name.match(/^(\S+)\s*\((.+)\)$/) ?? name.match(/^(\S+)\s+(.+)$/);
  const base = m ? m[1] : name;
  // "MA in English" → spec "English"
  const spec = m?.[2]?.trim().replace(/^in\s+/i, "");
  if (spec && VARIANT_WORDS.has(spec.toLowerCase())) return { base: `${BASE_NAMES[base.toUpperCase()] ?? base} ${spec}` };
  return {
    base: BASE_NAMES[base.toUpperCase()] ?? base,
    spec: spec ? SPEC_NAMES[spec] ?? spec : undefined,
  };
}

/**
 * Readable list of the form's courses, in the form's order; specialisations of the same degree are grouped:
 * ["BBA", "MSC_(Data_Science)", "MSC_(Mathematics)", "MBA"] → "BBA, M.Sc (Data Science, Mathematics) and MBA"
 */
export function courseListText(courses: string[]): string {
  const groups = new Map<string, { plain: boolean; specs: string[] }>();
  for (const raw of courses) {
    const display = raw in DISPLAY_NAMES ? DISPLAY_NAMES[raw] : undefined;
    if (display === null) continue;
    const { base, spec } = display ? { base: display, spec: undefined } : parseCourse(raw);
    const g = groups.get(base) ?? { plain: false, specs: [] };
    if (spec) g.specs.push(spec);
    else g.plain = true;
    groups.set(base, g);
  }
  const items = Array.from(groups.entries()).flatMap(([base, g]) => [
    ...(g.plain ? [base] : []),
    ...(g.specs.length ? [`${base} (${g.specs.join(", ")})`] : []),
  ]);
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}` : items.join("");
}

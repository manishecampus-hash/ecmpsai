import type { MbaFeePlan } from "./lp-mba-fee-data";
import type { LpAboutData } from "./lp-about";
import type { CroppableLogo } from "./uni-lp-logos";

// Types and helpers for the single-university landing pages (/lp/cu-online, /lp/vgu-online).
// Kept apart from university-lp-data.ts (the lookup) so the per-university data files can import them.

export type UniLevel = "pg" | "ug";

export interface UniProgram {
  id: string;
  level: UniLevel;
  code: string;
  /** Line above the title, e.g. "Master of" */
  degreeOf: string;
  title: string;
  image: string;
  /** e.g. "2 Years" */
  duration: string;
  totalFee: number;
  /** The fee varies by specialisation / certification: shown as "From ₹…" */
  feeFrom?: boolean;
  /** The image already shows the programme name (banner artwork): no title overlay on the card */
  imageHasTitle?: boolean;
  /** Small ribbon on the card, e.g. "Most Popular" */
  tag?: string;
  /** Official course themes or specialisations shown on the programme card. */
  highlights?: string[];
  /** Course thumbnail from the university's own site (wide banner), for the university-styled cards */
  cardImage?: string;
  /** Full degree name when it isn't `${degreeOf} ${title}`, e.g. "Master of Business Administration" */
  degreeName?: string;
  /** One-line course description, as on the university's site */
  blurb?: string;
  /** Short label chip from the university's site, e.g. "In-demand" */
  cardChip?: string;
  /** Card title exactly as the university's site writes it, e.g. "MBA (Master of Business Administration)" */
  siteTitle?: string;
}

/** A ranking / accreditation badge */
export interface UniAccreditation {
  name: string;
  /** Badge artwork; badges without one show their `stat` alone */
  logo?: string;
  /** Enlarges a logo whose file has wide transparent margins */
  scale?: number;
  /** A short second line (ranking year, scope…) */
  detail?: string;
  /** The headline value, e.g. "A+", "#58": shown in the logo strip in place of a missing logo */
  stat?: string;
}

/** One row of the university's fee table */
export interface UniFeeRow {
  id: string;
  level: UniLevel;
  code: string;
  /** Programme / variant name as on the fee table, e.g. "BBA With Harvard certification" */
  label: string;
  total: number;
  perSemester: number;
  /** Yearly amount when the university publishes one (otherwise total ÷ years) */
  perYear?: number;
}

export interface UniLpConfig {
  key: "cu" | "vgu" | "smu" | "muj" | "dypatil" | "shoolini";
  /** e.g. "CU Online" */
  shortName: string;
  /** e.g. "Chandigarh University Online" — used in image alt text */
  fullName: string;
  location: string;
  /** University logo (same files as the navbar logo) */
  badgeLogo?: CroppableLogo;
  /** "About <University> Online" section, laid out as on the university's eCampus microsite */
  about: LpAboutData;
  programs: UniProgram[];
  /** Weekly study time shown on the programme cards, as on the university's site (e.g. "15-20 Hours/Week") */
  studyHours?: string;
  programsHeading: string;
  programsDescription: string;
  accreditations: UniAccreditation[];
  rankingsDescription: string;
  rankingsFootnote: string;
  feePlans: MbaFeePlan[];
  feeHeading: string;
  feeDescription: string;
  eligibility: { programme: string; criteria: string }[];
  eligibilityNote: string;
  admissionSteps: { title: string; description: string }[];
  admissionDescription: string;
  /** Course dropdown values for every form on the page, in the CRM's naming format */
  formCourses: string[];
  /**
   * Hero sentence under the heading. `{courses}` is replaced with the readable list of exactly the form's courses.
   * Plain text, not a function: this config is passed to client components, and functions can't be sent to them.
   */
  heroIntro: string;
  /** Wording for the CMS "Key Highlights" comparison block */
  highlightsCopy: {
    leadSubtitle: string;
    otherSubtitle: string;
    otherShort: string;
    promptText: string;
    promptCta: string;
  };
}

export const UNI_FEE_CARD_TITLES = {
  oneTime: "Total Programme Fee",
  annual: "Yearly Fee",
  semester: "Per Semester Fee",
};

/** One programme's fees, for buildFeePlans */
export interface FeePlanRow {
  id: string;
  code: string;
  label: string;
  years: number;
  total: number;
  perSemester: number;
  /** Yearly amount when the university publishes one (otherwise total ÷ years) */
  perYear?: number;
}

/** Fee rows → the plan shape the shared fee section (LpMbaFeeStructure) uses: total / yearly / per-semester cards */
export function buildFeePlans(rows: FeePlanRow[], shared: Pick<MbaFeePlan, "location" | "source" | "emi" | "extras">): MbaFeePlan[] {
  return rows.map((r) => {
    const semesters = r.years * 2;
    const duration = `${r.years} ${r.years === 1 ? "Year" : "Years"} · ${semesters} Semesters`;
    const total = { effective: r.total, effectiveLabel: "Total programme fee" };
    return {
      id: r.id,
      slug: r.id,
      code: r.code,
      label: r.label,
      name: r.label,
      tabNote: duration,
      duration,
      oneTime: { price: r.total, note: `Complete ${r.years}-year programme`, ...total },
      annual: {
        price: r.perYear ?? Math.round(r.total / r.years),
        per: "/year",
        note: r.years === 1 ? "2 semesters" : `${r.years} years · 2 semesters each`,
        ...total,
      },
      semester: { price: r.perSemester, per: "/semester", note: `${semesters} semesters in total`, ...total },
      ...shared,
    };
  });
}

/** buildFeePlans for pages whose programmes are all 2-year PG or 3-year UG degrees */
export function toFeePlans(rows: UniFeeRow[], location: string, source: string): MbaFeePlan[] {
  return buildFeePlans(
    rows.map((r) => ({ ...r, years: r.level === "pg" ? 2 : 3 })),
    { location, source, emi: "EMI option available" },
  );
}

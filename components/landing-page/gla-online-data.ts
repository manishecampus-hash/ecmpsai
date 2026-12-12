import type { MbaFeePlan } from "./lp-mba-fee-data";

// Static data for the /lp/gla-online landing page (programmes, admission steps and fees),
// taken from gla.ecampusapp.com. Plain module (no "use client") so server and client
// components can both import it. Amounts are in INR.

const IMG = "https://gla.ecampusapp.com/wp-content/uploads/2026/06";

/**
 * Co-branded GLA University Online × eCampus banner shown as a card at the top of the hero.
 * PNG on a white background, 2172×397. `crop` (in % of the image height) keeps only the top row
 * of logos (GLA, Online, eCampus, "4 Years Enrollment Partner") and leaves out the #GharSeGlobal line.
 */
export const GLA_BRAND_BANNER = {
  src: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/gla-lp-logo.png",
  alt: "GLA University Online and eCampus: 4 years enrollment partner",
  width: 2172,
  height: 397,
};

export type GlaLevel = "pg" | "ug";

export interface GlaProgram {
  id: string;
  level: GlaLevel;
  code: string;
  degreeOf: string;
  title: string;
  image: string;
  duration: string;
  semesterFee: number;
  totalFee: number;
}

export const GLA_PROGRAMS: GlaProgram[] = [
  {
    id: "mba",
    level: "pg",
    code: "MBA",
    degreeOf: "Master of",
    title: "Business Administration",
    image: `${IMG}/ChatGPT-Image-Jun-6-2026-01_04_25-PM.webp`,
    duration: "2 Years · 4 Semesters",
    semesterFee: 24250,
    totalFee: 97000,
  },
  {
    id: "mca",
    level: "pg",
    code: "MCA",
    degreeOf: "Master of",
    title: "Computer Applications",
    image: `${IMG}/ChatGPT-Image-Jun-6-2026-01_11_44-PM.webp`,
    duration: "2 Years · 4 Semesters",
    semesterFee: 21500,
    totalFee: 86000,
  },
  {
    id: "bba",
    level: "ug",
    code: "BBA",
    degreeOf: "Bachelor of",
    title: "Business Administration",
    image: `${IMG}/ChatGPT-Image-Jun-6-2026-01_39_53-PM.webp`,
    duration: "3 Years · 6 Semesters",
    semesterFee: 14750,
    totalFee: 88500,
  },
  {
    id: "bca",
    level: "ug",
    code: "BCA",
    degreeOf: "Bachelor of",
    title: "Computer Applications",
    image: `${IMG}/ChatGPT-Image-Jun-6-2026-01_33_54-PM.webp`,
    duration: "3 Years · 6 Semesters",
    semesterFee: 14750,
    totalFee: 88500,
  },
  {
    id: "bcom",
    level: "ug",
    code: "B.Com",
    degreeOf: "Bachelor of",
    title: "Commerce (Hons.)",
    image: `${IMG}/ChatGPT-Image-Jun-6-2026-01_47_04-PM.webp`,
    duration: "3 Years · 6 Semesters",
    semesterFee: 10000,
    totalFee: 60000,
  },
];

/* ───────────────────────── Admission process ───────────────────────── */

/** Steps as on gla.ecampusapp.com — rendered with the shared admission timeline */
export const GLA_ADMISSION_STEPS = [
  { title: "Submit Application", description: "Begin your journey by filling out the online application form." },
  { title: "Document Verification", description: "Submit the required academic documents for quick verification." },
  { title: "Fee Payment", description: "Pay the programme fee securely through the online portal." },
  { title: "Welcome Onboard", description: "Receive your admission confirmation after successful verification." },
  { title: "Start Learning", description: "Get LMS access and begin your journey with GLA University." },
];

/* ───────────────────────── Fee structure data ───────────────────────── */

/**
 * GLA Online fees in the shape the shared fee section (LpMbaFeeStructure) uses:
 * one entry per programme, cards show total / yearly / semester-wise fee.
 */
const FEE_ORDER = ["bba", "bca", "bcom", "mba", "mca"];

export const GLA_FEE_PLANS: MbaFeePlan[] = FEE_ORDER.flatMap((id) => GLA_PROGRAMS.filter((p) => p.id === id)).map(
  (p) => {
    const years = p.level === "pg" ? 2 : 3;
    const semesters = years * 2;
    const total = { effective: p.totalFee, effectiveLabel: "Total programme fee" };
    return {
      id: p.id,
      slug: p.id,
      code: p.code,
      label: `${p.code} · ${p.degreeOf} ${p.title}`,
      name: `Online ${p.code} · ${p.degreeOf} ${p.title}`,
      location: "GLA University, Mathura",
      tabNote: p.duration,
      duration: p.duration,
      oneTime: { price: p.totalFee, note: `Complete ${years}-year programme`, ...total },
      annual: { price: p.totalFee / years, per: "/year", note: `${years} years · 2 semesters each`, ...total },
      semester: { price: p.semesterFee, per: "/semester", note: `${semesters} semesters in total`, ...total },
      emi: "EMI option available",
      source: "https://gla.ecampusapp.com/",
    };
  },
);

/**
 * Course dropdown options for every form on the GLA page: the programmes in the fee section, in the same order.
 * Values use the CRM's course names (same as DEFAULT_FORM_COURSES): "B.Com" → "BCOM".
 */
export const GLA_FORM_COURSES = GLA_FEE_PLANS.map((p) => (p.code ?? p.id).replace(/\./g, "").toUpperCase());

/** Hero sentence under the heading; `courses` is the readable list of exactly the form's courses */
export const glaHeroIntro = (courses: string) =>
  `Explore ${courses} through online study. Compare the right level, course content, tuition and admission requirements for your goals, with guidance to help you take the next step.`;

export const GLA_FEE_CARD_TITLES = {
  oneTime: "Total Programme Fee",
  annual: "Yearly Fee",
  semester: "Per Semester Fee",
};

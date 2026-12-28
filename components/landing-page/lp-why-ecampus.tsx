import React from "react";
import {
  ArrowRight,
  BadgeIndianRupee,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarCheck2,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  Headphones,
  Scale,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import { DBA_UNIVERSITIES } from "@/data/dba-universities";
import { AnimatedCounter } from "./animated-counter";
import { MBA_SPECIALISATIONS } from "./landing-page-mba-extras";
import { LpHeading, LpReveal, LpSection } from "./lp-ui";
import { SMU_LP } from "./smu-online-data";
import { MUJ_LP } from "./muj-online-data";
import { DYPATIL_LP } from "./dypatil-online-data";
import { SHOOLINI_LP } from "./shoolini-online-data";
import { GradCapIcon } from "./lp-brand-icons";
import { LPU_LP, LPU_PROGRAMS } from "./university-pages/lpu/lpu-data";
import { AMITY_LP, AMITY_PROGRAMS } from "./university-pages/amity/amity-data";
import { ATLAS_LP, ATLAS_PROGRAMS } from "./university-pages/atlas/atlas-data";

// "Why eCampus" — same layout on the MBA and DBA landing pages, programme-specific copy.
// Neutral (white / slate) surface; colour comes from soft per-card accents, red is used only for the main CTA.

type Accent = "blue" | "emerald" | "amber" | "violet" | "sky" | "rose";

/** Static class strings per accent (kept whole so Tailwind picks them up) */
const ACCENTS: Record<Accent, { chip: string; line: string; glow: string }> = {
  blue: { chip: "bg-blue-50 text-blue-600 ring-blue-100", line: "from-blue-500 to-blue-300", glow: "group-hover:shadow-[0_22px_44px_-28px_rgba(37,99,235,0.55)]" },
  emerald: { chip: "bg-emerald-50 text-emerald-600 ring-emerald-100", line: "from-emerald-500 to-emerald-300", glow: "group-hover:shadow-[0_22px_44px_-28px_rgba(5,150,105,0.55)]" },
  amber: { chip: "bg-amber-50 text-amber-600 ring-amber-100", line: "from-amber-500 to-amber-300", glow: "group-hover:shadow-[0_22px_44px_-28px_rgba(217,119,6,0.55)]" },
  violet: { chip: "bg-violet-50 text-violet-600 ring-violet-100", line: "from-violet-500 to-violet-300", glow: "group-hover:shadow-[0_22px_44px_-28px_rgba(124,58,237,0.55)]" },
  sky: { chip: "bg-sky-50 text-sky-600 ring-sky-100", line: "from-sky-500 to-sky-300", glow: "group-hover:shadow-[0_22px_44px_-28px_rgba(2,132,199,0.55)]" },
  rose: { chip: "bg-rose-50 text-rose-600 ring-rose-100", line: "from-rose-500 to-rose-300", glow: "group-hover:shadow-[0_22px_44px_-28px_rgb(var(--c-rose-600)/0.5)]" },
};

interface WhyEcampusCopy {
  /** Small label above the heading (default "The eCampus Advantage") */
  eyebrow?: string;
  /** Keep each card's text to one line (cut with "…" if it doesn't fit) */
  oneLineText?: boolean;
  heading: string;
  /** Shorter heading for phones & tablets, where the full one would be cut with "…" */
  mobileHeading?: string;
  description: string;
  stats: { end: number; prefix?: string; suffix?: string; label: string }[];
  benefits: { icon: LucideIcon; accent: Accent; title: string; text: string }[];
  ctaTitle: string;
  ctaPoints: string[];
  cta: string;
}

type ProgramKey = "dba" | "mba" | "gla" | "cu" | "vgu" | "smu" | "muj" | "dypatil" | "shoolini" | "lpu" | "amity" | "atlas";

function singleUniversityCopy(name: string, count: number): WhyEcampusCopy {
  return {
    eyebrow: "The eCampus Edu Advantage",
    oneLineText: true,
    heading: `Why Choose ${name} with *eCampus Edu*?`,
    mobileHeading: "Why Choose *eCampus Edu*?",
    description: `Compare, choose and apply to the right ${name} online programme, with expert help at every step.`,
    stats: [
      { end: count, label: "Online UG & PG programmes" },
      { end: 0, prefix: "₹", label: "Counselling fee" },
      { end: 100, suffix: "%", label: "Online, study from anywhere" },
      { end: 1, suffix: ":1", label: "Personal application support" },
    ],
    benefits: [
      { icon: Scale, accent: "blue", title: "Compare Programmes Side by Side", text: "Review courses, fees and eligibility in one place." },
      { icon: Headphones, accent: "emerald", title: "Free Expert Counselling", text: "Get help choosing a programme that fits your goals." },
      { icon: FileCheck2, accent: "amber", title: "Guided Admission", text: "Get support with documents and application steps." },
      { icon: CalendarCheck2, accent: "violet", title: "Flexible Payment Guidance", text: "Understand the available fee and instalment options." },
      { icon: BriefcaseBusiness, accent: "sky", title: "Career Support", text: "Learn about career guidance and university support." },
      { icon: GraduationCap, accent: "rose", title: "Support Through Enrolment", text: "Get help from programme selection through admission." },
    ],
    ctaTitle: `Not sure which ${name} programme is right for you?`,
    ctaPoints: ["Free programme guidance", "Eligibility check", "No obligation"],
    cta: "Talk to a Programme Expert",
  };
}

/** Same copy for names that already end in "Online" ("LPU Online programme", not "LPU Online online programme") */
function brandCopy(name: string, count: number): WhyEcampusCopy {
  return {
    ...singleUniversityCopy(name, count),
    description: `Compare, choose and apply to the right ${name} programme, with expert help at every step.`,
  };
}

const COPY: Partial<Record<ProgramKey, WhyEcampusCopy>> = {
  dba: {
    heading: "Why Pursue Your DBA with *eCampus*?",
    description: "More than an admission desk. We stay with you from choosing a university to the day you become 'Dr.'",
    stats: [
      { end: DBA_UNIVERSITIES.length, label: "Accredited global universities" },
      { end: 20, prefix: "Upto ", suffix: "%", label: "eCampus fee waiver" },
      { end: 10, prefix: "₹", suffix: "K*", label: "Scholarship on enrolment" },
      { end: 100, suffix: "%", label: "Online, study while you work" },
    ],
    benefits: [
      { icon: UserRoundCheck, accent: "blue", title: "Free 1:1 DBA Counselling", text: "Senior counsellors match your experience and goals to the right university and specialisation." },
      { icon: ShieldCheck, accent: "emerald", title: "Only Accredited Universities", text: "Every partner university is vetted for global accreditation and WES / ECE recognition." },
      { icon: BadgeIndianRupee, accent: "amber", title: "Exclusive Fee Waiver", text: "Get up to 20% eCampus waiver plus scholarships you won't find when applying directly." },
      { icon: FileCheck2, accent: "violet", title: "Hassle-free Admission", text: "We help with your documents, SOP and application so you can enrol without the paperwork stress." },
      { icon: BookOpenCheck, accent: "sky", title: "Research & Thesis Guidance", text: "Support with topic selection, research proposal and mentor connect through your dissertation." },
      { icon: CalendarCheck2, accent: "rose", title: "Easy Monthly Payments", text: "Spread your fee into simple monthly instalments, so cost never delays your doctorate." },
    ],
    ctaTitle: "Not sure which DBA is right for you?",
    ctaPoints: ["Free profile evaluation", "University shortlist in 24 hrs", "No obligation"],
    cta: "Talk to a DBA Expert",
  },
  mba: {
    heading: "Why Choose *eCampus*?",
    description: "Compare, choose and enrol in the right UGC-entitled Online MBA, with expert help at every step.",
    stats: [
      { end: MBA_SPECIALISATIONS.length, suffix: "+", label: "MBA specialisations" },
      { end: 10, prefix: "Upto ", suffix: "%", label: "eCampus fee waiver" },
      { end: 10, prefix: "₹", suffix: "K*", label: "Scholarship on enrolment" },
      { end: 100, suffix: "%", label: "Online, UGC-entitled degree" },
    ],
    benefits: [
      { icon: Scale, accent: "blue", title: "Compare Universities Side by Side", text: "See fees, specialisations and approvals of top UGC-entitled universities in one place." },
      { icon: Headphones, accent: "emerald", title: "Free Expert Counselling", text: "MBA counsellors help you pick the specialisation and university that fit your career plan." },
      { icon: BadgeIndianRupee, accent: "amber", title: "Scholarships & Fee Waiver", text: "Unlock up to 10% eCampus waiver and scholarships on your Online MBA fee." },
      { icon: BriefcaseBusiness, accent: "violet", title: "Placement & Career Support", text: "Resume building, mock interviews and access to the universities' placement drives." },
      { icon: CalendarCheck2, accent: "sky", title: "Easy EMI Options", text: "Pay in simple monthly instalments and keep your savings intact while you study." },
      { icon: GraduationCap, accent: "rose", title: "Support Till You Graduate", text: "A dedicated student-success team for exams, LMS access and queries, from admission to degree." },
    ],
    ctaTitle: "Confused between universities or specialisations?",
    ctaPoints: ["Free career counselling", "Personalised shortlist", "No obligation"],
    cta: "Talk to an MBA Expert",
  },
  gla: {
    eyebrow: "The eCampus Edu Advantage",
    oneLineText: true,
    heading: "Why Choose GLA Online with *eCampus Edu*?",
    mobileHeading: "Why Choose *eCampus Edu*?",
    description: "Compare, choose and enrol in the right GLA University Online programme, with expert help at every step.",
    stats: [
      { end: 5, label: "Online UG & PG programmes" },
      { end: 10, prefix: "₹", suffix: "K", label: "Semester fee starts at" },
      { end: 0, prefix: "₹", label: "Counselling fee" },
      { end: 100, suffix: "%", label: "Online, study from anywhere" },
    ],
    benefits: [
      { icon: Scale, accent: "blue", title: "Compare Programmes Side by Side", text: "All fees & durations in one place." },
      { icon: Headphones, accent: "emerald", title: "Free Expert Counselling", text: "Find the right programme for you." },
      { icon: FileCheck2, accent: "amber", title: "Hassle-free Admission", text: "Guided documents & application." },
      { icon: CalendarCheck2, accent: "violet", title: "Easy EMI Options", text: "Pay in easy monthly instalments." },
      { icon: BriefcaseBusiness, accent: "sky", title: "Placement & Career Support", text: "Resume & interview prep support." },
      { icon: GraduationCap, accent: "rose", title: "Support Till You Graduate", text: "Help from admission to degree." },
    ],
    ctaTitle: "Not sure which GLA Online programme is right for you?",
    ctaPoints: ["Free career counselling", "Eligibility check"],
    cta: "Talk to a GLA Expert",
  },
  cu: {
    eyebrow: "The eCampus Edu Advantage",
    oneLineText: true,
    heading: "Why Choose CU Online with *eCampus Edu*?",
    mobileHeading: "Why Choose *eCampus Edu*?",
    description: "Compare, choose and enrol in the right Chandigarh University Online programme, with expert help at every step.",
    stats: [
      { end: 10, label: "Online UG & PG programmes" },
      { end: 16, label: "Fee plans to compare" },
      { end: 0, prefix: "₹", label: "Counselling fee" },
      { end: 100, suffix: "%", label: "Online, study from anywhere" },
    ],
    benefits: [
      { icon: Scale, accent: "blue", title: "Compare Programmes Side by Side", text: "All fees & durations in one place." },
      { icon: Headphones, accent: "emerald", title: "Free Expert Counselling", text: "Find the right programme for you." },
      { icon: FileCheck2, accent: "amber", title: "Hassle-free Admission", text: "Guided documents & application." },
      { icon: CalendarCheck2, accent: "violet", title: "Easy EMI Options", text: "Pay in easy monthly instalments." },
      { icon: BriefcaseBusiness, accent: "sky", title: "Placement & Career Support", text: "Access to 400+ hiring partners." },
      { icon: GraduationCap, accent: "rose", title: "Support Till You Graduate", text: "Help from admission to degree." },
    ],
    ctaTitle: "Not sure which CU Online programme is right for you?",
    ctaPoints: ["Free career counselling", "Eligibility check"],
    cta: "Talk to a CU Expert",
  },
  vgu: {
    eyebrow: "The eCampus Edu Advantage",
    oneLineText: true,
    heading: "Why Choose VGU Online with *eCampus Edu*?",
    mobileHeading: "Why Choose *eCampus Edu*?",
    description: "Compare, choose and enrol in the right Vivekananda Global University Online programme, with expert help at every step.",
    stats: [
      { end: 9, label: "Online UG & PG programmes" },
      { end: 12, prefix: "₹", suffix: "K", label: "Semester fee starts at" },
      { end: 0, prefix: "₹", label: "Counselling fee" },
      { end: 100, suffix: "%", label: "Online, study from anywhere" },
    ],
    benefits: [
      { icon: Scale, accent: "blue", title: "Compare Programmes Side by Side", text: "All fees & durations in one place." },
      { icon: Headphones, accent: "emerald", title: "Free Expert Counselling", text: "Find the right programme for you." },
      { icon: FileCheck2, accent: "amber", title: "Hassle-free Admission", text: "Guided documents & application." },
      { icon: BadgeIndianRupee, accent: "violet", title: "Scholarships & Easy EMI", text: "Scholarships plus no-cost EMI." },
      { icon: BriefcaseBusiness, accent: "sky", title: "Placement & Career Support", text: "Resume & interview prep support." },
      { icon: GraduationCap, accent: "rose", title: "Support Till You Graduate", text: "Help from admission to degree." },
    ],
    ctaTitle: "Not sure which VGU Online programme is right for you?",
    ctaPoints: ["Free career counselling", "Eligibility check"],
    cta: "Talk to a VGU Expert",
  },
  smu: singleUniversityCopy(SMU_LP.shortName, SMU_LP.programs.length),
  muj: singleUniversityCopy(MUJ_LP.shortName, MUJ_LP.programs.length),
  dypatil: singleUniversityCopy(DYPATIL_LP.shortName, DYPATIL_LP.programs.length),
  shoolini: singleUniversityCopy(SHOOLINI_LP.shortName, SHOOLINI_LP.programs.length),
  lpu: brandCopy(LPU_LP.shortName, LPU_PROGRAMS.filter((p) => p.level !== "diploma").length),
  amity: brandCopy(AMITY_LP.shortName, AMITY_PROGRAMS.length),
  atlas: brandCopy(ATLAS_LP.shortName, ATLAS_PROGRAMS.filter((p) => p.type === "degree").length),
};

const WHY_CSS = `
  @keyframes lp-why-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
  @keyframes lp-why-sheen { from { transform: translateX(-100%) } to { transform: translateX(100%) } }
  .lp-why-card:hover .lp-why-icon { animation: lp-why-float 1.6s ease-in-out infinite; }
  .lp-why-cta-sheen { animation: lp-why-sheen 6s linear infinite; }
  @media (prefers-reduced-motion: reduce) { .lp-why-card:hover .lp-why-icon, .lp-why-cta-sheen { animation: none; } }
`;

const UNIVERSITY_STYLED = new Set<ProgramKey>(["smu", "muj", "dypatil", "shoolini", "lpu", "amity", "atlas"]);

export function LpWhyEcampus({ program }: { program: ProgramKey }) {
  const c = COPY[program] ?? COPY.mba!;

  return (
    <LpSection className="overflow-hidden">
      <style>{WHY_CSS}</style>

      {/* Faint grid backdrop, fading out towards the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_75%)]"
      />

      <div className="relative">
        <LpHeading
          eyebrow={
            <>
              {/* SMU / MUJ / D. Y. Patil / Shoolini: the solid cap from their sites instead of the sparkle */}
              {UNIVERSITY_STYLED.has(program) ? <GradCapIcon className="h-3.5 w-4" /> : <Sparkles className="h-3.5 w-3.5" />}{" "}
              {c.eyebrow ?? "The eCampus Advantage"}
            </>
          }
          heading={c.heading}
          mobileHeading={c.mobileHeading}
          description={c.description}
        />

        {/* Stats strip */}
        <LpReveal>
          <dl className="mx-auto mb-6 grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_36px_-28px_rgba(15,23,42,0.45)] sm:mb-8 lg:grid-cols-4">
            {c.stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse justify-end px-4 py-4 text-center sm:py-5 ${i % 2 === 1 ? "border-l border-slate-100" : ""} ${i > 1 ? "border-t border-slate-100 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <dt className="mt-1.5 text-[11.5px] font-semibold text-slate-500 sm:text-xs">{s.label}</dt>
                <dd className="text-[24px] font-black leading-none tracking-tight text-slate-900 sm:text-[28px]">
                  <AnimatedCounter end={s.end} prefix={s.prefix} suffix={s.suffix} duration={1600} />
                </dd>
              </div>
            ))}
          </dl>
        </LpReveal>

        {/* Benefit cards */}
        {/* grid-cols-1 (minmax(0,1fr)): one-line titles are cut with "…" instead of widening the cards past the screen */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {c.benefits.map(({ icon: Icon, accent, title, text }, i) => {
            const a = ACCENTS[accent];
            return (
              <LpReveal key={title} delay={i * 0.06}>
                <div
                  className={`lp-why-card group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 sm:flex-col sm:items-stretch sm:gap-0 sm:p-6 ${a.glow}`}
                >
                  {/* accent line grows in on hover */}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 ease-out group-hover:scale-x-100 ${a.line}`}
                  />
                  {/* Phones: the number sits in the card's corner; sm+: beside the icon */}
                  <span className="absolute right-4 top-4 text-xs font-bold tabular-nums text-slate-300 transition-colors duration-300 group-hover:text-slate-400 sm:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex shrink-0 items-start justify-between">
                    <span className={`lp-why-icon flex h-11 w-11 items-center justify-center rounded-xl ring-1 sm:h-12 sm:w-12 ${a.chip}`}>
                      <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={2} />
                    </span>
                    <span className="hidden text-xs font-bold tabular-nums text-slate-300 transition-colors duration-300 group-hover:text-slate-400 sm:inline">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className={`pr-6 text-[15.5px] font-bold leading-snug text-slate-900 sm:mt-4 sm:pr-0 sm:text-base ${c.oneLineText ? "truncate" : ""}`}>{title}</h3>
                    <p className={`mt-1 text-[13.5px] leading-relaxed text-slate-600 sm:mt-1.5 ${c.oneLineText ? "truncate" : ""}`}>{text}</p>
                  </div>
                </div>
              </LpReveal>
            );
          })}
        </div>

        {/* CTA bar — dark, with the only red element of the section */}
        <LpReveal delay={0.1}>
          <div className="relative mt-6 overflow-hidden rounded-2xl bg-slate-900 px-5 py-5 sm:mt-8 sm:px-8 sm:py-6">
            <span aria-hidden className="lp-why-cta-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
            <div className="relative flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-base font-bold text-white sm:text-lg">{c.ctaTitle}</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                  {c.ctaPoints.map((p) => (
                    <li key={p} className="flex items-center gap-1.5 text-[13px] font-medium text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <ApplyNowButton className="group/btn inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgb(var(--c-red-600)/0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 active:translate-y-0 sm:text-[15px] md:w-auto">
                {c.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </ApplyNowButton>
            </div>
          </div>
        </LpReveal>
      </div>
    </LpSection>
  );
}

export default LpWhyEcampus;

"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Check,
  GraduationCap,
  Handshake,
  Landmark,
  MonitorPlay,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import { AnimatedCounter } from "./animated-counter";
import HighlightedTitle from "./highlighted-title";
import { LogoMarquee, LpHeading, LpReveal, LpSection } from "./lp-ui";
import { GLA_PROGRAMS, type GlaProgram, type GlaLevel as Level } from "./gla-online-data";

// Sections for the /lp/gla-online landing page (programmes, numbers, rankings).
// Data lives in gla-online-data.ts so the server-rendered template can read it too.

const inr = new Intl.NumberFormat("en-IN");

const TABS: { id: Level; label: string; short: string }[] = [
  { id: "pg", label: "Postgraduate (PG)", short: "PG" },
  { id: "ug", label: "Undergraduate (UG)", short: "UG" },
];

/* ───────────────────────── Programmes ───────────────────────── */

function ProgramCard({ p, index }: { p: GlaProgram; index: number }) {
  return (
    <LpReveal
      delay={index * 0.07}
      distance={10}
      className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
    >
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_36px_-22px_rgba(15,23,42,0.35)]">
        <div className="relative h-48 overflow-hidden bg-slate-100 sm:h-52">
          <Image
            src={p.image}
            alt={`${p.degreeOf} ${p.title}, GLA University Online`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
            quality={60}
            className="object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
          <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-bold tracking-wide text-slate-800">
            {p.code}
          </span>
          <div className="absolute inset-x-4 bottom-3.5">
            <p className="text-[12px] font-semibold text-amber-300">{p.degreeOf}</p>
            <h3 className="text-[17px] font-bold leading-tight text-white">{p.title}</h3>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <dl className="flex items-center gap-4 text-left">
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">Duration</dt>
              <dd className="text-[13.5px] font-bold text-slate-800">{p.duration.split(" · ")[0]}</dd>
            </div>
            <span aria-hidden className="h-7 w-px bg-slate-200" />
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">Total Fee</dt>
              <dd className="text-[13.5px] font-bold text-slate-800">₹{inr.format(p.totalFee)}</dd>
            </div>
          </dl>
          <ApplyNowButton
            className="group/btn inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 text-[13px] font-bold text-red-700 transition-colors duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white"
          >
            Apply
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </ApplyNowButton>
        </div>
      </article>
    </LpReveal>
  );
}

export function GlaPrograms() {
  const [level, setLevel] = useState<Level>("pg");
  const baseId = useId();
  const list = GLA_PROGRAMS.filter((p) => p.level === level);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = level === "pg" ? "ug" : "pg";
    setLevel(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <LpSection>
      <LpHeading
        heading="GLA Online *UG & PG Programs*"
        description="There's a path for everyone. Explore yours."
        descriptionClassName="text-[clamp(13px,3.2vw,15px)]"
      />

      <div
        role="tablist"
        aria-label="Programme level"
        onKeyDown={onKeyDown}
        className="mx-auto mb-7 flex w-fit items-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1 sm:mb-8"
      >
        {TABS.map((t) => {
          const active = t.id === level;
          const count = GLA_PROGRAMS.filter((p) => p.level === t.id).length;
          return (
            <button
              key={t.id}
              id={`${baseId}-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${baseId}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => setLevel(t.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-red-300 sm:px-6 ${
                active ? "bg-white text-slate-900 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.18)]" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <span className="sm:hidden">{t.short}</span>
              <span className="hidden sm:inline">{t.label}</span>
              <span
                className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                  active ? "bg-red-600 text-white" : "bg-slate-200 text-slate-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${level}`}
        key={level}
        className="mx-auto flex max-w-6xl flex-wrap justify-center gap-5"
      >
        {list.map((p, i) => (
          <ProgramCard key={p.id} p={p} index={i} />
        ))}
      </div>
    </LpSection>
  );
}

/* ───────────────────────── About GLA Online ───────────────────────── */

const CAMPUS_IMG = "https://gla.ecampusapp.com/wp-content/uploads/2025/12/h-about.jpg";

/** GLA's own green, as on gla.ecampusapp.com's "About GLA Online" section */
const GLA_GREEN = "#0a6505";

/** Solid icons as on gla.ecampusapp.com (Font Awesome Free, CC BY 4.0) */
const ABOUT_POINTS: { text: string; viewBox: string; path: string }[] = [
  {
    text: "UGC-recognized Courses from GLA University, a NAAC A++ accredited university.",
    viewBox: "0 0 640 512",
    path: "M622.34 153.2L343.4 67.5c-15.2-4.67-31.6-4.67-46.79 0L17.66 153.2c-23.54 7.23-23.54 38.36 0 45.59l48.63 14.94c-10.67 13.19-17.23 29.28-17.88 46.9C38.78 266.15 32 276.11 32 288c0 10.78 5.68 19.85 13.86 25.65L20.33 428.53C18.11 438.52 25.71 448 35.94 448h56.11c10.24 0 17.84-9.48 15.62-19.47L82.14 313.65C90.32 307.85 96 298.78 96 288c0-11.57-6.47-21.25-15.66-26.87.76-15.02 8.44-28.3 20.69-36.72L296.6 284.5c9.06 2.78 26.44 6.25 46.79 0l278.95-85.7c23.55-7.24 23.55-38.36 0-45.6zM352.79 315.09c-28.53 8.76-52.84 3.92-65.59 0l-145.02-44.55L128 384c0 35.35 85.96 64 192 64s192-28.65 192-64l-14.18-113.47-145.03 44.56z",
  },
  {
    text: "Offers equal credibility and career prospects as on-campus programs.",
    viewBox: "0 0 640 512",
    path: "M434.7 64h-85.9c-8 0-15.7 3-21.6 8.4l-98.3 90c-.1.1-.2.3-.3.4-16.6 15.6-16.3 40.5-2.1 56 12.7 13.9 39.4 17.6 56.1 2.7.1-.1.3-.1.4-.2l79.9-73.2c6.5-5.9 16.7-5.5 22.6 1 6 6.5 5.5 16.6-1 22.6l-26.1 23.9L504 313.8c2.9 2.4 5.5 5 7.9 7.7V128l-54.6-54.6c-5.9-6-14.1-9.4-22.6-9.4zM544 128.2v223.9c0 17.7 14.3 32 32 32h64V128.2h-96zm48 223.9c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zM0 384h64c17.7 0 32-14.3 32-32V128.2H0V384zm48-63.9c8.8 0 16 7.2 16 16s-7.2 16-16 16-16-7.2-16-16c0-8.9 7.2-16 16-16zm435.9 18.6L334.6 217.5l-30 27.5c-29.7 27.1-75.2 24.5-101.7-4.4-26.9-29.4-24.8-74.9 4.4-101.7L289.1 64h-83.8c-8.5 0-16.6 3.4-22.6 9.4L128 128v223.9h18.3l90.5 81.9c27.4 22.3 67.7 18.1 90-9.3l.2-.2 17.9 15.5c15.9 13 39.4 10.5 52.3-5.4l31.4-38.6 5.4 4.4c13.7 11.1 33.9 9.1 45-4.7l9.5-11.7c11.2-13.8 9.1-33.9-4.6-45.1z",
  },
  {
    text: "Scholarships available for meritorious students, defense personnel, government employees, and differently-abled learners.",
    viewBox: "0 0 384 512",
    path: "M97.12 362.63c-8.69-8.69-4.16-6.24-25.12-11.85-9.51-2.55-17.87-7.45-25.43-13.32L1.2 448.7c-4.39 10.77 3.81 22.47 15.43 22.03l52.69-2.01L105.56 507c8 8.44 22.04 5.81 26.43-4.96l52.05-127.62c-10.84 6.04-22.87 9.58-35.31 9.58-19.5 0-37.82-7.59-51.61-21.37zM382.8 448.7l-45.37-111.24c-7.56 5.88-15.92 10.77-25.43 13.32-21.07 5.64-16.45 3.18-25.12 11.85-13.79 13.78-32.12 21.37-51.62 21.37-12.44 0-24.47-3.55-35.31-9.58L252 502.04c4.39 10.77 18.44 13.4 26.43 4.96l36.25-38.28 52.69 2.01c11.62.44 19.82-11.27 15.43-22.03zM263 340c15.28-15.55 17.03-14.21 38.79-20.14 13.89-3.79 24.75-14.84 28.47-28.98 7.48-28.4 5.54-24.97 25.95-45.75 10.17-10.35 14.14-25.44 10.42-39.58-7.47-28.38-7.48-24.42 0-52.83 3.72-14.14-.25-29.23-10.42-39.58-20.41-20.78-18.47-17.36-25.95-45.75-3.72-14.14-14.58-25.19-28.47-28.98-27.88-7.61-24.52-5.62-44.95-26.41-10.17-10.35-25-14.4-38.89-10.61-27.87 7.6-23.98 7.61-51.9 0-13.89-3.79-28.72.25-38.89 10.61-20.41 20.78-17.05 18.8-44.94 26.41-13.89 3.79-24.75 14.84-28.47 28.98-7.47 28.39-5.54 24.97-25.95 45.75-10.17 10.35-14.15 25.44-10.42 39.58 7.47 28.36 7.48 24.4 0 52.82-3.72 14.14.25 29.23 10.42 39.59 20.41 20.78 18.47 17.35 25.95 45.75 3.72 14.14 14.58 25.19 28.47 28.98C104.6 325.96 106.27 325 121 340c13.23 13.47 33.84 15.88 49.74 5.82a39.676 39.676 0 0 1 42.53 0c15.89 10.06 36.5 7.65 49.73-5.82zM97.66 175.96c0-53.03 42.24-96.02 94.34-96.02s94.34 42.99 94.34 96.02-42.24 96.02-94.34 96.02-94.34-42.99-94.34-96.02z",
  },
  {
    text: "Extensive placement support including resume building, interview coaching, and job drives.",
    viewBox: "0 0 384 512",
    path: "M336 64h-80c0-35.3-28.7-64-64-64s-64 28.7-64 64H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48zM96 424c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm0-96c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm0-96c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm96-192c13.3 0 24 10.7 24 24s-10.7 24-24 24-24-10.7-24-24 10.7-24 24-24zm128 368c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16zm0-96c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16zm0-96c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16z",
  },
  {
    text: "Access to a global alumni network for professional growth and networking.",
    viewBox: "0 0 576 512",
    path: "M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z",
  },
];

/** "About GLA Online", laid out as on gla.ecampusapp.com: intro text, five points and the campus photo */
export function GlaAbout() {
  return (
    <LpSection>
      <div className="mx-auto max-w-6xl text-slate-700">
        <LpReveal className="text-center">
          <h2 className="relative inline-block whitespace-nowrap pb-2 text-[clamp(20px,5vw,22px)] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            <span style={{ color: GLA_GREEN }}>About</span> GLA Online
            <span aria-hidden className="absolute inset-x-0.5 bottom-0 h-[1.5px]" style={{ backgroundColor: GLA_GREEN }} />
          </h2>
        </LpReveal>

        <LpReveal delay={0.05}>
          <p className="mt-4 text-[15px] leading-[1.65] sm:mt-5 sm:text-base">
            GLA University Online offers flexible, UGC-entitled online degree programs designed for modern learners.
            With industry-aligned curriculum, expert faculty, live and recorded classes, and strong academic support, it
            enables students and working professionals to upskill, earn recognized qualifications, and advance their
            careers from anywhere.
          </p>
        </LpReveal>

        <div className="mt-7 grid gap-7 sm:mt-10 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          <ul className="flex flex-col gap-4 sm:gap-5">
            {ABOUT_POINTS.map(({ text, viewBox, path }, i) => (
              <LpReveal key={text} delay={0.05 * i} distance={10}>
                <li className="flex items-start gap-[15px]">
                  <span className="flex h-[30px] w-[35px] shrink-0 items-center justify-center">
                    <svg aria-hidden viewBox={viewBox} className="h-full w-full" style={{ fill: GLA_GREEN }}>
                      <path d={path} />
                    </svg>
                  </span>
                  <p className="text-[15px] leading-[1.65] sm:text-base">{text}</p>
                </li>
              </LpReveal>
            ))}
          </ul>

          {/* Desktop: the photo is exactly as tall as the points beside it (rounded like the GLA site) */}
          <LpReveal delay={0.1} className="lg:h-full">
            <div className="relative aspect-[5/3] w-full overflow-hidden rounded-[10px] bg-slate-100 lg:aspect-auto lg:h-full lg:min-h-[300px]">
              <Image
                src={CAMPUS_IMG}
                alt="GLA University campus, Mathura"
                fill
                sizes="(max-width: 1024px) 92vw, 600px"
                quality={70}
                className="object-cover"
              />
            </div>
          </LpReveal>
        </div>
      </div>
    </LpSection>
  );
}

/* ───────────────────────── Numbers that matter ───────────────────────── */

const NUMBERS: { end: number; suffix: string; label: string; icon: LucideIcon }[] = [
  { end: 28, suffix: "+", label: "Years of Legacy", icon: Landmark },
  { end: 46, suffix: "K+", label: "Alumni", icon: GraduationCap },
  { end: 3, suffix: "K+", label: "Recruiters", icon: BriefcaseBusiness },
  { end: 25, suffix: "K+", label: "Students Enrolled", icon: Users },
];

export function GlaNumbers() {
  return (
    <LpSection tone="muted">
      <LpReveal>
        <div className="relative isolate overflow-hidden rounded-3xl bg-slate-900">
          <Image
            src={CAMPUS_IMG}
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1216px"
            quality={55}
            className="-z-10 object-cover opacity-30"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-slate-950/55" />

          <div className="grid gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300">
                <span className="h-px w-6 bg-amber-300" /> GLA University, Mathura
              </p>
              <h2 className="mt-3 text-[24px] font-extrabold leading-tight tracking-tight text-white sm:text-[32px]">
                Where Learning Knows <span className="text-amber-300">No Boundaries</span>
              </h2>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-slate-300 sm:text-[15px]">
                Nearly three decades of academic legacy, now delivered online, so you can earn the same respected
                degree from wherever you are.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 lg:col-span-7">
              {NUMBERS.map(({ end, suffix, label, icon: Icon }) => (
                <div key={label} className="flex flex-col-reverse gap-1 bg-slate-950/40 p-4 backdrop-blur-sm sm:p-6">
                  <dt className="flex items-center gap-2 text-[12.5px] font-semibold text-slate-300 sm:text-sm">
                    <Icon className="h-4 w-4 shrink-0 text-amber-300" strokeWidth={2} />
                    {label}
                  </dt>
                  <dd className="text-[30px] font-extrabold leading-none tracking-tight text-white tabular-nums sm:text-[44px]">
                    <AnimatedCounter end={end} duration={1600} />
                    <span className="text-amber-300">{suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </LpReveal>
    </LpSection>
  );
}

/* ───────────────────────── Rankings & accreditations ───────────────────────── */

const ACC_IMG = "https://gla.ecampusapp.com/wp-content/uploads/2026/05";

/** Logos as on gla.ecampusapp.com */
const ACCREDITATIONS = [
  { name: "NIRF Ranked", logo: `${ACC_IMG}/NIRF-2.jpg.webp` },
  { name: "NAAC A+ Accredited", logo: `${ACC_IMG}/NAAC-A-3.jpg.webp` },
  { name: "UGC-DEB Approved", logo: `${ACC_IMG}/UGC-2.jpg-1.webp` },
  { name: "WES Approved", logo: `${ACC_IMG}/6855439e332531750418334.jpg` },
  { name: "IAU Member", logo: `${ACC_IMG}/685543710defd1750418289.jpg` },
  { name: "Times Higher Education", logo: `${ACC_IMG}/6855438d0a1131750418317.jpg` },
];

export function GlaRankings() {
  return (
    <LpSection>
      <LpHeading
        heading="Rankings & *Accreditations*"
        description="Recognised by India's regulators and leading global education bodies."
        descriptionClassName="text-[clamp(13px,3.2vw,15px)]"
      />
      {/* list doubled so the strip stays full on wide screens */}
      <LogoMarquee logos={[...ACCREDITATIONS, ...ACCREDITATIONS]} speed={34} showNames />
      <p className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" /> UGC-Entitled · NAAC A+ Accredited University
      </p>
    </LpSection>
  );
}

/* ───────────────────────── Placements & hiring partners ───────────────────────── */

/** Figures as on gla.ecampusapp.com ("100% Placement Assistance") */
const PLACEMENT_STATS: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "2,500+", label: "Placement assistance offered", icon: Handshake },
  { value: "20,000+", label: "Opportunities created", icon: TrendingUp },
  { value: "500+", label: "Hiring partners", icon: Building2 },
  { value: "1,000+", label: "Live session videos", icon: MonitorPlay },
];

const CAREER_SUPPORT = ["Resume Building", "Interview Preparation", "Skill Enhancement", "Job-ready Skills"];

/**
 * GLA page's recruiter section. Heading, description and logos come from the CMS
 * ("Placement Partners"); the placement figures and support tags are the GLA site's.
 */
export function GlaPlacements({
  logos,
  heading,
  description,
}: {
  logos: { logo: string; name?: string }[];
  heading?: string;
  description?: string;
}) {
  const valid = logos.filter((l) => l?.logo?.trim());
  if (valid.length === 0) return null;
  const title = heading?.trim() || "Top *Hiring Partners*";
  const text = description?.trim() || "Unlock your career potential with job-ready skills and expert placement assistance.";

  return (
    <LpSection tone="muted">
      {/* Own heading block: CMS headings can be long, so they wrap on phones (LpHeading keeps one line there) */}
      <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-700">
          <BadgeCheck className="h-3.5 w-3.5" /> 100% Placement Assistance
        </p>
        <h2 className="text-balance text-[22px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          <HighlightedTitle text={title} fallbackLastWord highlightClassName="text-red-600" />
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-pretty text-[13.5px] leading-relaxed text-slate-600 sm:text-base">
          <HighlightedTitle text={text} />
        </p>
      </div>

      <div className="mx-auto mb-6 grid max-w-5xl grid-cols-2 gap-3 sm:mb-8 sm:gap-4 lg:grid-cols-4">
        {PLACEMENT_STATS.map(({ value, label, icon: Icon }, i) => (
          <LpReveal key={label} delay={i * 0.05}>
            <div className="flex h-full flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors duration-300 hover:border-slate-300 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100 sm:h-12 sm:w-12">
                <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-[22px] font-extrabold leading-none tracking-tight text-slate-900 tabular-nums sm:text-[26px]">
                  {value}
                </p>
                <p className="mt-1.5 text-[12px] font-medium leading-snug text-slate-500 sm:text-[13px]">{label}</p>
              </div>
            </div>
          </LpReveal>
        ))}
      </div>

      <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">Leading Recruiters</p>
      <LogoMarquee logos={valid} speed={30} />

      <ul className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-2.5">
        {CAREER_SUPPORT.map((item) => (
          <li
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-700 sm:text-[13px]"
          >
            <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
            {item}
          </li>
        ))}
      </ul>
    </LpSection>
  );
}

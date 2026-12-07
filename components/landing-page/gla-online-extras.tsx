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

/* ───────────────────────── Numbers that matter ───────────────────────── */

const NUMBERS: { end: number; suffix: string; label: string; icon: LucideIcon }[] = [
  { end: 28, suffix: "+", label: "Years of Legacy", icon: Landmark },
  { end: 46, suffix: "K+", label: "Alumni", icon: GraduationCap },
  { end: 3, suffix: "K+", label: "Recruiters", icon: BriefcaseBusiness },
  { end: 25, suffix: "K+", label: "Students Enrolled", icon: Users },
];

const CAMPUS_IMG = "https://gla.ecampusapp.com/wp-content/uploads/2025/12/h-about.jpg";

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

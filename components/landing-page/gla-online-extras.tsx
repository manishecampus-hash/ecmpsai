"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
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
import { LpAbout, type LpAboutData } from "./lp-about";

// Sections for the /lp/gla-online landing page (programmes, numbers, rankings).
// Data lives in gla-online-data.ts so the server-rendered template can read it too.

const TABS: { id: Level; label: string }[] = [
  { id: "pg", label: "Postgraduate (PG)" },
  { id: "ug", label: "Undergraduate (UG)" },
];

/* ───────────────────────── Programmes ───────────────────────── */

/** Colours of the programmes section on gla.ecampusapp.com */
const GLA_SECTION_GREEN = "#186534";
const GLA_HEADING_YELLOW = "#FED517";

/** Full-image card as on gla.ecampusapp.com: photo, dark gradient, "Master of" + name, "+" box. Opens the Apply popup. */
function ProgramCard({ p, index }: { p: GlaProgram; index: number }) {
  return (
    <LpReveal
      delay={index * 0.07}
      distance={10}
      className="w-[78%] max-w-[350px] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[350px]"
    >
      <ApplyNowButton className="group relative block h-[300px] w-full overflow-hidden rounded-[18px] text-left outline-none focus-visible:ring-2 focus-visible:ring-[#f4c430] focus-visible:ring-offset-2 focus-visible:ring-offset-[#186534] sm:h-[320px]">
        <Image
          src={p.image}
          alt={`${p.degreeOf} ${p.title}, GLA University Online`}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 350px"
          quality={60}
          className="object-cover transition-transform duration-[400ms] ease-out group-hover:scale-110"
        />
        <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black/85 to-transparent p-5 pr-[70px] pt-16">
          <span className="block text-sm font-bold text-[#f4c430]">{p.degreeOf}</span>
          <span className="mt-1 block text-[15px] font-bold leading-snug text-white sm:text-base">{p.title}</span>
        </span>
        <span
          aria-hidden
          className="absolute bottom-5 right-5 flex h-[30px] w-[30px] items-center justify-center border border-white text-lg leading-none text-white transition-colors duration-300 group-hover:border-[#f4c430] group-hover:bg-[#f4c430] group-hover:text-black"
        >
          +
        </span>
      </ApplyNowButton>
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
    <section className="relative w-full scroll-mt-20" style={{ backgroundColor: GLA_SECTION_GREEN }}>
      <div className="mx-auto w-full max-w-7xl px-4 py-10 font-sans sm:px-6 sm:py-14 lg:px-8">
        <LpReveal className="mx-auto mb-6 max-w-4xl text-center sm:mb-8">
          {/* Phones: at most 2 lines; larger screens: 1 line (cut with "…" if it doesn't fit) */}
          <h2 className="line-clamp-2 pb-0.5 text-[clamp(22px,5.6vw,26px)] font-extrabold leading-tight tracking-tight text-white sm:line-clamp-1 sm:text-4xl">
            GLA Online <span style={{ color: GLA_HEADING_YELLOW }}>Undergraduate &amp; Postgraduate Programs</span>
          </h2>
          <p className="mt-3 line-clamp-2 text-[15px] text-white/95 sm:text-lg">There&rsquo;s a Path for Everyone, Explore Yours</p>
        </LpReveal>

        <div
          role="tablist"
          aria-label="Programme level"
          onKeyDown={onKeyDown}
          className="mb-2 flex items-center justify-center gap-3"
        >
          {TABS.map((t) => {
            const active = t.id === level;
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
                className={`whitespace-nowrap rounded-full border-2 border-[#f4c430] px-[18px] py-2 text-sm font-semibold outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white/70 sm:px-6 sm:py-2.5 sm:text-[15px] ${
                  active ? "bg-[#f4c430] text-black" : "bg-transparent text-white hover:bg-[#f4c430]/20 hover:text-[#f4c430]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${level}`}
          key={level}
          // Phones: one row that swipes sideways (next card peeks in); sm+: wrapped and centred
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-auto sm:max-w-6xl sm:flex-wrap sm:justify-center sm:gap-5 sm:overflow-visible sm:px-0"
        >
          {list.map((p, i) => (
            <ProgramCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── About GLA Online ───────────────────────── */

const CAMPUS_IMG = "https://gla.ecampusapp.com/wp-content/uploads/2025/12/h-about.jpg";

/** "About GLA Online", laid out as on gla.ecampusapp.com: intro text, five points and the campus photo */
const GLA_ABOUT: LpAboutData = {
  layout: "points",
  title: "GLA Online",
  paragraphs: [
    "GLA University Online offers flexible, UGC-entitled online degree programs designed for modern learners. With industry-aligned curriculum, expert faculty, live and recorded classes, and strong academic support, it enables students and working professionals to upskill, earn recognized qualifications, and advance their careers from anywhere.",
  ],
  points: [
    "UGC-recognized Courses from GLA University, a NAAC A++ accredited university.",
    "Offers equal credibility and career prospects as on-campus programs.",
    "Scholarships available for meritorious students, defense personnel, government employees, and differently-abled learners.",
    "Extensive placement support including resume building, interview coaching, and job drives.",
    "Access to a global alumni network for professional growth and networking.",
  ],
  image: CAMPUS_IMG,
  imageAlt: "GLA University campus, Mathura",
};

export function GlaAbout() {
  return <LpAbout data={GLA_ABOUT} />;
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

          {/* grid-cols-1 + min-w-0: the one-line heading is cut with "…" instead of pushing the column off-screen on phones */}
          <div className="grid grid-cols-1 gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300">
                <span className="h-px w-6 bg-amber-300" /> GLA University, Mathura
              </p>
              <h2 className="mt-3 truncate pb-0.5 text-[24px] font-extrabold leading-tight tracking-tight text-white sm:text-[32px]">
                Where Learning Knows <span className="text-amber-300">No Boundaries</span>
              </h2>
              <p className="mt-3 line-clamp-2 max-w-md text-[14px] leading-relaxed text-slate-300 sm:text-[15px]">
                Nearly three decades of academic legacy, now delivered online, so you can earn the same respected
                degree from wherever you are.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 lg:col-span-7">
              {NUMBERS.map(({ end, suffix, label, icon: Icon }) => (
                // Number first, label under it; content starts at the top so all four numbers line up
                <div key={label} className="flex flex-col justify-start gap-1 bg-slate-950/40 p-4 backdrop-blur-sm sm:p-6">
                  <dt className="order-last flex items-center gap-2 text-[12.5px] font-semibold text-slate-300 sm:text-sm">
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
  { value: "2,500+", label: "Placements assisted", icon: Handshake },
  { value: "20,000+", label: "Opportunities created", icon: TrendingUp },
  { value: "500+", label: "Hiring partners", icon: Building2 },
  { value: "1,000+", label: "Live session videos", icon: MonitorPlay },
];

/**
 * Size fixes for CMS recruiter logos whose files are not cropped to the logo:
 * HDFC has wide white margins, Samsung is a tiny file, Apple is a solid square that looks oversized.
 */
const LOGO_SCALE: [RegExp, number][] = [
  [/hdfc/i, 1.45],
  [/samsung/i, 1.25],
  [/apple/i, 0.72],
];
const logoScale = (src: string) => LOGO_SCALE.find(([re]) => re.test(src))?.[1];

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
        <h2 className="truncate pb-0.5 text-[22px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          <HighlightedTitle text={title} fallbackLastWord highlightClassName="text-red-600" />
        </h2>
        <p className="mx-auto mt-3 line-clamp-2 max-w-2xl text-justify text-[13.5px] leading-relaxed hyphens-auto text-slate-600 [text-align-last:center] sm:text-base">
          <HighlightedTitle text={text} />
        </p>
      </div>

      {/* Four equal boxes, same layout on every screen: icon + number on top, one-line label below */}
      <div className="mx-auto mb-8 grid max-w-5xl grid-cols-2 gap-3 sm:mb-10 sm:gap-4 lg:grid-cols-4">
        {PLACEMENT_STATS.map(({ value, label, icon: Icon }, i) => (
          <LpReveal key={label} delay={i * 0.05} className="h-full">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-slate-200 bg-white p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-[0_16px_32px_-22px_rgb(var(--c-red-600)/0.5)] sm:p-5">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100 sm:h-11 sm:w-11">
                  <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={2} />
                </span>
                <p className="text-[21px] font-extrabold leading-none tracking-tight text-slate-900 tabular-nums sm:text-[26px]">
                  {value}
                </p>
              </div>
              <p className="mt-2 truncate text-[12px] font-semibold leading-snug text-slate-700 sm:mt-2.5 sm:text-[13.5px]">
                {label}
              </p>
            </div>
          </LpReveal>
        ))}
      </div>

      <div className="mx-auto mb-4 flex max-w-5xl items-center gap-3 sm:mb-5">
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-300" />
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700 sm:text-[13px]">Leading Recruiters</p>
        <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-300" />
      </div>
      <LogoMarquee logos={valid.map((l) => ({ ...l, scale: logoScale(l.logo) }))} speed={30} uniform />
    </LpSection>
  );
}

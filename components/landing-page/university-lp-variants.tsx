"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Clock3, Download, Sparkles } from "lucide-react";
import { ApplyNowButton, BrochureButton } from "@/components/form/apply-now-modal";
import { LpHeading, LpReveal, LpSection } from "./lp-ui";
import type { UniLevel, UniLpConfig, UniProgram } from "./university-lp-types";

// Programme sections for /lp/smu-online, /lp/muj-online, /lp/dypatil-online and /lp/shoolini-online, laid out like
// each university's own site: "All Programs / Master's Degree / Bachelor's Degree" tabs over a left / right carousel.
//   SMU & MUJ (Online Manipal sites) – gradient cards over a campus photo: degree, months, weekly hours, INR fee band,
//                                      "Download Brochure →" and an underlined link; round arrows under the row
//   D. Y. Patil – course photo + label chips + Brochure / Apply, as in its "Explore Online Programs"
//   Shoolini    – course banners and descriptions from shoolini.online
// Rankings & accreditations use the shared logo strip (UniRankings), same as CU / VGU.

export type UniVariantKey = "smu" | "muj" | "dypatil" | "shoolini";
export const isUniVariant = (key: UniLpConfig["key"]): key is UniVariantKey =>
  key === "smu" || key === "muj" || key === "dypatil" || key === "shoolini";

const inr = new Intl.NumberFormat("en-IN");
const rupees = (n: number) => `₹${inr.format(n)}`;

const fullDegree = (p: UniProgram) => p.degreeName ?? `${p.degreeOf} ${p.title}`;
const yearsOf = (p: UniProgram) => parseInt(p.duration, 10) || 0;

/* ───────────────────────── Look per university ───────────────────────── */

interface Accent {
  /** Active tab text */
  tab: string;
  /** Active tab underline */
  bar: string;
  /** Active carousel dot */
  dot: string;
  /** Carousel arrow icon colour + hover fill */
  arrow: string;
}

// Full class strings so Tailwind keeps them
const ACCENT: Record<UniVariantKey, Accent> = {
  smu: { tab: "text-[#1545a6]", bar: "from-[#1545a6] to-[#7fb0ff]", dot: "bg-[#1545a6]", arrow: "text-[#1545a6] hover:border-[#1545a6] hover:bg-[#1545a6]" },
  muj: { tab: "text-[#2b30b9]", bar: "from-[#2b30b9] to-[#9a9ef5]", dot: "bg-[#2b30b9]", arrow: "text-[#2b30b9] hover:border-[#2b30b9] hover:bg-[#2b30b9]" },
  dypatil: { tab: "text-blue-900", bar: "from-blue-900 to-blue-400", dot: "bg-blue-900", arrow: "text-blue-900 hover:border-blue-900 hover:bg-blue-900" },
  shoolini: { tab: "text-[#0f0f10]", bar: "from-[#0f0f10] to-[#ffc72c]", dot: "bg-[#0f0f10]", arrow: "text-[#0f0f10] hover:border-[#0f0f10] hover:bg-[#0f0f10]" },
};

/* ───────────────────────── Carousel ───────────────────────── */

const GAP = 20; // px, matches gap-5

/**
 * Horizontal card carousel: native scroll with snap points (swipe on touch), arrows and dots.
 * `arrowsBelow`: round arrows at the ends of the dots row (Online Manipal style) instead of on the sides.
 */
function CardCarousel({ label, accent, arrowsBelow = false, children }: { label: string; accent: Accent; arrowsBelow?: boolean; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const count = React.Children.count(children);
  // Server render: assume the cards overflow (phones show one at a time) so the controls are there from the
  // first paint; the real numbers replace this on mount.
  const [state, setState] = useState({ index: 0, pages: count, atStart: true, atEnd: count <= 1 });
  // Before mount, hide controls on screens where every card already fits (3 per row on lg, 2 on sm)
  const [measured, setMeasured] = useState(false);
  const fitClass = measured ? "" : `${count <= 3 ? "lg:hidden" : ""} ${count <= 2 ? "sm:hidden" : ""}`;

  const step = () => {
    const first = track.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + GAP : 1;
  };

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const s = step();
    const max = el.scrollWidth - el.clientWidth;
    const next = {
      index: Math.round(el.scrollLeft / s),
      pages: max > 4 ? Math.round(max / s) + 1 : 1,
      atStart: el.scrollLeft <= 4,
      atEnd: el.scrollLeft >= max - 4,
    };
    setState((prev) =>
      prev.index === next.index && prev.pages === next.pages && prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next,
    );
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    setMeasured(true);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update, children]);

  const scrollTo = (i: number) => track.current?.scrollTo({ left: i * step(), behavior: "smooth" });
  const move = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

  const arrowBase = `flex shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white shadow-[0_10px_24px_-12px_rgba(15,23,42,0.45)] outline-none transition duration-200 hover:text-white focus-visible:ring-2 focus-visible:ring-slate-300 ${accent.arrow}`;
  const dots = (
    <div className="flex justify-center gap-1.5">
      {Array.from({ length: state.pages }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === state.index}
          onClick={() => scrollTo(i)}
          className={`h-2 rounded-full outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-slate-300 ${
            i === state.index ? `w-6 ${accent.dot}` : "w-2 bg-slate-300 hover:bg-slate-400"
          }`}
        />
      ))}
    </div>
  );

  return (
    <div className="relative mx-auto max-w-6xl" role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        onScroll={update}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-8 pt-2 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {React.Children.map(children, (child) => (
          <div className="flex w-[84%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]">{child}</div>
        ))}
      </div>

      {state.pages > 1 &&
        (arrowsBelow ? (
          <div className={`-mt-2 flex items-center justify-between gap-4 sm:px-6 ${fitClass}`}>
            <button type="button" aria-label="Previous programmes" onClick={() => move(-1)} disabled={state.atStart} className={`${arrowBase} h-12 w-12 disabled:pointer-events-none disabled:opacity-40`}>
              <ArrowLeft className="h-5 w-5" strokeWidth={2.25} />
            </button>
            {dots}
            <button type="button" aria-label="Next programmes" onClick={() => move(1)} disabled={state.atEnd} className={`${arrowBase} h-12 w-12 disabled:pointer-events-none disabled:opacity-40`}>
              <ArrowRight className="h-5 w-5" strokeWidth={2.25} />
            </button>
          </div>
        ) : (
          <div className={fitClass}>
            <button type="button" aria-label="Previous programmes" onClick={() => move(-1)} disabled={state.atStart} className={`${arrowBase} absolute -left-2 top-1/2 z-10 h-11 w-11 -translate-y-1/2 disabled:pointer-events-none disabled:opacity-0 sm:-left-5`}>
              <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
            </button>
            <button type="button" aria-label="Next programmes" onClick={() => move(1)} disabled={state.atEnd} className={`${arrowBase} absolute -right-2 top-1/2 z-10 h-11 w-11 -translate-y-1/2 disabled:pointer-events-none disabled:opacity-0 sm:-right-5`}>
              <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
            </button>
            <div className="-mt-3">{dots}</div>
          </div>
        ))}
    </div>
  );
}

/* ───────────────── All / Master's / Bachelor's tabs ───────────────── */

type LevelFilter = "all" | UniLevel;

const LEVEL_TABS: { id: LevelFilter; long: string; short: string }[] = [
  { id: "all", long: "All Programs", short: "All" },
  { id: "pg", long: "Master’s Degree", short: "Master’s" },
  { id: "ug", long: "Bachelor’s Degree", short: "Bachelor’s" },
];

/**
 * The whole programme section: heading, underline tabs and the carousel for the selected level.
 * `renderCard` draws one card in the university's style.
 */
function ProgramsSection({
  uni,
  accent,
  arrowsBelow,
  renderCard,
}: {
  uni: UniLpConfig;
  accent: Accent;
  arrowsBelow?: boolean;
  renderCard: (p: UniProgram) => React.ReactNode;
}) {
  const [level, setLevel] = useState<LevelFilter>("all");
  const baseId = useId();
  const tabs = LEVEL_TABS.filter((t) => t.id === "all" || uni.programs.some((p) => p.level === t.id));
  const list = level === "all" ? uni.programs : uni.programs.filter((p) => p.level === level);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const i = tabs.findIndex((t) => t.id === level);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length].id;
    setLevel(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <LpSection>
      <LpHeading heading={uni.programsHeading} description={uni.programsDescription} descriptionClassName="text-[clamp(13px,3.2vw,15px)]" />
      <div role="tablist" aria-label="Programme level" onKeyDown={onKeyDown} className="mx-auto mb-8 flex w-fit max-w-full items-end justify-center gap-1 sm:mb-10 sm:gap-6">
        {tabs.map((t) => {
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
              className={`relative border-b-2 border-slate-200 px-3 pb-3 pt-1 text-[14.5px] font-bold outline-none transition-colors duration-200 focus-visible:bg-slate-50 sm:min-w-[180px] sm:px-6 sm:text-[17px] ${
                active ? accent.tab : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <span className="sm:hidden">{t.short}</span>
              <span className="hidden sm:inline">{t.long}</span>
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-[2px] h-[3px] origin-center rounded-full bg-gradient-to-r transition-transform duration-300 ${accent.bar} ${active ? "scale-x-100" : "scale-x-0"}`}
              />
            </button>
          );
        })}
      </div>
      <LpReveal>
        {/* key: switching tabs starts the row from the first card */}
        <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${level}`} key={level}>
          <CardCarousel label={`${uni.shortName} programmes`} accent={accent} arrowsBelow={arrowsBelow}>
            {list.map((p) => (
              <React.Fragment key={p.id}>{renderCard(p)}</React.Fragment>
            ))}
          </CardCarousel>
        </div>
      </LpReveal>
    </LpSection>
  );
}

/* ═════════════════ SMU & MUJ: Online Manipal programme cards ═════════════════ */

/** Gradient laid over the blurred campus photo. Full class strings so Tailwind keeps them. */
const MANIPAL_OVERLAY = {
  smu: "from-[#2064d8]/[0.88] via-[#1546a8]/[0.92] to-[#0b2559]/[0.97]",
  muj: "from-[#4b50d8]/[0.88] via-[#3236b0]/[0.92] to-[#1c1d6e]/[0.97]",
} as const;

function ManipalCard({ p, uni, theme, perSemester }: { p: UniProgram; uni: UniLpConfig; theme: keyof typeof MANIPAL_OVERLAY; perSemester?: number }) {
  const years = yearsOf(p);
  return (
    <article className="group relative isolate flex w-full flex-col overflow-hidden rounded-[22px] text-white shadow-[0_12px_24px_-16px_rgba(28,29,110,0.6)] transition duration-300 hover:-translate-y-1">
      {/* campus photo, blurred under the gradient as on the Online Manipal cards */}
      <Image
        src={uni.about.image}
        alt=""
        fill
        sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 370px"
        quality={55}
        className="-z-20 scale-110 object-cover blur-[3px] transition-transform duration-700 ease-out group-hover:scale-[1.16]"
      />
      <span aria-hidden className={`absolute inset-0 -z-10 bg-gradient-to-b ${MANIPAL_OVERLAY[theme]}`} />

      <div className="flex flex-1 flex-col px-6 pt-5 sm:px-7">
        {/* fixed-height tag row, so titles line up across cards with and without a tag */}
        <div className="mb-2 h-6">
          {p.tag && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold text-white ring-1 ring-inset ring-white/30">
              <Sparkles className="h-3 w-3" /> {p.tag}
            </span>
          )}
        </div>
        <h3 className="min-h-[2.5em] text-[21px] font-bold leading-[1.25] tracking-tight text-white sm:text-[23px]">{fullDegree(p)}</h3>
        <p className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[14px] font-medium text-white/90 sm:text-[15px]">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" /> {years * 12} months
          </span>
          <span aria-hidden className="hidden h-5 w-px bg-white/40 sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-4 w-4" /> {uni.studyHours ?? `${years * 2} Semesters`}
          </span>
        </p>
      </div>

      <div className="mt-6 bg-white/10 px-6 py-4 sm:px-7">
        <p className="text-[27px] font-bold leading-none tracking-tight text-white sm:text-[30px]">INR {inr.format(p.totalFee)}</p>
        {perSemester ? <p className="mt-1.5 text-[12.5px] font-medium text-white/80">INR {inr.format(perSemester)} per semester</p> : null}
      </div>

      <div className="flex items-center justify-between gap-3 px-6 pb-6 pt-5 sm:px-7">
        <BrochureButton
          programName={p.code}
          className="group/b inline-flex items-center gap-2 whitespace-nowrap text-[14px] font-bold text-white outline-none focus-visible:underline sm:text-[15px]"
        >
          Download Brochure <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover/b:translate-x-1" />
        </BrochureButton>
        <ApplyNowButton className="whitespace-nowrap text-[13.5px] font-bold text-white underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80 sm:text-[14px]">
          Apply Now
        </ApplyNowButton>
      </div>
    </article>
  );
}

/* ═════════════════ D. Y. Patil: "Explore Online Programs" cards ═════════════════ */

function DypCard({ p }: { p: UniProgram }) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_26px_-18px_rgba(30,58,138,0.45)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        {p.cardImage && (
          <Image
            src={p.cardImage}
            alt={`Online ${p.code}: ${fullDegree(p)}`}
            fill
            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 370px"
            quality={75}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        )}
        {p.tag && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-blue-900 shadow-sm">
            <Sparkles className="h-3 w-3 text-amber-500" /> {p.tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[19px] font-extrabold leading-tight text-blue-950">Online {p.code}</h3>
        <p className="mt-0.5 text-[13px] font-medium text-slate-600">{fullDegree(p)}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {p.cardChip && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[12px] font-bold text-amber-800 ring-1 ring-inset ring-amber-200">
              <Sparkles className="h-3.5 w-3.5" /> {p.cardChip}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-[12px] font-bold text-blue-900 ring-1 ring-inset ring-blue-100">
            <CalendarDays className="h-3.5 w-3.5" /> {p.duration}
          </span>
        </div>
        <p className="mt-3 text-[13px] text-slate-600">
          Total fee <span className="font-extrabold text-slate-900">{rupees(p.totalFee)}</span>
        </p>
        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-4">
          <BrochureButton
            programName={`Online ${p.code}`}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 text-[13.5px] font-bold text-slate-800 transition-colors hover:border-blue-900 hover:text-blue-900"
          >
            <Download className="h-4 w-4" /> Brochure
          </BrochureButton>
          <ApplyNowButton className="inline-flex h-11 items-center justify-center rounded-xl bg-red-600 text-[13.5px] font-bold text-white transition-colors hover:bg-red-700">
            Apply Now
          </ApplyNowButton>
        </div>
      </div>
    </article>
  );
}

/* ═════════════════ Shoolini: course banner cards ═════════════════ */

function ShooliniCard({ p, universityName }: { p: UniProgram; universityName: string }) {
  const src = p.cardImage ?? p.image;
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_26px_-18px_rgba(15,15,16,0.5)] hover:ring-[#0f0f10]">
      <div className="relative aspect-[12/5] overflow-hidden bg-slate-100">
        <Image
          src={src}
          alt={`${fullDegree(p)}, ${universityName}`}
          fill
          sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 370px"
          quality={75}
          unoptimized={src.endsWith(".svg")}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        {p.tag && (
          <span className="absolute right-0 top-3 rounded-l-md bg-[#ffc72c] py-1 pl-2.5 pr-3 text-[11px] font-black uppercase tracking-wide text-[#0f0f10]">{p.tag}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="text-[17px] font-extrabold leading-snug text-[#0f0f10]">
          {p.code} <span className="font-semibold text-slate-500">({fullDegree(p)})</span>
        </h4>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600">
          <Clock3 className="h-4 w-4 text-[#e0a800]" /> {p.duration}
        </p>
        {p.blurb && <p className="mb-4 mt-2.5 line-clamp-2 text-[13.5px] leading-relaxed text-slate-600">{p.blurb}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-slate-200 pt-4">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">Fee after scholarship</p>
            <p className="text-[16px] font-black text-[#0f0f10]">{rupees(p.totalFee)}</p>
          </div>
          <ApplyNowButton className="group/btn inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0f0f10] px-4 text-[13px] font-extrabold text-[#ffc72c] transition-colors hover:bg-[#ffc72c] hover:text-[#0f0f10]">
            Apply Now <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </ApplyNowButton>
        </div>
      </div>
    </article>
  );
}

/* ───────────────────────── Dispatch ───────────────────────── */

export function UniVariantPrograms({ uni, variant }: { uni: UniLpConfig; variant: UniVariantKey }) {
  const accent = ACCENT[variant];
  if (variant === "smu" || variant === "muj") {
    // Per-semester amount from the fee table, shown under the fee band
    const perSemester = new Map(uni.feePlans.map((f) => [f.id, f.semester?.price]));
    return (
      <ProgramsSection
        uni={uni}
        accent={accent}
        arrowsBelow
        renderCard={(p) => <ManipalCard p={p} uni={uni} theme={variant} perSemester={perSemester.get(p.id)} />}
      />
    );
  }
  if (variant === "dypatil") return <ProgramsSection uni={uni} accent={accent} renderCard={(p) => <DypCard p={p} />} />;
  return <ProgramsSection uni={uni} accent={accent} renderCard={(p) => <ShooliniCard p={p} universityName={uni.fullName} />} />;
}

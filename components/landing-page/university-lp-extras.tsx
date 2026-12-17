"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, GraduationCap, Info, Sparkles } from "lucide-react";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import { LogoMarquee, LpHeading, LpReveal, LpSection } from "./lp-ui";
import type { UniLevel, UniLpConfig, UniProgram } from "./university-lp-types";
import { isUniVariant, UniVariantPrograms } from "./university-lp-variants";

// Sections for the single-university landing pages: UG & PG programmes, rankings & accreditations
// and eligibility. CU / VGU use the GLA-style programme cards below; SMU, MUJ, D. Y. Patil and Shoolini
// get university-styled programme carousels (university-lp-variants.tsx). Rankings: one shared logo strip.

const inr = new Intl.NumberFormat("en-IN");

const TABS: { id: UniLevel; label: string; short: string }[] = [
  { id: "pg", label: "Postgraduate (PG)", short: "PG" },
  { id: "ug", label: "Undergraduate (UG)", short: "UG" },
];

/* ───────────────────────── Programmes ───────────────────────── */

function ProgramCard({ p, index, universityName }: { p: UniProgram; index: number; universityName: string }) {
  return (
    <LpReveal delay={index * 0.07} distance={10} className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_36px_-22px_rgba(15,23,42,0.35)]">
        <div className={`relative overflow-hidden bg-slate-100 ${p.imageHasTitle ? "aspect-[16/9]" : "h-48 sm:h-52"}`}>
          <Image
            src={p.image}
            alt={`${p.degreeOf} ${p.title}, ${universityName}`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
            quality={60}
            className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
              p.imageHasTitle ? "object-center" : "object-[center_20%]"
            }`}
          />
          {p.imageHasTitle ? (
            // Banner artwork already shows the programme name; only a ribbon on top when tagged
            p.tag && (
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-slate-900/85 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-amber-300" /> {p.tag}
              </span>
            )
          ) : (
            <>
              {/* stronger than the GLA cards: CU's photos are light greyscale, the title needs the contrast */}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-transparent" />
              <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-bold tracking-wide text-slate-800">
                {p.code}
              </span>
              {p.tag && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white">
                  <Sparkles className="h-3 w-3" /> {p.tag}
                </span>
              )}
              <div className="absolute inset-x-4 bottom-3.5">
                <p className="text-[12px] font-semibold text-amber-300">{p.degreeOf}</p>
                <h3 className="text-[17px] font-bold leading-tight text-white">{p.title}</h3>
              </div>
            </>
          )}
        </div>

        {/* Banner cards: the name as text too (screen readers / search), visually below the image */}
        {p.imageHasTitle && (
          <div className="px-4 pt-3.5">
            <p className="text-[11.5px] font-semibold text-red-600">{p.degreeOf}</p>
            <h3 className="text-[16px] font-bold leading-tight text-slate-900">{p.title}</h3>
          </div>
        )}

        {p.highlights && p.highlights.length > 0 && (
          <div className="flex min-h-[54px] flex-wrap content-start gap-1.5 px-4 pt-3.5" aria-label="Programme highlights">
            {p.highlights.slice(0, 3).map((highlight) => (
              <span key={highlight} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium leading-tight text-slate-600">
                {highlight}
              </span>
            ))}
            {p.highlights.length > 3 && <span className="px-1 py-1 text-[11px] font-semibold text-slate-500">+{p.highlights.length - 3}</span>}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 px-4 py-3.5">
          <dl className="flex items-center gap-4 text-left">
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">Duration</dt>
              <dd className="text-[13.5px] font-bold text-slate-800">{p.duration}</dd>
            </div>
            <span aria-hidden className="h-7 w-px bg-slate-200" />
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">Total Fee</dt>
              <dd className="text-[13.5px] font-bold text-slate-800">
                {p.feeFrom && <span className="mr-1 text-[11px] font-semibold text-slate-500">From</span>}₹{inr.format(p.totalFee)}
              </dd>
            </div>
          </dl>
          <ApplyNowButton className="group/btn inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 text-[13px] font-bold text-red-700 transition-colors duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white lp:border-red-600 lp:bg-red-600 lp:text-white lp:hover:border-red-700 lp:hover:bg-red-700">
            Apply
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </ApplyNowButton>
        </div>
      </article>
    </LpReveal>
  );
}

/** SMU / MUJ / D. Y. Patil / Shoolini: programme carousels styled after each university's own site */
export function UniPrograms({ uni }: { uni: UniLpConfig }) {
  return isUniVariant(uni.key) ? <UniVariantPrograms uni={uni} variant={uni.key} /> : <DefaultUniPrograms uni={uni} />;
}

function DefaultUniPrograms({ uni }: { uni: UniLpConfig }) {
  const [level, setLevel] = useState<UniLevel>("pg");
  // First 3 cards per tab; the rest open with "View more"
  const [expanded, setExpanded] = useState(false);
  const baseId = useId();
  const list = uni.programs.filter((p) => p.level === level);
  const hiddenCount = Math.max(0, list.length - INITIAL_CARDS);
  const visible = expanded ? list : list.slice(0, INITIAL_CARDS);

  const selectLevel = (next: UniLevel) => {
    setLevel(next);
    setExpanded(false);
  };

  const toggleMore = () => {
    if (expanded) {
      // Collapsing shortens the page: bring the cards back into view
      document.getElementById(`${baseId}-panel`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setExpanded((v) => !v);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = level === "pg" ? "ug" : "pg";
    selectLevel(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <LpSection>
      <LpHeading heading={uni.programsHeading} description={uni.programsDescription} descriptionClassName="text-[clamp(13px,3.2vw,15px)]" />

      <div
        role="tablist"
        aria-label="Programme level"
        onKeyDown={onKeyDown}
        className="mx-auto mb-7 flex w-fit items-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1 sm:mb-8"
      >
        {TABS.map((t) => {
          const active = t.id === level;
          const count = uni.programs.filter((p) => p.level === t.id).length;
          return (
            <button
              key={t.id}
              id={`${baseId}-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${baseId}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => selectLevel(t.id)}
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
        {visible.map((p, i) => (
          // revealed cards animate in from their own row (no long delay)
          <ProgramCard key={p.id} p={p} index={i % INITIAL_CARDS} universityName={uni.fullName} />
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className="mt-7 flex justify-center sm:mt-8">
          <style>{MORE_CSS}</style>
          <button
            type="button"
            onClick={toggleMore}
            aria-expanded={expanded}
            aria-controls={`${baseId}-panel`}
            className="group inline-flex flex-col items-center gap-2 rounded-xl px-4 py-1 text-[13.5px] font-semibold text-slate-600 outline-none transition-colors duration-200 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-red-300"
          >
            {expanded ? "Show less" : `View ${hiddenCount} more ${hiddenCount === 1 ? "programme" : "programmes"}`}
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-white text-red-600 shadow-[0_6px_16px_-8px_rgb(var(--c-red-600)/0.6)] transition-colors duration-200 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white ${
                expanded ? "" : "lp-more-nudge"
              }`}
            >
              <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} strokeWidth={2.5} />
            </span>
          </button>
        </div>
      )}
    </LpSection>
  );
}

const INITIAL_CARDS = 3;

/** Gentle nudge on the "View more" arrow (off for reduced motion) */
const MORE_CSS = `
  @keyframes lp-more-nudge { 0%,100% { transform: translateY(0) } 50% { transform: translateY(3px) } }
  .lp-more-nudge { animation: lp-more-nudge 1.8s ease-in-out infinite; }
  .group:hover .lp-more-nudge { animation: none; }
  @media (prefers-reduced-motion: reduce) { .lp-more-nudge { animation: none; } }
`;

/* ───────────────────────── Rankings & accreditations ───────────────────────── */

export function UniRankings({ uni }: { uni: UniLpConfig }) {
  // Same strip on every university page; a badge without artwork shows its `stat` instead
  const logos = uni.accreditations.filter((a) => a.logo || a.stat);
  return (
    <LpSection tone="muted">
      <LpHeading heading="Rankings & *Accreditations*" description={uni.rankingsDescription} descriptionClassName="text-[clamp(13px,3.2vw,15px)]" />
      {/* list doubled so the strip stays full on wide screens */}
      <LogoMarquee logos={[...logos, ...logos]} speed={34} showNames compact />
      <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs font-semibold text-slate-500">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" /> {uni.rankingsFootnote}
      </p>
    </LpSection>
  );
}

/* ───────────────────────── Eligibility ───────────────────────── */

export function UniEligibility({ uni }: { uni: UniLpConfig }) {
  if (uni.eligibility.length === 0) return null;
  const two = uni.eligibility.length <= 2 || uni.eligibility.length === 4;
  return (
    <LpSection tone="muted">
      <LpHeading
        heading={`${uni.shortName} *Eligibility*`}
        description="Check the minimum qualification for your programme before you apply."
        descriptionClassName="text-[clamp(13px,3.2vw,15px)]"
      />
      <div className={`mx-auto grid gap-3 sm:gap-4 ${two ? `${uni.eligibility.length === 4 ? "max-w-5xl" : "max-w-4xl"} sm:grid-cols-2` : "max-w-6xl sm:grid-cols-2 lg:grid-cols-3"}`}>
        {uni.eligibility.map((e, i) => (
          <LpReveal key={e.programme} delay={i * 0.05}>
            <div className="flex h-full gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition-colors duration-300 hover:border-red-200 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100">
                <GraduationCap className="h-5 w-5" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <h3 className="text-[15px] font-bold leading-snug text-slate-900">{e.programme}</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">{e.criteria}</p>
              </div>
            </div>
          </LpReveal>
        ))}
      </div>
      <p className="mx-auto mt-5 flex max-w-3xl items-start justify-center gap-2 text-center text-xs font-medium text-slate-500">
        <Info className="mt-px h-3.5 w-3.5 shrink-0" /> {uni.eligibilityNote}
      </p>
    </LpSection>
  );
}

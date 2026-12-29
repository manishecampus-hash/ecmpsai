import React from "react";
import { ArrowRight, BadgeCheck, Globe2, Handshake } from "lucide-react";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import HighlightedTitle from "../../highlighted-title";
import type { LandingPageHeroData } from "../../landing-page-hero";
import type { LandingPageStatisticItem } from "../../landing-page-stats";
import MbaHeroForm from "../../mba-hero-form";
import type { UniversityKey } from "./types";

// Hero of the LPU / Amity / ATLAS pages: the admin panel's heading, text and statistics on the left in the look of
// the university's site, the lead form on the right. The heading is plain text over CSS backgrounds, so the largest
// element paints without waiting for an image.

interface Look {
  section: string;
  eyebrow: string;
  heading: string;
  mark: string;
  text: string;
  cta: string;
  statValue: string;
  statLabel: string;
  divider: string;
}

const LOOKS: Record<UniversityKey, Look> = {
  lpu: {
    section: "bg-gradient-to-br from-[#fff4ea] via-white to-[#fde9d9]",
    eyebrow: "text-[#c2560a]",
    heading: "font-normal text-[#444]",
    mark: "font-bold text-[#e06610]",
    text: "text-[#444]",
    cta: "rounded-md bg-[#e06610] text-white hover:bg-[#c2560a]",
    statValue: "text-[#e06610]",
    statLabel: "text-[#444]",
    divider: "border-[#f58220]/30",
  },
  amity: {
    section: "bg-[#1a325d]",
    eyebrow: "text-white",
    heading: "font-extrabold text-white",
    mark: "text-[#ffc907]",
    text: "text-white/90",
    cta: "rounded-lg bg-[#ffc907] text-[#1a325d] hover:bg-white",
    statValue: "text-[#ffc907]",
    statLabel: "text-white/90",
    divider: "border-white/20",
  },
  atlas: {
    section: "bg-black",
    eyebrow: "text-[#4fd3dc]",
    heading: "font-medium text-white",
    mark: "block bg-gradient-to-r from-white to-[#9adfe4] bg-clip-text font-bold text-transparent [font-family:var(--font-atlas-serif),Georgia,serif]",
    text: "text-white/75",
    cta: "rounded-full bg-white text-black hover:bg-[#4fd3dc]",
    statValue: "text-white",
    statLabel: "text-white/70",
    divider: "border-white/20",
  },
};

function Backdrop({ university }: { university: UniversityKey }) {
  if (university === "amity") {
    // Pale panel with the yellow curved edge behind the form
    return (
      <span aria-hidden className="absolute -bottom-[45%] -top-[25%] left-[60%] hidden w-[80%] rounded-[50%] border-l-[3px] border-[#ffc907] bg-gradient-to-br from-[#c9cede] to-[#e6e8ef] lg:block" />
    );
  }
  if (university === "atlas") {
    return (
      <span
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_80%_at_85%_20%,rgba(52,43,124,0.85),transparent),radial-gradient(ellipse_45%_60%_at_60%_110%,rgba(2,167,182,0.4),transparent)]"
      />
    );
  }
  return <span aria-hidden className="absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full border-[70px] border-[#f58220]/10" />;
}

export function UniversityHero({
  university,
  hero,
  statistics,
  courses,
  disclosure,
  children,
}: {
  university: UniversityKey;
  hero: LandingPageHeroData;
  statistics?: LandingPageStatisticItem[];
  courses: string[];
  /** Short partner disclosure beside the UGC / online labels */
  disclosure?: string;
  /** Extra content between the text and the button, e.g. Amity's programme shortcuts */
  children?: React.ReactNode;
}) {
  const look = LOOKS[university];
  return (
    <section className={`relative isolate overflow-hidden ${look.section}`}>
      <div className="absolute inset-0 -z-10">
        <Backdrop university={university} />
      </div>
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-8 px-4 py-8 font-sans sm:px-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14 lg:px-8 lg:py-6">
        <div>
          <p className={`flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13.5px] font-semibold ${look.eyebrow}`}>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-[18px] w-[18px]" /> {university === "atlas" ? "UGC Recognised" : "UGC Entitled"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="h-[18px] w-[18px]" /> 100% Online
            </span>
            {disclosure && (
              <span className="inline-flex items-center gap-1.5">
                <Handshake className="h-[18px] w-[18px]" /> {disclosure}
              </span>
            )}
          </p>
          <h1 className={`mt-4 max-w-[640px] text-[31px] leading-[1.15] tracking-tight sm:text-[44px] lg:text-[50px] ${look.heading}`}>
            <HighlightedTitle text={hero.mainHeading} highlightClassName={look.mark} />
          </h1>
          <p className={`mt-4 max-w-[600px] text-[15px] leading-relaxed sm:text-[17px] ${look.text}`}>{hero.subHeading}</p>

          {children}

          <ApplyNowButton className={`group mt-6 inline-flex h-12 items-center gap-2.5 px-7 text-[15.5px] font-bold transition-colors duration-200 sm:mt-7 ${look.cta}`}>
            {hero.primaryCtaText || "Get Free Counselling"}
            <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
          </ApplyNowButton>

          {statistics && statistics.length > 0 && (
            <dl className={`mt-7 grid max-w-[600px] grid-cols-3 border-t pt-5 ${look.divider}`}>
              {statistics.slice(0, 3).map((s, i) => (
                <div key={s.id ?? s.label} className={`flex flex-col-reverse justify-end ${i > 0 ? `border-l pl-3 sm:pl-6 ${look.divider}` : "pr-2"}`}>
                  <dt className={`mt-1 text-[11.5px] leading-snug sm:text-[13.5px] ${look.statLabel}`}>{s.label}</dt>
                  <dd className={`text-[19px] font-bold leading-tight sm:text-[27px] ${look.statValue}`}>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <MbaHeroForm courses={courses} compact />
      </div>
    </section>
  );
}

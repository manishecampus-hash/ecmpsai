"use client";

import React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronsRight } from "lucide-react";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import { ATLAS_IMG } from "../shared/assets";
import { useScroller } from "../shared/use-scroller";
import { ATLAS_ARTICLES, ATLAS_LEARNERS } from "./atlas-data";
import { ATLAS_SERIF, AtlasHeading, AtlasProgress } from "./atlas-heading";

// Card rows run to the right edge of the screen, starting in line with the heading
const EDGE = "[--edge:16px] sm:[--edge:24px] lg:[--edge:max(32px,calc((100vw-1330px)/2+32px))]";
// The Spotlight row keeps the main site's own margins, so a scrolled card leaves the screen as it does there.
// From 1750px all six cards fit and the arrows hide.
const SPOTLIGHT_EDGE =
  "[--edge:16px] md:[--edge:32px] min-[1080px]:[--edge:calc((100%-1080px)/2+40px)] min-[1230px]:[--edge:calc((100%-1230px)/2+40px)] min-[1430px]:[--edge:calc((100%-1430px)/2+40px)] min-[1750px]:[--edge:calc((100%-1750px)/2+40px)]";
const TRACK =
  "flex snap-x snap-mandatory overflow-x-auto px-[var(--edge)] [scroll-padding:0_var(--edge)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

/** "ATLAS in the Spotlight": news articles, each opening on the newspaper's site */
export function AtlasSpotlight() {
  const { track, start, end, overflowing, move } = useScroller();
  const arrow = "flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#222] transition-opacity disabled:opacity-40";
  return (
    <section className={`overflow-hidden bg-black py-10 font-sans md:py-[60px] ${SPOTLIGHT_EDGE}`}>
      <div className="px-[var(--edge)]">
        <AtlasHeading small="ATLAS in the" big="Spotlight" serif="small" />
      </div>
      <div {...track} className={`mt-3 gap-4 pb-5 pt-3 min-[1750px]:gap-2.5 ${TRACK}`}>
        {ATLAS_ARTICLES.map((a) => (
          <a
            key={a.id}
            href={a.url}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="group flex w-[72%] max-w-[270px] shrink-0 snap-start flex-col rounded-[14px] bg-white p-2 transition-transform duration-300 hover:-translate-y-1.5 sm:w-[270px]"
          >
            <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-[#342b7c]">
              <Image src={`${ATLAS_IMG}/spotlight/${a.id}.webp`} alt={a.alt} fill sizes="254px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            </span>
            <span className="mx-2 mt-3 flex h-[22px] items-center">
              <Image src={`${ATLAS_IMG}/spotlight/${a.paper.logo}.webp`} alt={a.paper.name} width={a.paper.width} height={a.paper.height} />
            </span>
            <h3 className={`px-2 pb-3 pt-2.5 text-[15px] font-bold leading-[1.55] tracking-normal text-[#222] ${ATLAS_SERIF}`}>{a.title}</h3>
            <span className="mt-auto flex items-center gap-1 px-2 pb-3 text-[13px] text-[#342b7c]">
              Read More <ChevronsRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        ))}
      </div>
      {overflowing && (
        <div className="flex justify-center gap-3">
          <button type="button" aria-label="Previous articles" disabled={start} onClick={() => move(-1)} className={arrow}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next articles" disabled={end} onClick={() => move(1)} className={arrow}>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}

/** "Hear From Our Learners": quote cards with the learner's photo */
export function AtlasLearners() {
  const { track, start, end, progress, overflowing, move } = useScroller();
  return (
    <section
      className={`overflow-hidden bg-black bg-[linear-gradient(105deg,#3a3a3a_0%,transparent_17%),linear-gradient(255deg,#454545_0%,transparent_26%)] py-12 font-sans sm:py-16 ${EDGE}`}
    >
      <div className="px-[var(--edge)]">
        <AtlasHeading small="Hear From Our" big="Learners" />
      </div>
      <div {...track} className={`mt-7 gap-4 sm:mt-10 sm:gap-10 ${TRACK}`}>
        {ATLAS_LEARNERS.map((l) => (
          <figure key={l.id} className="flex w-[86%] max-w-[360px] shrink-0 snap-start flex-col-reverse overflow-hidden rounded-3xl bg-[#222] sm:h-[408px] sm:w-[540px] sm:max-w-none sm:flex-row">
            <div className="flex flex-1 flex-col p-5 sm:p-7 sm:pr-3">
              <svg viewBox="0 0 40 28" aria-hidden className="h-7 w-10 shrink-0 fill-white">
                <path d="M17 0v5c-5 0-8 3-8 7h8v16H0V13C0 5 6 0 17 0Zm23 0v5c-5 0-8 3-8 7h8v16H23V13C23 5 29 0 40 0Z" />
              </svg>
              <blockquote className="mb-5 mt-5 text-[16px] font-medium leading-[1.65] text-white">{l.quote}</blockquote>
              <figcaption className="mt-auto text-white">
                <span className="block text-[20px] font-semibold leading-tight sm:text-[23px]">{l.name}</span>
                <span className="mt-1.5 block text-[15px] italic text-white/90 sm:text-[17px]">{l.batch}</span>
              </figcaption>
            </div>
            <span className="relative block aspect-[4/3] shrink-0 overflow-hidden rounded-3xl border border-white/30 sm:aspect-auto sm:h-full sm:w-[280px]">
              <Image src={`${ATLAS_IMG}/learners/${l.id}.webp`} alt={l.name} fill sizes="(max-width: 639px) 360px, 544px" className="object-cover" />
            </span>
          </figure>
        ))}
      </div>
      {overflowing && (
        <div className="mt-8 px-4 sm:mt-10">
          <AtlasProgress value={20 + progress * 0.8} start={start} end={end} onMove={move} />
        </div>
      )}
      <div className="mt-8 flex justify-center sm:mt-10">
        <ApplyNowButton className="h-12 rounded-[8px] bg-white px-6 text-[16px] font-medium text-black transition-colors hover:bg-[#4fd3dc]">Apply Now</ApplyNowButton>
      </div>
    </section>
  );
}

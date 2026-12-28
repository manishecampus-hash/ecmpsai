import React from "react";
import Image from "next/image";
import { LpReveal } from "../../lp-ui";
import { ATLAS_IMG } from "../shared/assets";
import { ATLAS_ACCREDITATIONS, ATLAS_LIMITS, ATLAS_PARTNER_ROWS } from "./atlas-data";
import { ATLAS_SERIF, AtlasHeading } from "./atlas-heading";

/** Endless strip: the content and its unlabelled copy side by side, moved by one half (the `marquee` keyframes in tailwind.config.ts) */
function Marquee({ seconds, reverse = false, copy, children }: { seconds: number; reverse?: boolean; copy: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div
        className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]"
        style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : undefined }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {copy}
        </div>
      </div>
    </div>
  );
}

/** Accreditations and rankings: one row on desktop, a moving strip on smaller screens */
export function AtlasAccreditations() {
  const badges = (copy: boolean) =>
    ATLAS_ACCREDITATIONS.map((b) => (
      <Image
        key={b.id}
        src={`${ATLAS_IMG}/accreditations/${b.id}.webp`}
        alt={copy ? "" : b.alt}
        width={400}
        height={270}
        // Eager: lazy loading would wait until a badge slides into view
        loading="eager"
        unoptimized
        className="mr-3 h-[122px] w-[180px] max-w-none lg:mr-0 lg:h-auto lg:w-0 lg:max-w-[200px] lg:flex-1"
      />
    ));
  return (
    <section aria-label="Accreditations and rankings" className="border-t border-white/10 bg-black py-5 lg:py-6">
      <div className="lg:hidden">
        <Marquee seconds={30} copy={badges(true)}>
          {badges(false)}
        </Marquee>
      </div>
      <div className="mx-auto hidden max-w-[1330px] justify-between px-8 lg:flex">{badges(false)}</div>
    </section>
  );
}

/** Company logos: two rows moving in opposite directions */
export function AtlasPartners() {
  return (
    <section aria-label="Placement partners" className="space-y-3 bg-black py-10 sm:py-16">
      {ATLAS_PARTNER_ROWS.map((row, i) => {
        const strip = (alt: string) => (
          <Image src={`${ATLAS_IMG}/partners/${row.id}.webp`} alt={alt} width={row.width} height={120} unoptimized className="h-[60px] w-auto max-w-none sm:h-[90px]" />
        );
        return (
          <Marquee key={row.id} seconds={45} reverse={i === 1} copy={strip("")}>
            {strip(row.alt)}
          </Marquee>
        );
      })}
    </section>
  );
}

/** "Learning Without Limits": text and four numbers */
export function AtlasLimits() {
  return (
    <section className="border-t border-white/10 bg-black">
      <LpReveal className="mx-auto w-full max-w-[1330px] px-4 py-12 font-sans sm:px-6 sm:py-16 lg:px-8">
        <AtlasHeading small="Learning Without" big="Limits" />
        <p className="mt-4 max-w-[1210px] text-[15.5px] font-medium leading-[1.6] text-[#d4d4d4] sm:text-[18px]">{ATLAS_LIMITS.text}</p>
        <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:mt-10 lg:grid-cols-4">
          {ATLAS_LIMITS.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-[14.5px] font-medium text-[#d4d4d4] sm:text-[17px]">{s.label}</dt>
              <dd className={`text-[30px] font-bold leading-tight text-white sm:text-[40px] ${ATLAS_SERIF}`}>{s.value} +</dd>
            </div>
          ))}
        </dl>
      </LpReveal>
    </section>
  );
}

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import { LpReveal } from "../../lp-ui";
import { CardCarousel } from "../shared/card-carousel";
import { LPU_IMG } from "../shared/assets";
import { LpuHeading } from "./lpu-heading";
import { LPU_HALL_OF_FAME, LPU_MORE_THAN_DEGREE, LPU_RANKINGS, LPU_RECRUITERS, LPU_TEACHING_POINTS } from "./lpu-data";

// Sections of /lp/online-lpu laid out like lpuonline.com. Server components; only the card rows ship JavaScript.

function Section({ muted, children }: { muted?: boolean; children: React.ReactNode }) {
  return (
    <section className={muted ? "bg-[#fafafa]" : "bg-white"}>
      <div className="mx-auto w-full max-w-[1200px] px-4 py-9 font-sans sm:px-6 sm:py-12">{children}</div>
    </section>
  );
}

const Tick = () => <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-[#f58220]" strokeWidth={2.5} />;

export function LpuRankings() {
  return (
    <Section>
      <CardCarousel
        label="LPU rankings"
        arrows="square"
        itemClassName="w-[84%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
        header={<LpuHeading bold="Rankings" className="text-center" />}
      >
        {LPU_RANKINGS.map((r) => (
          <article key={r.image} className="flex w-full flex-col bg-white shadow-[0_2px_8px_rgba(0,0,0,0.16)]">
            <div className="relative aspect-[1.61] bg-[#eef3f9]">
              <Image src={`${LPU_IMG}/rankings/${r.image}.webp`} alt={r.text} fill sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 380px" className="object-cover" />
            </div>
            <p className="px-4 pb-6 pt-4 text-[15px] leading-[1.75] text-[#444] sm:text-[16.5px]">{r.text}</p>
          </article>
        ))}
      </CardCarousel>
    </Section>
  );
}

export function LpuTeachers() {
  return (
    <Section>
      <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <LpReveal>
          <h2 className="text-[#444]">
            <span className="border-b-[3px] border-[#f58225] text-[26px] leading-[1.4] tracking-tight sm:text-[36px]">India&rsquo;s Best Teachers</span>
            <span className="mt-1.5 block text-[21px] font-bold leading-snug tracking-tight sm:text-[30px]">Teaching the Latest Curriculum</span>
          </h2>
          <ul className="mt-5 flex flex-col gap-3">
            {LPU_TEACHING_POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-[#333] sm:text-[16px]">
                <Tick /> {point}
              </li>
            ))}
          </ul>
          <ApplyNowButton className="mt-6 h-11 rounded-md bg-[#e06610] px-7 text-[15px] font-bold text-white transition-colors hover:bg-[#c2560a]">
            Apply Now
          </ApplyNowButton>
        </LpReveal>
        <LpReveal delay={0.08} className="pb-2.5 pr-2.5">
          <Image
            src={`${LPU_IMG}/teachers.webp`}
            alt="A learner attending an LPU Online live class"
            width={560}
            height={315}
            sizes="(max-width: 1024px) 92vw, 480px"
            className="h-auto w-full shadow-[10px_10px_0_0_#f58232]"
          />
        </LpReveal>
      </div>
    </Section>
  );
}

export function LpuMoreThanDegree() {
  return (
    <Section muted>
      <LpuHeading light="Get More than" bold="Just a Degree" />
      <p className="mt-4 text-[15px] text-[#444] sm:text-[17px]">Get access to exclusive resources, seminars by experts, and hands-on workshops. All-inclusive!</p>
      <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-11">
        {LPU_MORE_THAN_DEGREE.map((item, i) => (
          <LpReveal key={item.title} delay={(i % 3) * 0.06}>
            <Image src={`${LPU_IMG}/icons/${item.icon}.webp`} alt="" width={42} height={42} unoptimized className="h-[42px] w-[42px]" />
            <h3 className="mt-3 text-[18px] font-bold text-[#c2560a] sm:text-[19px]">{item.title}</h3>
            <ul className="mt-2.5 flex flex-col gap-2">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-[14.5px] leading-relaxed text-[#444]">
                  <Tick /> {point}
                </li>
              ))}
            </ul>
          </LpReveal>
        ))}
      </div>
    </Section>
  );
}

export function LpuHiringPartners() {
  return (
    <Section>
      <LpuHeading light="Hiring" bold="Partners" />
      <ul className="mt-7 grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
        {LPU_RECRUITERS.map(([file, name]) => (
          <li key={file} className="flex items-center justify-center bg-white px-2 py-1 shadow-[0_4px_12px_rgba(0,0,0,0.16)] transition-transform duration-300 hover:-translate-y-1 sm:px-3">
            <Image src={`${LPU_IMG}/recruiters/${file}.webp`} alt={name} width={300} height={131} sizes="(max-width: 640px) 30vw, 180px" className="h-auto w-full" />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function LpuHallOfFame() {
  return (
    <Section muted>
      <CardCarousel
        label="LPU hall of fame"
        arrows="square"
        itemClassName="w-[72%] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)]"
        header={
          <div className="lg:pr-32">
            <LpuHeading light="Hall of" bold="Fame" />
            <p className="mt-4 text-[15px] text-[#444] sm:text-[17px]">Prominent Alumni / Learners of Centre for Distance and Online Education</p>
          </div>
        }
      >
        {LPU_HALL_OF_FAME.map((person) => (
          <article key={person.image} className="flex w-full flex-col rounded-md bg-white p-4 shadow-[0_3px_10px_rgba(0,0,0,0.14)]">
            <div className="relative aspect-[0.85] overflow-hidden rounded-xl bg-[#77777f]">
              <Image src={`${LPU_IMG}/hall-of-fame/${person.image}.webp`} alt={person.name} fill sizes="(max-width: 640px) 66vw, (max-width: 1024px) 30vw, 250px" className="object-cover" />
            </div>
            <h3 className="mt-5 px-1.5 text-[16.5px] font-bold text-[#333]">{person.name}</h3>
            <p className="mt-1 px-1.5 text-[13.5px] leading-snug text-[#444]">
              {person.role}
              <br />
              {person.company}
            </p>
            <p className="mt-auto px-1.5 pb-2 pt-2 text-[15px] font-bold text-black">Program: {person.program}</p>
          </article>
        ))}
      </CardCarousel>
    </Section>
  );
}

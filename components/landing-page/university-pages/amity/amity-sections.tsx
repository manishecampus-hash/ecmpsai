import React from "react";
import Image from "next/image";
import { Calendar } from "lucide-react";
import { LpReveal } from "../../lp-ui";
import { AMITY_ACCREDITATIONS, AMITY_ARTICLES } from "./amity-data";
import { AMITY_IMG } from "../shared/assets";

// Sections of /lp/amity-online laid out like amityonline.com (server components)

export function AmitySection({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1330px] px-4 py-8 font-sans sm:px-6 sm:py-11 lg:px-8">{children}</div>
    </section>
  );
}

export function AmityAccreditations() {
  return (
    <AmitySection>
      <h2 className="border-b border-[#cfd4dc] pb-4 text-[23px] font-bold leading-tight text-[#1a325d] sm:text-[32px]">Globally Accredited. Trusted. Future-Ready.</h2>
      <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 lg:grid-cols-6">
        {AMITY_ACCREDITATIONS.map((a, i) => (
          <li key={a.image}>
            <LpReveal delay={i * 0.05} className="text-center">
              <div className="relative h-[104px] rounded-2xl bg-[#f4f8fb] sm:h-[128px]">
                <Image src={`${AMITY_IMG}/accreditations/${a.image}.webp`} alt="" fill sizes="180px" className="object-contain px-5 py-6" />
              </div>
              <h3 className="mt-3 text-[16px] font-semibold leading-snug text-[#1a325d] sm:text-[18px]">{a.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.65] text-[#333] sm:text-[13.5px]">{a.text}</p>
            </LpReveal>
          </li>
        ))}
      </ul>
    </AmitySection>
  );
}

export function AmityKnowledgeHub() {
  return (
    <AmitySection>
      <h2 className="text-[22px] font-bold leading-tight text-[#1a325d] sm:text-[27px]">Knowledge Hub: Amity Online</h2>
      <div className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {AMITY_ARTICLES.map((a) => (
          <a
            key={a.url}
            href={a.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="group flex w-[76%] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.22)] transition-shadow duration-300 hover:shadow-[0_12px_24px_-6px_rgba(26,50,93,0.4)] sm:w-[44%] lg:w-auto"
          >
            <div className="relative aspect-[1.4] overflow-hidden bg-[#eef2f8]">
              <Image src={`${AMITY_IMG}/knowledge-hub/${a.image}.webp`} alt="" fill sizes="(max-width: 640px) 76vw, (max-width: 1024px) 44vw, 290px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-3.5">
              <p className="flex items-center gap-2 text-[13.5px] text-[#5b6472]">
                <Calendar className="h-4 w-4 text-[#1a325d]" /> {a.date}
              </p>
              <h3 className="mt-2 line-clamp-3 text-[15.5px] font-medium leading-[1.5] text-[#111] group-hover:text-[#1a325d]">{a.title}</h3>
            </div>
          </a>
        ))}
      </div>
    </AmitySection>
  );
}

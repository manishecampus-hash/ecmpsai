"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Banknote, Clock4 } from "lucide-react";
import { ApplyNowButton, BrochureButton } from "@/components/form/apply-now-modal";
import { CardCarousel } from "../shared/card-carousel";
import { AMITY_PROGRAMS, amityProgramImage, type AmityProgram } from "./amity-data";
import { useTabs } from "../shared/use-tabs";

const LEVELS = [
  { id: "all", label: "All Courses" },
  { id: "pg", label: "PG Courses" },
  { id: "ug", label: "UG Courses" },
] as const;
type Level = (typeof LEVELS)[number]["id"];
const LEVEL_IDS = LEVELS.map((l) => l.id);

const TOPICS = ["Trending", "Management", "Technology", "Arts & Humanities", "Commerce"] as const;
type Topic = (typeof TOPICS)[number];

const inr = new Intl.NumberFormat("en-IN");

function ProgramCard({ p }: { p: AmityProgram }) {
  return (
    <article className="group relative flex w-full flex-col rounded-[22px] bg-white p-3 pt-4 shadow-[0_2px_10px_rgba(26,50,93,0.2)] transition-shadow duration-300 hover:shadow-[0_12px_26px_-6px_rgba(26,50,93,0.35)]">
      {p.tag && (
        // Yellow ribbon with a notched end
        <span className="absolute -top-2.5 left-3 z-10 bg-[#ffc907] py-1 pl-4 pr-7 text-[13px] font-semibold text-[#1a325d] [clip-path:polygon(0_0,100%_0,calc(100%-9px)_50%,100%_100%,0_100%)]">
          {p.tag}
        </span>
      )}
      <div className="relative aspect-[1.5] overflow-hidden rounded-[20px] border border-[#ffc907] bg-[#eef2f8]">
        <Image
          src={amityProgramImage(p.id)}
          alt={p.title}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 290px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {p.partner && (
          <span className="absolute bottom-0 right-0 rounded-tl-xl bg-white px-3 py-1.5 text-center leading-tight">
            {p.partner[0] && <span className="block text-[10px] text-[#4a5568]">{p.partner[0]}</span>}
            <span className="block text-[13px] font-extrabold text-[#1a325d]">{p.partner[1]}</span>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <h3 className="text-[17px] font-semibold leading-[1.3] text-[#111]">{p.title}</h3>
        <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1.5 pt-4 text-[13.5px] text-[#4a5568]">
          <span className="inline-flex items-center gap-1.5">
            <Clock4 className="h-[18px] w-[18px] text-[#1a325d]" /> {p.months} months
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Banknote className="h-[18px] w-[18px] text-[#1a325d]" /> INR {inr.format(p.fee)}
          </span>
        </p>
        <BrochureButton
          programName={p.title}
          className="mt-4 h-11 w-full rounded-[10px] bg-[#1a325d] text-[14.5px] font-bold text-white transition-colors hover:bg-[#ffc907] hover:text-[#1a325d]"
        >
          Get Brochure
        </BrochureButton>
      </div>
    </article>
  );
}

/** "Discover Our In-Demand Online Programs": level tabs, topic pills and a card row */
export function AmityPrograms() {
  const [level, setLevel] = useState<Level>("all");
  const [topic, setTopic] = useState<Topic>("Trending");
  const { tab, panel } = useTabs(LEVEL_IDS, level, setLevel);

  const list = AMITY_PROGRAMS.filter(
    (p) => (level === "all" || p.level === level) && (topic === "Trending" ? Boolean(p.tag) : p.domain === topic),
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cfd4dc] pb-4">
        <h2 className="text-[22px] font-bold leading-tight text-[#1a325d] sm:text-[27px]">Discover Our In-Demand Online Programs</h2>
        <ApplyNowButton className="hidden h-11 rounded-[10px] bg-[#1a325d] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#ffc907] hover:text-[#1a325d] sm:block">
          Get Free Counselling
        </ApplyNowButton>
      </div>

      <div role="tablist" aria-label="Programme level" className="mt-4 flex gap-6 sm:gap-9">
        {LEVELS.map((l) => (
          <button
            key={l.id}
            {...tab(l.id)}
            className={`whitespace-nowrap border-b-2 pb-1 text-[14.5px] outline-none transition-colors focus-visible:border-[#ffc907] sm:text-[16px] ${
              l.id === level ? "border-[#1a325d] font-bold text-[#1a325d]" : "border-transparent text-[#3b4d6e] hover:text-[#1a325d]"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="-mx-4 mb-4 mt-3 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={t === topic}
            onClick={() => setTopic(t)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] transition-colors ${t === topic ? "bg-[#dfe6f5] font-semibold text-[#1a325d]" : "text-[#4a5568] hover:bg-[#f1f4fa]"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div {...panel} key={`${level}-${topic}`}>
        <CardCarousel label="Amity Online programmes" arrows="round" itemClassName="w-[80%] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
          {list.map((p) => (
            <ProgramCard key={p.id} p={p} />
          ))}
        </CardCarousel>
      </div>
    </>
  );
}

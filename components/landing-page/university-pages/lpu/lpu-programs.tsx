"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Clock4 } from "lucide-react";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import { CardCarousel } from "../shared/card-carousel";
import { LpuHeading } from "./lpu-heading";
import { LPU_PROGRAMS, lpuProgramImage, type LpuLevel, type LpuProgram } from "./lpu-data";
import { useTabs } from "../shared/use-tabs";

const TABS: { id: LpuLevel; label: string; note: string }[] = [
  { id: "pg", label: "PG Programs", note: "(After Graduation)" },
  { id: "ug", label: "UG Programs", note: "(After 12th)" },
  { id: "diploma", label: "Diploma Programs", note: "(After 12th)" },
];
const TAB_IDS = TABS.map((t) => t.id);

const inr = new Intl.NumberFormat("en-IN");

function ProgramCard({ p }: { p: LpuProgram }) {
  return (
    <article className="group flex w-full flex-col bg-white shadow-[0_8px_18px_-4px_rgba(0,0,0,0.16)] transition-shadow duration-300 hover:shadow-[0_14px_28px_-6px_rgba(0,0,0,0.26)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-[#f5f5f5]">
        <Image
          src={lpuProgramImage(p.id)}
          alt={`Online ${p.name} at LPU`}
          fill
          sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="bg-[#fadbc6] px-2.5 py-1.5 text-[15px] font-bold text-[#c2560a]">{p.title}</h3>
        <p className="mt-2.5 text-[16px] text-[#222]">{p.name}</p>
        <p className="mt-2.5 flex items-center justify-between gap-2 text-[13.5px] text-[#444]">
          <span className="inline-flex items-center gap-1.5">
            <Clock4 className="h-4 w-4" /> {p.years} {p.years === 1 ? "Year" : "Years"}
          </span>
          <span>
            Fee <b>₹ {inr.format(p.perSemester)}</b> Per Sem.
          </span>
        </p>
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-2 border-t border-[#ddd] pt-4">
            <ApplyNowButton className="h-9 shrink-0 rounded border border-[#f58220] px-3.5 text-[13px] font-bold text-[#c2560a] transition-colors hover:bg-[#f58220] hover:text-white">
              Apply Now
            </ApplyNowButton>
            <span className="flex h-9 min-w-0 items-center overflow-hidden whitespace-nowrap rounded border border-[#0a66c2] text-[11px] text-[#444]">
              <span className="hidden px-2 min-[480px]:inline">With the Power of</span>
              <span className="flex h-full items-center bg-[#0a66c2] px-2 font-bold text-white">LinkedIn Learning</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

/** "Explore Best Online Degree Programs In India": PG / UG / Diploma tabs over a card row */
export function LpuPrograms() {
  const [level, setLevel] = useState<LpuLevel>("pg");
  const { tab, panel } = useTabs(TAB_IDS, level, setLevel);

  return (
    <>
      <LpuHeading bold="Explore Best Online Degree Programs In India" className="mb-5 text-center sm:mb-7" />
      <CardCarousel
        label="LPU Online programmes"
        arrows="square"
        panel={panel}
        panelKey={level}
        itemClassName="w-[84%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
        header={
          <div role="tablist" aria-label="Programme level" className="mx-auto flex w-full max-w-[630px] border-2 border-[#f58220]">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                {...tab(t.id)}
                className={`flex-1 px-1.5 py-2 text-center text-[12.5px] leading-tight outline-none transition-colors duration-300 focus-visible:underline sm:text-[15px] ${i > 0 ? "border-l-2 border-[#f58220]" : ""} ${
                  t.id === level ? "bg-[#f58220] font-bold text-white" : "bg-white text-[#5f6673] hover:text-[#c2560a]"
                }`}
              >
                {t.label}
                <span className="mt-0.5 block text-[10.5px] sm:text-[11.5px]">{t.note}</span>
              </button>
            ))}
          </div>
        }
      >
        {LPU_PROGRAMS.filter((p) => p.level === level).map((p) => (
          <ProgramCard key={p.id} p={p} />
        ))}
      </CardCarousel>
    </>
  );
}

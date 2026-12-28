"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Award, CalendarDays, MonitorPlay, type LucideIcon } from "lucide-react";
import { ApplyNowButton, BrochureButton } from "@/components/form/apply-now-modal";
import { ATLAS_PROGRAMS, type AtlasProgram } from "./atlas-data";
import { ATLAS_IMG } from "../shared/assets";
import { useTabs } from "../shared/use-tabs";

const FILTERS = [
  { id: "all", label: "All Programs" },
  { id: "degree", label: "Degree Programs" },
  { id: "short", label: "Short Courses" },
] as const;
type Filter = (typeof FILTERS)[number]["id"];
const FILTER_IDS = FILTERS.map((f) => f.id);

function Fact({ icon: Icon, label, value, className = "" }: { icon: LucideIcon; label: string; value: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] border border-black/50 text-[#292d32] sm:h-11 sm:w-11">
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </span>
      <div className="min-w-0 leading-[1.45]">
        <dt className="text-[14px] font-semibold text-black sm:text-[15.5px]">{label}</dt>
        <dd className="text-[13.5px] font-medium text-black/60 sm:text-[15.5px]">{value}</dd>
      </div>
    </div>
  );
}

function ProgramCard({ p }: { p: AtlasProgram }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-[#342b7c]/40 bg-white p-2 transition-shadow duration-300 hover:shadow-[0_22px_44px_-24px_rgba(52,43,124,0.55)]">
      <div className="relative aspect-[2.08] overflow-hidden rounded-lg bg-[#eef0f2]">
        {/* The artwork carries the programme's name on its left side, so it stays anchored there */}
        <Image src={`${ATLAS_IMG}/programs/${p.id}.webp`} alt={`${p.title} at ATLAS SkillTech University`} fill sizes="(max-width: 768px) 92vw, 410px" className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col px-2.5 pb-3 pt-4">
        <h3 className="text-[21px] font-medium text-[#342b7c] sm:text-[24px]">{p.title}</h3>
        <p className="mt-2 text-[14.5px] leading-[1.5] text-black/60 sm:text-[16px]">{p.text}</p>
        <dl className="mb-6 mt-6 grid grid-cols-2 gap-x-3 gap-y-5">
          <Fact icon={CalendarDays} label="Duration" value={p.duration} />
          <Fact icon={MonitorPlay} label="Format" value={p.format} />
          <Fact icon={Award} label="What You’ll Gain" value={p.gain} className="col-span-2" />
        </dl>
        <div className="mt-auto grid grid-cols-2 items-center gap-2">
          <ApplyNowButton className="inline-flex h-11 items-center justify-center gap-2 rounded-full text-[15px] font-medium text-[#342b7c] transition-colors hover:bg-[#342b7c]/10 sm:text-[16px]">
            Apply Now <ArrowUpRight className="h-4 w-4" />
          </ApplyNowButton>
          <BrochureButton programName={p.title} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#342b7c] text-[15px] font-medium text-white transition-colors hover:bg-[#028c99] sm:text-[16px]">
            Get Brochure <ArrowUpRight className="h-4 w-4" />
          </BrochureButton>
        </div>
      </div>
    </article>
  );
}

/** "Online Programs for Every Stage": filter pills over the programme cards */
export function AtlasPrograms() {
  const [filter, setFilter] = useState<Filter>("all");
  const { tab, panel } = useTabs(FILTER_IDS, filter, setFilter);

  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1330px] px-4 py-10 font-sans sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2>
            <span className="block text-[21px] font-medium text-[#222]/80 sm:text-[30px]">Online Programs</span>
            <span className="block text-[34px] font-bold leading-[1.2] text-[#342b7c] [font-family:var(--font-atlas-serif),Georgia,serif] sm:text-[52px]">for Every Stage</span>
          </h2>
          <div role="tablist" aria-label="Programme type" className="-mx-4 flex gap-2.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                {...tab(f.id)}
                className={`h-11 shrink-0 rounded-full border px-4 text-[14px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#02a7b6] sm:text-[16px] ${
                  f.id === filter ? "border-[#342b7c] bg-[#342b7c] text-white" : "border-black/40 bg-white text-black hover:border-[#342b7c] hover:text-[#342b7c]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div {...panel} className="mt-7 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {ATLAS_PROGRAMS.filter((p) => filter === "all" || p.type === filter).map((p) => (
            <ProgramCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

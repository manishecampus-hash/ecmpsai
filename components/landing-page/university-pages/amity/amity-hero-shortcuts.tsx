import React from "react";
import Image from "next/image";
import { amityProgramImage } from "./amity-data";

const AMITY_SHORTCUTS = [
  { id: "bba", title: "BBA", note: "2 Specializations" },
  { id: "mca", title: "MCA", note: "6 Specializations" },
  { id: "mba-career-restart", title: "MBA", note: "Career Restart Pathway" },
  { id: "mba-construction", title: "MBA", note: "Construction Project Mgmt" },
];

/** Four programme photos in the Amity hero, linking to the programme section */
export function AmityHeroShortcuts() {
  return (
    <ul className="mt-6 grid max-w-[580px] grid-cols-4 gap-2 sm:gap-4">
      {AMITY_SHORTCUTS.map((s) => (
        <li key={s.id}>
          <a href="#programs" className="block h-full overflow-hidden rounded-xl border-2 border-white bg-[#1a325d] text-center transition-colors hover:border-[#ffc907]">
            <span className="relative block aspect-[1.55]">
              <Image src={amityProgramImage(s.id)} alt="" fill sizes="140px" loading="eager" className="object-cover" />
            </span>
            <span className="block px-1 pt-1.5 text-[13px] font-semibold text-white sm:text-[15px]">{s.title}</span>
            <span className="block px-1 pb-2 text-[9.5px] leading-tight text-white/90 sm:text-[11px]">{s.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

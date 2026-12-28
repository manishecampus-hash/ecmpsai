"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ATLAS_IMG } from "../shared/assets";
import { ATLAS_LEADERS, type AtlasLeader } from "./atlas-data";
import { AtlasHeading, AtlasProgress } from "./atlas-heading";

const TEAMS = [
  { id: "advisory", label: "Advisory Team" },
  { id: "leadership", label: "Leadership Team" },
] as const;

const photo = (l: AtlasLeader) => `${ATLAS_IMG}/leaders/${l.id}.webp`;

/** "Led by Visionaries, Built for You": a looping coverflow; the pills narrow it to one team (press again for everyone) */
export function AtlasLeaders() {
  const [team, setTeam] = useState<AtlasLeader["team"] | null>(null);
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

  const people = team ? ATLAS_LEADERS.filter((l) => l.team === team) : ATLAS_LEADERS;
  const count = people.length;
  const move = (by: number) => setIndex((i) => (i + by + count) % count);

  return (
    <section className="overflow-hidden bg-[#0a0a0a]">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-12 font-sans sm:px-6 sm:py-16">
        <AtlasHeading small="Led by Visionaries," big="Built for You" />
        <div className="mt-5 flex gap-3">
          {TEAMS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={team === t.id}
              onClick={() => {
                setTeam(team === t.id ? null : t.id);
                setIndex(0);
              }}
              className={`h-11 rounded-full border border-white px-4 text-[14px] font-medium transition-colors sm:text-[16px] ${team === t.id ? "bg-white text-black" : "text-white hover:bg-white/20"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Advisory and leadership team"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touchX.current ?? 0);
            if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
          }}
          className="relative isolate mt-6 h-[430px] touch-pan-y overflow-hidden [--step:300px] [perspective:1200px] sm:mt-10 sm:h-[600px] sm:[--step:406px]"
        >
          {/* The current photo, blurred, as the backdrop */}
          <div aria-hidden className="absolute inset-0 -z-10 hidden sm:block">
            <Image key={people[index].id} src={photo(people[index])} alt="" fill sizes="64px" className="scale-110 object-cover opacity-60 blur-[50px]" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a_0%,transparent_22%,transparent_78%,#0a0a0a_100%)]" />
          </div>

          {people.map((l, i) => {
            // Signed distance from the middle card, going round the shorter way
            const offset = ((i - index + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
            const distance = Math.abs(offset);
            if (distance > 3) return null;
            const active = offset === 0;
            return (
              <div
                key={l.id}
                aria-hidden={!active}
                onClick={active ? undefined : () => setIndex(i)}
                style={{
                  transform: `translate(-50%, -50%) translateX(calc(var(--step) * ${offset})) rotateY(${-16 * Math.sign(offset)}deg) scale(${active ? 1 : 0.87})`,
                  zIndex: 5 - distance,
                  opacity: distance > 2 ? 0 : 1,
                }}
                className={`absolute left-1/2 top-1/2 h-[400px] w-[290px] overflow-hidden rounded-[20px] bg-[#181818] transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:h-[450px] sm:w-[310px] ${active ? "" : "cursor-pointer"}`}
              >
                <Image src={photo(l)} alt={active ? l.name : ""} fill sizes="310px" className="object-cover object-top" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-black via-black/75 to-transparent px-4 pb-6 pt-24 text-center text-white">
                  <p className="text-[23px] font-semibold leading-tight text-white sm:text-[25px]">{l.name}</p>
                  <span className="my-3 h-px w-9 bg-white/70" />
                  <p className="text-[14px] italic leading-tight text-white/90">{l.role}</p>
                  <span className="relative mt-3 block h-8 w-32">
                    <Image src={`${ATLAS_IMG}/leaders/${l.logo}.webp`} alt={active ? l.company : ""} fill sizes="128px" className="object-contain" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {people[index].name}, {people[index].role}, {people[index].company}
        </p>

        <div className="mt-6">
          <AtlasProgress value={((index + 1) / count) * 100} onMove={move} />
        </div>
      </div>
    </section>
  );
}

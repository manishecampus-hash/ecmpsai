import React from "react";
import Image from "next/image";
import { LpReveal, LpSection } from "./lp-ui";

// "About <University> Online" section for the single-university landing pages, laid out as on each
// university's eCampus microsite (gla / vgu / cu.ecampusapp.com):
//  - "points": centred heading with underline, intro paragraph, five icon points beside the campus photo (GLA, VGU)
//  - "split":  campus photo on the left, "ABOUT" label, heading and paragraphs on the right (CU)
// Colours come from the page theme: red-600 is GLA green on the GLA page and red on CU / VGU.

export interface LpAboutData {
  layout: "points" | "split";
  /** e.g. "VGU Online" (shown as "About VGU Online") or "Chandigarh University Online" */
  title: string;
  paragraphs: string[];
  /** "points" layout: up to five points, shown with the graduation cap, handshake, award, clipboard and star icons */
  points?: string[];
  image: string;
  imageAlt: string;
  /** "points" layout: centre the intro paragraph (VGU) instead of left-aligning it (GLA) */
  centerIntro?: boolean;
}

/** Solid icons as on the microsites (Font Awesome Free, CC BY 4.0), in the order the points use them */
export const ICONS: { viewBox: string; path: string }[] = [
  { viewBox: "0 0 640 512", path: "M622.34 153.2L343.4 67.5c-15.2-4.67-31.6-4.67-46.79 0L17.66 153.2c-23.54 7.23-23.54 38.36 0 45.59l48.63 14.94c-10.67 13.19-17.23 29.28-17.88 46.9C38.78 266.15 32 276.11 32 288c0 10.78 5.68 19.85 13.86 25.65L20.33 428.53C18.11 438.52 25.71 448 35.94 448h56.11c10.24 0 17.84-9.48 15.62-19.47L82.14 313.65C90.32 307.85 96 298.78 96 288c0-11.57-6.47-21.25-15.66-26.87.76-15.02 8.44-28.3 20.69-36.72L296.6 284.5c9.06 2.78 26.44 6.25 46.79 0l278.95-85.7c23.55-7.24 23.55-38.36 0-45.6zM352.79 315.09c-28.53 8.76-52.84 3.92-65.59 0l-145.02-44.55L128 384c0 35.35 85.96 64 192 64s192-28.65 192-64l-14.18-113.47-145.03 44.56z" }, // cap
  { viewBox: "0 0 640 512", path: "M434.7 64h-85.9c-8 0-15.7 3-21.6 8.4l-98.3 90c-.1.1-.2.3-.3.4-16.6 15.6-16.3 40.5-2.1 56 12.7 13.9 39.4 17.6 56.1 2.7.1-.1.3-.1.4-.2l79.9-73.2c6.5-5.9 16.7-5.5 22.6 1 6 6.5 5.5 16.6-1 22.6l-26.1 23.9L504 313.8c2.9 2.4 5.5 5 7.9 7.7V128l-54.6-54.6c-5.9-6-14.1-9.4-22.6-9.4zM544 128.2v223.9c0 17.7 14.3 32 32 32h64V128.2h-96zm48 223.9c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zM0 384h64c17.7 0 32-14.3 32-32V128.2H0V384zm48-63.9c8.8 0 16 7.2 16 16s-7.2 16-16 16-16-7.2-16-16c0-8.9 7.2-16 16-16zm435.9 18.6L334.6 217.5l-30 27.5c-29.7 27.1-75.2 24.5-101.7-4.4-26.9-29.4-24.8-74.9 4.4-101.7L289.1 64h-83.8c-8.5 0-16.6 3.4-22.6 9.4L128 128v223.9h18.3l90.5 81.9c27.4 22.3 67.7 18.1 90-9.3l.2-.2 17.9 15.5c15.9 13 39.4 10.5 52.3-5.4l31.4-38.6 5.4 4.4c13.7 11.1 33.9 9.1 45-4.7l9.5-11.7c11.2-13.8 9.1-33.9-4.6-45.1z" }, // handshake
  { viewBox: "0 0 384 512", path: "M97.12 362.63c-8.69-8.69-4.16-6.24-25.12-11.85-9.51-2.55-17.87-7.45-25.43-13.32L1.2 448.7c-4.39 10.77 3.81 22.47 15.43 22.03l52.69-2.01L105.56 507c8 8.44 22.04 5.81 26.43-4.96l52.05-127.62c-10.84 6.04-22.87 9.58-35.31 9.58-19.5 0-37.82-7.59-51.61-21.37zM382.8 448.7l-45.37-111.24c-7.56 5.88-15.92 10.77-25.43 13.32-21.07 5.64-16.45 3.18-25.12 11.85-13.79 13.78-32.12 21.37-51.62 21.37-12.44 0-24.47-3.55-35.31-9.58L252 502.04c4.39 10.77 18.44 13.4 26.43 4.96l36.25-38.28 52.69 2.01c11.62.44 19.82-11.27 15.43-22.03zM263 340c15.28-15.55 17.03-14.21 38.79-20.14 13.89-3.79 24.75-14.84 28.47-28.98 7.48-28.4 5.54-24.97 25.95-45.75 10.17-10.35 14.14-25.44 10.42-39.58-7.47-28.38-7.48-24.42 0-52.83 3.72-14.14-.25-29.23-10.42-39.58-20.41-20.78-18.47-17.36-25.95-45.75-3.72-14.14-14.58-25.19-28.47-28.98-27.88-7.61-24.52-5.62-44.95-26.41-10.17-10.35-25-14.4-38.89-10.61-27.87 7.6-23.98 7.61-51.9 0-13.89-3.79-28.72.25-38.89 10.61-20.41 20.78-17.05 18.8-44.94 26.41-13.89 3.79-24.75 14.84-28.47 28.98-7.47 28.39-5.54 24.97-25.95 45.75-10.17 10.35-14.15 25.44-10.42 39.58 7.47 28.36 7.48 24.4 0 52.82-3.72 14.14.25 29.23 10.42 39.59 20.41 20.78 18.47 17.35 25.95 45.75 3.72 14.14 14.58 25.19 28.47 28.98C104.6 325.96 106.27 325 121 340c13.23 13.47 33.84 15.88 49.74 5.82a39.676 39.676 0 0 1 42.53 0c15.89 10.06 36.5 7.65 49.73-5.82zM97.66 175.96c0-53.03 42.24-96.02 94.34-96.02s94.34 42.99 94.34 96.02-42.24 96.02-94.34 96.02-94.34-42.99-94.34-96.02z" }, // award
  { viewBox: "0 0 384 512", path: "M336 64h-80c0-35.3-28.7-64-64-64s-64 28.7-64 64H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48zM96 424c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm0-96c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm0-96c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24zm96-192c13.3 0 24 10.7 24 24s-10.7 24-24 24-24-10.7-24-24 10.7-24 24-24zm128 368c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16zm0-96c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16zm0-96c0 4.4-3.6 8-8 8H168c-4.4 0-8-3.6-8-8v-16c0-4.4 3.6-8 8-8h144c4.4 0 8 3.6 8 8v16z" }, // clipboard
  { viewBox: "0 0 576 512", path: "M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z" }, // star
];

export function LpAbout({ data }: { data: LpAboutData }) {
  return data.layout === "split" ? <AboutSplit data={data} /> : <AboutPoints data={data} />;
}

function AboutPoints({ data }: { data: LpAboutData }) {
  const [intro, ...rest] = data.paragraphs;
  return (
    <LpSection>
      <div className="mx-auto max-w-6xl text-slate-700">
        <LpReveal className="text-center">
          <h2 className="relative inline-block max-w-full truncate pb-2 align-bottom text-[clamp(20px,5vw,22px)] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            <span className="text-red-600">About</span> {data.title}
            <span aria-hidden className="absolute inset-x-0.5 bottom-0 h-[1.5px] bg-red-600" />
          </h2>
        </LpReveal>

        {intro && (
          <LpReveal delay={0.05}>
            {/* Phones: 2 lines, the rest cut with "…" */}
            <p className={`mt-4 line-clamp-2 text-[15px] ${data.centerIntro ? "text-center" : ""} leading-[1.65] sm:mt-5 sm:line-clamp-none sm:text-base`}>{intro}</p>
          </LpReveal>
        )}
        {rest.map((p) => (
          <p key={p.slice(0, 24)} className={`mt-3 hidden text-base leading-[1.65] sm:block ${data.centerIntro ? "text-center" : ""}`}>
            {p}
          </p>
        ))}

        <div className="mt-7 grid grid-cols-1 gap-7 sm:mt-10 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          <ul className="flex flex-col gap-4 sm:gap-5">
            {(data.points ?? []).slice(0, ICONS.length).map((text, i) => (
              <LpReveal key={text} delay={0.05 * i} distance={10}>
                <li className="flex items-start gap-[15px]">
                  <span className="flex h-[30px] w-[35px] shrink-0 items-center justify-center">
                    <svg aria-hidden viewBox={ICONS[i].viewBox} className="h-full w-full fill-red-600">
                      <path d={ICONS[i].path} />
                    </svg>
                  </span>
                  <p className="text-[15px] leading-[1.65] sm:text-base">{text}</p>
                </li>
              </LpReveal>
            ))}
          </ul>

          {/* Desktop: the photo is exactly as tall as the points beside it */}
          <LpReveal delay={0.1} className="lg:h-full">
            <div className="relative aspect-[5/3] w-full overflow-hidden rounded-[10px] bg-slate-100 lg:aspect-auto lg:h-full lg:min-h-[300px]">
              <Image src={data.image} alt={data.imageAlt} fill sizes="(max-width: 1024px) 92vw, 600px" quality={75} className="object-cover" />
            </div>
          </LpReveal>
        </div>
      </div>
    </LpSection>
  );
}

function AboutSplit({ data }: { data: LpAboutData }) {
  return (
    <LpSection>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
        <LpReveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.5)]">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(max-width: 1024px) 92vw, 560px" quality={75} className="object-cover" />
          </div>
        </LpReveal>

        <LpReveal delay={0.05} className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-wide text-red-600">About</p>
          <h2 className="mt-1 truncate pb-0.5 text-[clamp(20px,5vw,22px)] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[28px]">
            {data.title}
          </h2>
          {data.paragraphs.map((p) => (
            // Phones: 3 lines per paragraph, the rest cut with "…"
            <p key={p.slice(0, 24)} className="mt-3 line-clamp-3 text-[15px] leading-[1.7] sm:mt-4 sm:line-clamp-none sm:text-base">
              {p}
            </p>
          ))}
        </LpReveal>
      </div>
    </LpSection>
  );
}

export default LpAbout;

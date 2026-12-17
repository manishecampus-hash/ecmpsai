import React from "react";
import Image from "next/image";
import HighlightedTitle from "./highlighted-title";
import { cn } from "@/lib/utils";

// Shared frame for every landing-page section: same width, rhythm and heading style.
// No client JS here, so sections built from these render on the server.

export function LpSection({
  id,
  tone = "white",
  children,
  className = "",
  innerClassName,
}: {
  id?: string;
  tone?: "white" | "muted";
  children: React.ReactNode;
  className?: string;
  /** Extra classes for the inner content box (e.g. a smaller top padding) */
  innerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={`relative w-full scroll-mt-20 ${tone === "muted" ? "bg-slate-50" : "bg-white"} ${className}`}
    >
      <div className={cn("mx-auto w-full max-w-7xl px-4 py-8 font-sans sm:px-6 sm:py-11 lg:px-8", innerClassName)}>{children}</div>
    </section>
  );
}

export function LpHeading({
  heading,
  description,
  eyebrow,
  descriptionClassName = "text-[15px]",
  className,
  mobileHeading,
}: {
  heading: string;
  /** Shorter heading for phones & tablets (below lg), when `heading` would be cut with "…" there */
  mobileHeading?: string;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  /** Mobile-only sizing/wrapping for the description (sm and up always use text-base) */
  descriptionClassName?: string;
  /** Extra classes for the heading block (e.g. a smaller bottom margin) */
  className?: string;
}) {
  return (
    <div className={cn("mx-auto mb-6 max-w-3xl text-center sm:mb-8", className)}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-700">
          {eyebrow}
        </p>
      )}
      {/* Phones: a heading that fits stays on one line; a longer one wraps (balanced) instead of running off-screen */}
      {/* GLA / CU / VGU pages: always one line, cut with "…" if it doesn't fit */}
      <h2 className="text-balance text-[clamp(20px,5vw,22px)] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lp:truncate lp:pb-0.5">
        {mobileHeading ? (
          <>
            <span className="lg:hidden">
              <HighlightedTitle text={mobileHeading} fallbackLastWord highlightClassName="text-red-600" />
            </span>
            <span className="hidden lg:inline">
              <HighlightedTitle text={heading} fallbackLastWord highlightClassName="text-red-600" />
            </span>
          </>
        ) : (
          <HighlightedTitle text={heading} fallbackLastWord highlightClassName="text-red-600" />
        )}
      </h2>
      {description && (
        // GLA / CU / VGU pages: at most 2 lines, the rest cut with "…"
        <p className={`mx-auto mt-3 max-w-2xl leading-relaxed text-slate-600 sm:text-base lp:line-clamp-2 ${descriptionClassName}`}>
          {description}
        </p>
      )}
    </div>
  );
}

/** Fades content up as it scrolls into view (pure CSS — see LP_REVEAL_CSS) */
export function LpReveal({
  children,
  className,
  delay = 0,
  duration = 0.45,
  distance = 14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
}) {
  const style = {
    "--lp-reveal-delay": Math.min(delay, 0.4),
    "--lp-reveal-distance": `${distance}px`,
    "--lp-reveal-length": duration / 0.45,
  } as React.CSSProperties;
  return (
    <div className={`lp-reveal ${className ?? ""}`} style={style}>
      {children}
    </div>
  );
}

/**
 * Scroll-driven reveal for LpReveal, rendered once by the landing-page template.
 * Runs on the compositor with no JavaScript; browsers without scroll timelines
 * simply show the content without the fade.
 */
export const LP_REVEAL_CSS = `
  @keyframes lp-reveal { from { opacity: 0; translate: 0 var(--lp-reveal-distance, 14px); } }
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      .lp-reveal {
        animation: lp-reveal cubic-bezier(0.22, 1, 0.36, 1) both;
        animation-timeline: view();
        animation-range: entry calc(var(--lp-reveal-delay, 0) * 40%) entry calc((45% + var(--lp-reveal-delay, 0) * 40%) * var(--lp-reveal-length, 1));
      }
    }
  }
`;

/** Seamless right-to-left logo strip (the list is doubled and the track moves by half) */
export function LogoMarquee({
  logos,
  speed = 30,
  size = "md",
  showNames = false,
  compact = false,
  uniform = false,
}: {
  /**
   * `scale` (optional, per logo): enlarges a logo whose file has wide transparent margins.
   * `stat`: shown as large text in place of the artwork for a badge that has no logo file (e.g. "801+").
   */
  logos: { logo?: string; name?: string; scale?: number; stat?: string }[];
  speed?: number;
  size?: "sm" | "md";
  /** Show each logo's name underneath it (taller tiles) */
  showNames?: boolean;
  /** With `showNames`: shorter tiles and strip padding (e.g. CU / VGU rankings) */
  compact?: boolean;
  /** Same-size tiles with every logo fitted into the same box (company logos of mixed shapes) */
  uniform?: boolean;
}) {
  const tile = showNames
    ? compact
      ? "h-[104px] w-40 flex-col gap-2 py-3 sm:h-28 sm:w-44"
      : "h-36 w-44 flex-col gap-3 py-4 sm:h-40 sm:w-52"
    : uniform
      ? "h-20 w-40 overflow-hidden shadow-[0_6px_18px_-14px_rgba(15,23,42,0.35)] sm:h-24 sm:w-48"
      : size === "sm" ? "h-16 w-32 sm:h-[72px] sm:w-36" : "h-20 w-40 sm:h-24 sm:w-48";
  const img = showNames
    ? compact ? "max-h-11 sm:max-h-12" : "max-h-16 sm:max-h-[72px]"
    : size === "sm" ? "max-h-9 sm:max-h-10" : "max-h-12 sm:max-h-14";
  const base = logos.length < 6 ? [...logos, ...logos, ...logos] : logos;
  // Edge fade. Safari needs the -webkit- mask and its own compositing layer,
  // otherwise the moving strip inside the mask may not repaint.
  const fade = "linear-gradient(to right, transparent, black 7%, black 93%, transparent)";
  return (
    <div
      className={`relative isolate overflow-hidden rounded-2xl border border-slate-200 bg-white ${compact ? "py-4 sm:py-5" : "py-6 sm:py-8"}`}
      style={{ WebkitMaskImage: fade, maskImage: fade, transform: "translateZ(0)" }}
    >
      <div
        className="lp-marquee flex w-max items-center"
        style={{ "--lp-marquee-duration": `${speed}s` } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5" aria-hidden={copy === 1}>
            {base.map((p, i) => (
              <div
                key={`${copy}-${i}`}
                className={`flex shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-white px-4 transition-colors hover:border-red-200 ${tile}`}
              >
                {!p.logo ? (
                  <span className="flex h-11 items-center text-[26px] font-black leading-none tracking-tight text-red-600 sm:h-12">{p.stat}</span>
                ) : uniform ? (
                  <span className="relative block h-11 w-28 sm:h-12 sm:w-32">
                    <Image
                      src={p.logo}
                      alt={copy === 0 ? p.name || "" : ""}
                      fill
                      sizes="128px"
                      loading="eager"
                      className="object-contain"
                      style={p.scale ? { transform: `scale(${p.scale})` } : undefined}
                    />
                  </span>
                ) : (
                  <Image
                    src={p.logo}
                    alt={copy === 0 ? p.name || "" : ""}
                    width={160}
                    height={64}
                    // Eager: lazy loading waits until a tile slides into view, so phones showed empty tiles
                    loading="eager"
                    className={`h-auto w-auto max-w-full object-contain ${img}`}
                    style={p.scale ? { transform: `scale(${p.scale})` } : undefined}
                  />
                )}
                {showNames && p.name && (
                  <span className="text-center text-[12.5px] font-semibold leading-tight text-slate-700 sm:text-[13px]">
                    {p.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @-webkit-keyframes lp-marquee { from { -webkit-transform: translate3d(0, 0, 0); transform: translate3d(0, 0, 0); } to { -webkit-transform: translate3d(-50%, 0, 0); transform: translate3d(-50%, 0, 0); } }
        @keyframes lp-marquee { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-50%, 0, 0); } }
        .lp-marquee {
          -webkit-animation: lp-marquee var(--lp-marquee-duration, 30s) linear infinite;
          animation: lp-marquee var(--lp-marquee-duration, 30s) linear infinite;
          will-change: transform;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }
        .lp-marquee:hover { -webkit-animation-play-state: paused; animation-play-state: paused; }
        /* macOS / iOS "Reduce motion": keep the logos moving, just slower (previously it stopped completely) */
        @media (prefers-reduced-motion: reduce) {
          .lp-marquee {
            -webkit-animation-duration: calc(var(--lp-marquee-duration, 30s) * 2.5);
            animation-duration: calc(var(--lp-marquee-duration, 30s) * 2.5);
          }
        }
      `}</style>
    </div>
  );
}

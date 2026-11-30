"use client";

import { useId, type CSSProperties } from "react";

interface GiftFabProps {
  onClick: () => void;
  /** Fixed-position classes for the floating launcher; defaults to the dashboard placement */
  positionClassName?: string;
  /** Render as a compact icon tile inside the dashboard top bar */
  inline?: boolean;
  title?: string;
  ariaLabel?: string;
}

// Flat, solid "party" palette — no gradients. Change colours here only.
const C = {
  box: "#7C3AED",
  boxShade: "#6D28D9",
  lid: "#8B5CF6",
  ribbon: "#EC4899",
  ribbonLight: "#F9A8D4",
  ribbonDark: "#BE185D",
  coin: "#FBBF24",
  coinEdge: "#D97706",
  coinRing: "#FDE68A",
  coinText: "#78350F",
  sparkle: "#F59E0B",
};

// Confetti that bursts out with the coin: starts at the box mouth, flies by (dx, dy)
const CONFETTI = [
  { dx: -11, dy: -8, c: "#EC4899", rect: true },
  { dx: 11, dy: -9, c: "#0EA5E9", rect: false },
  { dx: -8, dy: -14, c: "#F59E0B", rect: false },
  { dx: 9, dy: -15, c: "#10B981", rect: true },
  { dx: -13, dy: 1, c: "#0EA5E9", rect: true },
  { dx: 13, dy: 2, c: "#EC4899", rect: false },
];

// Twinkling sparkles around the gift while it rests (x, y, scale, delay)
const TWINKLES = [
  { x: 27, y: 6, s: 1, d: 0 },
  { x: 4.5, y: 9, s: 0.75, d: 1.7 },
];

// 4-point star centred on 0,0
const STAR = "M0-3.2C.35-1 .99-.35 3.2 0 .99.35.35 1 0 3.2-.35 1-.99.35-3.2 0-.99-.35-.35-1 0-3.2Z";

/**
 * Flat violet gift with a pink bow. Each 3.4s: the box squashes, the lid pops,
 * a gold ₹ coin flies out and spins, confetti bursts, then everything settles. CSS-only.
 */
function GiftIcon({ className }: { className: string }) {
  // Unique id per instance (React 18 ids contain ":" which url(#…) dislikes)
  const mouth = `gfMouth${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg viewBox="0 0 32 32" className={`overflow-visible ${className}`} aria-hidden focusable="false">
      <defs>
        {/* The coin only shows once it's above the box, so it looks like it comes out of it */}
        <clipPath id={mouth}>
          <rect x="-10" y="-10" width="52" height="25.6" />
        </clipPath>
      </defs>

      <g className="gf-gift">
        {/* Box */}
        <rect x="7" y="15" width="18" height="12.5" rx="2.6" fill={C.box} />
        <rect x="7" y="15" width="18" height="2" fill={C.boxShade} />
        <rect x="8.7" y="18.5" width="1.4" height="6.5" rx="0.7" fill="#fff" opacity="0.35" />
        <rect x="14.4" y="15" width="3.2" height="12.5" fill={C.ribbon} />
        <rect x="14.4" y="15" width="1" height="12.5" fill={C.ribbonLight} />

        {/* Lid + bow (hinged at its left edge) */}
        <g className="gf-lid">
          <rect x="5.5" y="11" width="21" height="4.8" rx="1.6" fill={C.lid} />
          <rect x="6.5" y="11.7" width="6" height="1" rx="0.5" fill="#fff" opacity="0.4" />
          <rect x="14" y="11" width="4" height="4.8" fill={C.ribbon} />
          <path d="M16 11.2C12.4 4.8 6.8 7 10.6 11.2Z" fill={C.ribbon} />
          <path d="M16 11.2C19.6 4.8 25.2 7 21.4 11.2Z" fill={C.ribbon} />
          <path d="M15.3 10.6C13.2 7.4 10.4 8 11.6 10.4Z" fill={C.ribbonDark} />
          <path d="M16.7 10.6C18.8 7.4 21.6 8 20.4 10.4Z" fill={C.ribbonDark} />
          <circle cx="16" cy="10.9" r="1.8" fill={C.ribbon} stroke={C.ribbonDark} strokeWidth="0.6" />
        </g>
      </g>

      <g clipPath={`url(#${mouth})`}>
        <g className="gf-coin">
          <circle cx="16" cy="21" r="4.3" fill={C.coin} stroke={C.coinEdge} strokeWidth="0.8" />
          <circle cx="16" cy="21" r="3.1" fill="none" stroke={C.coinRing} strokeWidth="0.5" />
          <text x="16" y="23.1" textAnchor="middle" fontSize="6" fontWeight="800" fill={C.coinText}>
            ₹
          </text>
        </g>
      </g>

      {TWINKLES.map((t, i) => (
        <g key={i} transform={`translate(${t.x} ${t.y}) scale(${t.s})`}>
          <path className="gf-twinkle" d={STAR} fill={C.sparkle} style={{ animationDelay: `${t.d}s` }} />
        </g>
      ))}

      {CONFETTI.map((b, i) => {
        const style = { "--dx": `${b.dx}px`, "--dy": `${b.dy}px`, animationDelay: `${(i % 3) * 0.05}s` } as CSSProperties;
        return b.rect ? (
          <rect key={i} className="gf-bit" x="15" y="11.4" width="2.2" height="1.3" rx="0.3" fill={b.c} style={style} />
        ) : (
          <circle key={i} className="gf-bit" cx="16" cy="12" r="1.2" fill={b.c} style={style} />
        );
      })}
    </svg>
  );
}

/**
 * Animated gift trigger on a clean, solid tile.
 * Inline: square icon tile for the dashboard top bar. Floating: round white launcher fixed on the page.
 */
export default function GiftFab({
  onClick,
  positionClassName = "bottom-4 left-20",
  inline = false,
  title = "Click to spin for a scholarship reward",
  ariaLabel = "Open Spin & Win scholarship wheel",
}: GiftFabProps) {
  return (
    <>
      <button
        type="button"
        onClick={onClick}
        title={title}
        aria-label={ariaLabel}
        className={`group isolate flex flex-shrink-0 items-center justify-center border transition-[transform,box-shadow,background-color,border-color] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${
          inline
            ? "relative h-9 w-9 rounded-xl border-violet-200 bg-violet-50 shadow-sm hover:border-violet-300 hover:bg-violet-100 hover:shadow-md hover:shadow-violet-500/15"
            : `fixed ${positionClassName} z-40 h-14 w-14 rounded-full border-violet-100 bg-white shadow-[0_12px_28px_-8px_rgba(124,58,237,0.45)] hover:shadow-[0_18px_36px_-10px_rgba(124,58,237,0.55)] sm:h-16 sm:w-16`
        }`}
      >
        {/* Floating launcher: soft pulse ring */}
        {!inline && <span className="gf-ring pointer-events-none absolute inset-0 -z-10 rounded-full border-2 border-violet-400" aria-hidden />}

        <GiftIcon
          className={`transition-transform duration-300 ease-out group-hover:scale-110 ${inline ? "h-7 w-7" : "h-9 w-9 sm:h-10 sm:w-10"}`}
        />

        {/* "Reward waiting" dot */}
        <span className={`pointer-events-none absolute flex h-2.5 w-2.5 ${inline ? "-right-1 -top-1" : "right-0.5 top-0.5"}`} aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pink-500 ring-2 ring-white" />
        </span>
      </button>

      {/* The gift parts share one 3.4s cycle so they stay in sync */}
      <style jsx global>{`
        .gf-gift,
        .gf-lid,
        .gf-coin,
        .gf-bit,
        .gf-twinkle {
          transform-box: fill-box;
        }
        .gf-gift {
          transform-origin: 50% 100%;
          animation: gfSquash 3.4s ease-in-out infinite;
        }
        .gf-lid {
          transform-origin: 0% 100%;
          animation: gfLid 3.4s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
        }
        .gf-coin {
          transform-origin: 50% 50%;
          animation: gfCoin 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .gf-bit {
          transform-origin: 50% 50%;
          opacity: 0;
          animation: gfBit 3.4s ease-out infinite;
        }
        .gf-twinkle {
          transform-origin: 50% 50%;
          opacity: 0;
          animation: gfTwinkle 3.4s ease-in-out infinite;
        }
        .gf-ring {
          animation: gfRing 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        @keyframes gfSquash {
          0%, 16%, 34%, 100% { transform: scale(1, 1); }
          22% { transform: scale(1.08, 0.88); }
          28% { transform: scale(0.95, 1.07); }
        }
        @keyframes gfLid {
          0%, 26%, 70%, 100% { transform: translate(0, 0) rotate(0deg); }
          34% { transform: translate(-2px, -6px) rotate(-26deg); }
          60% { transform: translate(-1.5px, -5px) rotate(-20deg); }
        }
        @keyframes gfCoin {
          0%, 28% { transform: translate(0, 0) scale(0.8, 0.8); opacity: 1; }
          40% { transform: translate(1px, -16px) scale(1.4, 1.4); opacity: 1; }
          46% { transform: translate(1px, -16px) scale(0.15, 1.4); }
          52% { transform: translate(1px, -16px) scale(1.4, 1.4); }
          66% { transform: translate(1px, -16.5px) scale(1.3, 1.3); opacity: 1; }
          76% { transform: translate(1px, -20px) scale(1, 1); opacity: 0; }
          77%, 100% { transform: translate(0, 0) scale(0.8, 0.8); opacity: 0; }
        }
        @keyframes gfBit {
          0%, 32% { transform: translate(0, 0) scale(0.3) rotate(0deg); opacity: 0; }
          40% { opacity: 1; }
          66%, 100% { transform: translate(var(--dx), var(--dy)) scale(1) rotate(200deg); opacity: 0; }
        }
        @keyframes gfTwinkle {
          0%, 70%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
          80% { transform: scale(1) rotate(45deg); opacity: 1; }
          90% { transform: scale(0.2) rotate(90deg); opacity: 0; }
        }
        @keyframes gfRing {
          0% { transform: scale(1); opacity: 0.7; }
          80%, 100% { transform: scale(1.45); opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .gf-gift,
          .gf-lid,
          .gf-coin,
          .gf-bit,
          .gf-twinkle,
          .gf-ring {
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}

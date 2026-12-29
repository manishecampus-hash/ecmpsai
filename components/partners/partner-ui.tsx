import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Shared look of the partner portal. The `!` focus styles are needed because app/globals.css
   removes focus styling site-wide. */

export const partnerFocusRing =
  "focus-visible:!shadow-[0_0_0_2px_#fff,0_0_0_4px_rgb(var(--c-red-500))]";

/** White surface with a lit top edge and a soft drop shadow */
export const partnerCard =
  "rounded-xl border border-slate-200 bg-white shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.16)]";

export const partnerField =
  "h-11 w-full rounded-[10px] border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:bg-white focus:!border-red-600 focus:!shadow-[0_0_0_3px_rgb(var(--c-red-100))] disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-600";

const buttonBase = `inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${partnerFocusRing}`;

/** Light band that crosses a button on hover */
const glossSweep =
  "relative overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:-left-12 before:w-8 before:-skew-x-12 before:bg-white/25 before:transition-[left] before:duration-500 hover:before:left-[115%] motion-reduce:before:hidden";

/** Brand red with a glossy top edge */
export const partnerPrimaryBtn = `${buttonBase} ${glossSweep} bg-red-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_2px_rgba(15,23,42,0.16)] hover:bg-red-700`;

export const partnerSecondaryBtn = `${buttonBase} border border-slate-300 bg-white text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.06)] hover:border-slate-400 hover:text-slate-900`;

export function PartnerFormField({
  label,
  htmlFor,
  hint,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-slate-700">
        {label}
      </label>
      {children}
      {hint && <div className="mt-1.5 text-xs font-medium">{hint}</div>}
    </div>
  );
}

const BADGE_TONES = {
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-800",
  neutral: "bg-slate-100 text-slate-700",
};

export function PartnerBadge({
  tone,
  children,
}: {
  tone: keyof typeof BADGE_TONES;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-[6px] px-2 py-1 text-xs font-semibold",
        BADGE_TONES[tone]
      )}
    >
      {children}
    </span>
  );
}

export function PartnerAvatar({
  name,
  image,
  className,
}: {
  name?: string;
  image?: string;
  className?: string;
}) {
  const shape = cn("h-10 w-10 flex-shrink-0 rounded-full text-sm", className);
  return image ? (
    // Uploaded photos are data URLs, which next/image does not optimise
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt={name || "Partner"} className={cn(shape, "border border-slate-200 object-cover")} />
  ) : (
    <span
      aria-hidden="true"
      className={cn("flex items-center justify-center bg-red-50 font-bold text-red-700", shape)}
    >
      {(name || "P").charAt(0).toUpperCase()}
    </span>
  );
}

export function UniversityLogo({ name, logoUrl }: { name: string; logoUrl?: string }) {
  const shape = "h-11 w-11 flex-shrink-0 rounded-[10px]";
  return logoUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logoUrl} alt="" className={cn(shape, "border border-slate-200 bg-white object-contain p-1")} />
  ) : (
    <span
      aria-hidden="true"
      className={cn(shape, "flex items-center justify-center bg-slate-100 text-sm font-bold text-slate-600")}
    >
      {(name || "UN").slice(0, 2).toUpperCase()}
    </span>
  );
}

/** The connected dots of the eCampus logo, enlarged as a quiet background pattern */
export function BrandMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 220"
      aria-hidden="true"
      className={cn("pointer-events-none absolute text-slate-100", className)}
    >
      <path d="M92 28 28 110l64 82" fill="none" stroke="currentColor" strokeWidth="13" />
      <circle cx="92" cy="28" r="26" fill="currentColor" />
      <circle cx="28" cy="110" r="26" fill="currentColor" />
      <circle cx="92" cy="192" r="26" fill="currentColor" />
    </svg>
  );
}

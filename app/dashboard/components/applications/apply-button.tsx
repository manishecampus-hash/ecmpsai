"use client";

import Link from "next/link";
import { CheckCircle2, Zap } from "lucide-react";

// The card's "1-Click Apply" button. Once the program is in My Applications it turns into
// a green "Applied" pill that opens My Applications instead of the apply popup.
// `className` carries the card's own sizing/layout classes (flex-1, sm:w-full, ...).
export default function ApplyButton({
  applied,
  onApply,
  className = "",
}: {
  applied: boolean;
  onApply: () => void;
  className?: string;
}) {
  const base =
    "flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition active:scale-[0.97] sm:px-4 sm:py-2.5 sm:text-sm";

  if (applied) {
    return (
      <Link
        href="/dashboard/applications"
        title="View in My Applications"
        className={`${base} border border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-100 ${className}`}
      >
        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        Applied
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onApply}
      className={`${base} bg-red-600 text-white shadow-sm hover:bg-red-700 hover:shadow-md ${className}`}
    >
      <Zap className="h-3.5 w-3.5 fill-white" />
      1-Click Apply
    </button>
  );
}

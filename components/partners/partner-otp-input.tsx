"use client";

import type { MouseEvent } from "react";
import { OTPInput } from "input-otp";
import { cn } from "@/lib/utils";

interface PartnerOtpInputProps {
  id: string;
  length: number;
  value: string;
  onChange: (value: string) => void;
}

/** OTP boxes that show which box is selected, and let any filled box be clicked to correct it. */
export function PartnerOtpInput({ id, length, value, onChange }: PartnerOtpInputProps) {
  // One invisible input covers all the boxes, so the clicked box is worked out from the position
  const selectClickedBox = (event: MouseEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const boxes = input.closest("[data-input-otp-container]")?.getBoundingClientRect();
    if (!boxes) return;
    const clicked = Math.floor(((event.clientX - boxes.left) / boxes.width) * length);
    // An empty box moves to the next digit to be typed
    const index = Math.max(0, Math.min(clicked, value.length));
    input.setSelectionRange(index, Math.min(index + 1, value.length));
  };

  return (
    <OTPInput
      id={id}
      maxLength={length}
      pattern="^\d+$"
      autoFocus
      value={value}
      onChange={onChange}
      onClick={selectClickedBox}
      containerClassName="w-full"
      render={({ slots }) => (
        <div className="grid w-full grid-cols-6 gap-2 sm:gap-3">
          {slots.map(({ char, isActive, hasFakeCaret }, index) => (
            <div
              key={index}
              data-active={isActive}
              className={cn(
                "flex h-14 items-center justify-center rounded-[10px] border bg-white text-xl font-bold text-slate-900 transition-[border-color,box-shadow] duration-150",
                isActive
                  ? "border-red-600 shadow-[0_0_0_3px_rgb(var(--c-red-100))]"
                  : char
                    ? "border-slate-400"
                    : "border-slate-300"
              )}
            >
              {char}
              {hasFakeCaret && (
                <span className="h-6 w-0.5 animate-pulse rounded-full bg-red-600 motion-reduce:animate-none" />
              )}
            </div>
          ))}
        </div>
      )}
    />
  );
}

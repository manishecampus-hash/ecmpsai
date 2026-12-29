"use client";

import { useRef, useState } from "react";
import { Command } from "cmdk";
import { Check, ChevronDown, Search } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { partnerField } from "@/components/partners/partner-ui";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

/** Lists longer than this get a search box */
const SEARCH_THRESHOLD = 8;

export const toOptions = (values: readonly string[]): SelectOption[] =>
  values.map((value) => ({ value, label: value }));

const matchLabel = (_value: string, search: string, keywords?: string[]) =>
  (keywords?.[0] ?? "").toLowerCase().includes(search.trim().toLowerCase()) ? 1 : 0;

interface PartnerSelectProps {
  id: string;
  /** Names the list for screen readers */
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  required?: boolean;
  className?: string;
}

/** The dropdown used across the partner portal, in place of the browser's <select>. */
export function PartnerSelect({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "Select",
  required = false,
  className,
}: PartnerSelectProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const commandRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = options.find((option) => option.value === value);
  // A saved value that is no longer in the list is still shown
  const text = selected?.label ?? value;
  const searchable = options.length > SEARCH_THRESHOLD;

  return (
    <div className={cn("relative", className)}>
      {/* Lets the form's own "required" check cover this field; sits behind the button */}
      {required && (
        <input
          tabIndex={-1}
          aria-hidden="true"
          required
          value={value}
          onChange={() => {}}
          onFocus={() => triggerRef.current?.focus()}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        />
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            ref={triggerRef}
            id={id}
            type="button"
            aria-haspopup="listbox"
            className={cn(
              partnerField,
              "relative flex items-center justify-between gap-2 text-left hover:border-slate-400",
              open && "!border-red-600 !shadow-[0_0_0_3px_rgb(var(--c-red-100))]"
            )}
          >
            <span className={cn("truncate", !text && "text-slate-500")}>{text || placeholder}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 flex-shrink-0 text-slate-500 transition-transform duration-200",
                open && "rotate-180 text-red-600"
              )}
            />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          sideOffset={6}
          collisionPadding={12}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            // The list has its final size only on the next frame
            requestAnimationFrame(() =>
              commandRef.current
                ?.querySelector("[data-current=true]")
                ?.scrollIntoView({ block: "nearest" })
            );
            // On touch screens focusing the search box would open the keyboard over the list
            const canType = window.matchMedia("(pointer: fine)").matches;
            (canType && searchRef.current ? searchRef.current : commandRef.current)?.focus();
          }}
          className="z-[70] w-[var(--radix-popover-trigger-width)] min-w-[180px] overflow-hidden rounded-xl border-slate-200 bg-white p-0 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.28)]"
        >
          <Command ref={commandRef} label={label} defaultValue={value} filter={matchLabel}>
            {searchable && (
              <div className="flex items-center gap-2 border-b border-slate-200 px-3">
                <Search className="h-4 w-4 flex-shrink-0 text-slate-500" />
                <Command.Input
                  ref={searchRef}
                  placeholder="Search"
                  className="h-11 w-full rounded-none border-0 bg-transparent text-sm text-slate-900 focus:bg-transparent"
                />
              </div>
            )}
            <Command.List className="max-h-[min(16rem,calc(var(--radix-popover-content-available-height)-3rem))] overflow-y-auto overscroll-contain p-1.5">
              <Command.Empty className="px-3 py-6 text-center text-sm text-slate-600">
                No matches found
              </Command.Empty>
              {options.map((option) => (
                <Command.Item
                  key={option.value}
                  value={option.value}
                  keywords={[option.label]}
                  data-current={option.value === value}
                  onSelect={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex min-h-[40px] cursor-pointer items-center justify-between gap-3 rounded-[8px] px-3 py-2 text-sm text-slate-700 data-[selected=true]:bg-red-50 data-[selected=true]:text-red-700",
                    option.value === value && "font-semibold text-red-700"
                  )}
                >
                  {option.label}
                  {option.value === value && <Check className="h-4 w-4 flex-shrink-0 text-red-600" />}
                </Command.Item>
              ))}
            </Command.List>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

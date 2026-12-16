"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BadgeCheck, Building2, ChevronDown, X } from "lucide-react";

export interface UniversityFilterOption {
  name: string;
  ecampusAssured?: boolean;
  assuredOrder?: number | null;
}

interface UniversityFilterDropdownProps {
  universities: UniversityFilterOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  /** Width/position of the options menu; defaults to the input's own width */
  menuClassName?: string;
}

export default function UniversityFilterDropdown({
  universities,
  value,
  onChange,
  placeholder = "Filter by university (type or select)...",
  className = "",
  menuClassName = "right-0",
}: UniversityFilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery(value);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [value]);

  const sortedOptions = useMemo(() => {
    const map = new Map<string, UniversityFilterOption>();
    for (const u of universities) {
      const trimmed = (u.name || "").trim();
      if (!trimmed) continue;
      const key = trimmed.toLowerCase();
      const existing = map.get(key);
      if (!existing) {
        map.set(key, {
          name: trimmed,
          ecampusAssured: Boolean(u.ecampusAssured),
          assuredOrder: typeof u.assuredOrder === "number" ? u.assuredOrder : null,
        });
      } else {
        if (u.ecampusAssured && !existing.ecampusAssured) {
          existing.ecampusAssured = true;
        }
        if (
          typeof u.assuredOrder === "number" &&
          (existing.assuredOrder === null || existing.assuredOrder === undefined || u.assuredOrder < existing.assuredOrder)
        ) {
          existing.assuredOrder = u.assuredOrder;
        }
      }
    }

    const list = Array.from(map.values());
    list.sort((a, b) => {
      const assuredA = Boolean(a.ecampusAssured);
      const assuredB = Boolean(b.ecampusAssured);
      if (assuredA !== assuredB) return assuredB ? 1 : -1;
      if (assuredA && assuredB) {
        const ordA = typeof a.assuredOrder === "number" ? a.assuredOrder : Number.MAX_SAFE_INTEGER;
        const ordB = typeof b.assuredOrder === "number" ? b.assuredOrder : Number.MAX_SAFE_INTEGER;
        if (ordA !== ordB) return ordA - ordB;
      }
      return a.name.localeCompare(b.name);
    });
    return list;
  }, [universities]);

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || (value && q === value.toLowerCase())) {
      return sortedOptions;
    }
    return sortedOptions.filter((opt) => opt.name.toLowerCase().includes(q));
  }, [sortedOptions, query, value]);

  const handleSelect = (name: string) => {
    onChange(name);
    setQuery(name);
    setOpen(false);
  };

  const handleClear = () => {
    onChange("");
    setQuery("");
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="group flex h-10 w-full items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 transition-[border-color,box-shadow] duration-200 hover:border-red-300 focus-within:border-red-500 focus-within:shadow-[0_0_0_3px_rgba(238,44,60,0.10)]">
        <Building2 className="h-4 w-4 flex-shrink-0 text-gray-400 transition-colors group-focus-within:text-red-500" />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(e) => {
            const next = e.target.value;
            setQuery(next);
            setOpen(true);
            if (!next.trim() && value) {
              onChange("");
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              setQuery(value);
            } else if (e.key === "Enter" && open && filteredOptions.length > 0) {
              e.preventDefault();
              handleSelect(filteredOptions[0].name);
            }
          }}
          placeholder={placeholder}
          aria-label="Filter by university"
          className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:outline-none focus:ring-0"
        />
        {(value || query) && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear university filter"
            className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <X className="h-3 w-3" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle university dropdown"
          className="flex h-5 w-5 flex-shrink-0 items-center justify-center text-gray-400 transition hover:text-gray-600"
        >
          <ChevronDown className={`h-4 w-4 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {open && (
        <div className={`absolute left-0 top-[calc(100%+6px)] z-30 ${menuClassName} max-h-64 overflow-y-auto rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl`}>
          <button
            type="button"
            onClick={handleClear}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
              !value ? "bg-red-50 text-red-700" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span>All Universities ({sortedOptions.length})</span>
          </button>

          {filteredOptions.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs text-gray-400">
              No universities match &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredOptions.map((opt) => {
              const isSelected = value.toLowerCase() === opt.name.toLowerCase();
              return (
                <button
                  key={opt.name}
                  type="button"
                  onClick={() => handleSelect(opt.name)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition ${
                    isSelected
                      ? "bg-red-50 font-semibold text-red-700"
                      : "text-gray-800 hover:bg-gray-50"
                  }`}
                >
                  <span className="truncate font-medium">{opt.name}</span>
                  {opt.ecampusAssured && (
                    <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      <BadgeCheck className="h-3 w-3 text-emerald-600" />
                      Assured
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MousePointerClick,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import UniImage from "@/components/ui/uniImage";
import { CopyValue } from "@/components/application-flow/payment-success";
import type { AppliedProgram } from "./applied-store";

// My Applications as a data table: page size, status filter, search, sortable columns and pagination.
// The whole table scrolls sideways on narrow screens, and up/down with a sticky header on larger ones.

type SortKey = "appliedAt" | "university" | "program" | "status" | "match";
type StatusFilter = "all" | "applied" | "failed";

const PAGE_SIZES = [10, 25, 50];

const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "applied", label: "Applied" },
  { id: "failed", label: "Couldn't apply" },
];

const formatDate = (ms: number) => new Date(ms).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const formatTime = (ms: number) => new Date(ms).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
/** Short, readable reference for an application */
const refId = (id: string) => `APP-${id.slice(0, 8).toUpperCase()}`;

function SortHeader({
  label,
  sortKey,
  sort,
  onSort,
  className = "",
}: {
  label: string;
  sortKey: SortKey;
  sort: { key: SortKey; dir: "asc" | "desc" };
  onSort: (key: SortKey) => void;
  className?: string;
}) {
  const active = sort.key === sortKey;
  const Icon = !active ? ArrowUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
  return (
    <th scope="col" aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"} className={className}>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={`group inline-flex items-center gap-1.5 whitespace-nowrap uppercase tracking-wide transition-colors ${
          active ? "text-gray-900" : "hover:text-gray-900"
        }`}
      >
        {label}
        <Icon className={`h-3 w-3 transition-opacity ${active ? "text-red-600" : "opacity-40 group-hover:opacity-100"}`} aria-hidden />
      </button>
    </th>
  );
}

/** Styled "rows per page" dropdown (a custom list, so the options match the dashboard instead of the OS menu) */
function PageSizeSelect({ value, onChange, compact = false }: { value: number; onChange: (n: number) => void; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative flex flex-shrink-0 items-center gap-2 text-xs font-medium text-gray-500">
      {!compact && <span>Show</span>}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Rows per page: ${value}`}
        className={`inline-flex h-9 items-center gap-1.5 rounded-xl border bg-white pl-3 pr-2 text-sm font-semibold text-gray-800 shadow-sm transition ${
          open ? "border-red-400 ring-2 ring-red-100" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
        }`}
      >
        <span className="tabular-nums">{value}</span>
        {compact && <span className="text-xs font-medium text-gray-400">/ page</span>}
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180 text-red-500" : ""}`} aria-hidden />
      </button>
      {!compact && <span>entries</span>}

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Rows per page"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.1 } }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute top-full z-40 mt-1.5 w-28 origin-top overflow-hidden rounded-xl border border-gray-100 bg-white p-1 shadow-lg ${
              compact ? "right-0" : "left-9"
            }`}
          >
            {PAGE_SIZES.map((n) => {
              const selected = n === value;
              return (
                <li key={n} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(n);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                      selected ? "bg-red-50 font-semibold text-red-600" : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span className="tabular-nums">{n} rows</span>
                    {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ApplicationsTable({ applications }: { applications: AppliedProgram[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "appliedAt", dir: "desc" });

  const counts: Record<StatusFilter, number> = {
    all: applications.length,
    applied: applications.filter((a) => a.status === "applied").length,
    failed: applications.filter((a) => a.status === "failed").length,
  };

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = applications.filter(
      (a) =>
        (status === "all" || a.status === status) &&
        (!q || [a.university, a.program, a.fee, refId(a.id), a.note].some((v) => v?.toLowerCase().includes(q))),
    );
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((x, y) => {
      switch (sort.key) {
        case "appliedAt":
          return (x.appliedAt - y.appliedAt) * dir;
        case "match":
          return ((x.match ?? -1) - (y.match ?? -1)) * dir;
        default:
          return String(x[sort.key] ?? "").localeCompare(String(y[sort.key] ?? "")) * dir;
      }
    });
  }, [applications, query, status, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  // Back to a valid page when filtering shrinks the list
  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  const start = (page - 1) * pageSize;
  const visible = rows.slice(start, start + pageSize);

  const onSort = (key: SortKey) => {
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "appliedAt" || key === "match" ? "desc" : "asc" }));
    setPage(1);
  };

  // Page buttons: first, last and the pages around the current one
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1).filter((p) => p === 1 || p === pageCount || Math.abs(p - page) <= 1);

  return (
    <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Toolbar — desktop: rows + status on the left, search on the right; phones: status, then search + rows */}
      <div className="flex flex-col gap-3 border-b border-gray-200 p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <PageSizeSelect
              value={pageSize}
              onChange={(n) => {
                setPageSize(n);
                setPage(1);
              }}
            />
          </div>
          <div role="tablist" aria-label="Filter by status" className="flex w-full overflow-x-auto rounded-xl bg-gray-100 p-1 lg:inline-flex lg:w-auto">
            {STATUS_FILTERS.map((f) => {
              const active = status === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setStatus(f.id);
                    setPage(1);
                  }}
                  className={`relative inline-flex flex-1 flex-shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors lg:flex-none ${
                    active ? "text-gray-900" : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="apps-status-pill"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-sm ring-1 ring-gray-200/70"
                    />
                  )}
                  <span className="relative whitespace-nowrap">{f.label}</span>
                  <span
                    className={`relative rounded-md px-1.5 text-[10.5px] font-bold tabular-nums ${
                      active ? "bg-gray-900 text-white" : "bg-gray-200/80 text-gray-600"
                    }`}
                  >
                    {counts[f.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1 lg:w-72 lg:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search university, program or ID…"
              aria-label="Search applications"
              className="h-9 w-full rounded-xl border border-gray-200 bg-gray-50/60 pl-9 pr-8 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-400 focus:bg-white focus:ring-2 focus:ring-red-100 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div className="lg:hidden">
            <PageSizeSelect
              compact
              value={pageSize}
              onChange={(n) => {
                setPageSize(n);
                setPage(1);
              }}
            />
          </div>
        </div>
      </div>

      <p className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-medium text-gray-400 md:hidden">
        <ChevronRight className="h-3.5 w-3.5 motion-safe:animate-pulse" aria-hidden />
        Swipe the table sideways to see every column
      </p>

      {/* Table: scrolls sideways on small screens, and up/down (sticky header) when there are many rows */}
      <div className="overflow-x-auto overscroll-x-contain [scrollbar-width:thin] md:max-h-[calc(100vh-300px)] md:min-h-[200px] md:overflow-y-auto">
        <table className="w-full min-w-[1080px] border-separate border-spacing-0 text-left text-[13px]">
          <thead className="text-[11px] font-semibold text-gray-600">
            <tr className="[&>th]:sticky [&>th]:top-0 [&>th]:z-20 [&>th]:border-b [&>th]:border-r [&>th]:border-gray-200 [&>th]:border-b-gray-300 [&>th]:bg-gray-100 [&>th]:px-3 [&>th]:py-2.5 [&>th:last-child]:border-r-0 sm:[&>th]:px-4 sm:[&>th]:py-3">
              <SortHeader label="Status" sortKey="status" sort={sort} onSort={onSort} />
              <SortHeader label="Applied on" sortKey="appliedAt" sort={sort} onSort={onSort} />
              <SortHeader label="University" sortKey="university" sort={sort} onSort={onSort} />
              <SortHeader label="Program" sortKey="program" sort={sort} onSort={onSort} />
              <th scope="col" className="uppercase tracking-wide">Fees</th>
              <SortHeader label="Match" sortKey="match" sort={sort} onSort={onSort} />
              <th scope="col" className="uppercase tracking-wide">Applied via</th>
              <th scope="col" className="uppercase tracking-wide">Reference ID</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((a, i) => {
              const ok = a.status === "applied";
              return (
                <motion.tr
                  key={a.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(i, 10) * 0.025 }}
                  className="group [&>td]:border-b [&>td]:border-r [&>td]:border-gray-200 [&>td]:bg-white [&>td]:px-3 [&>td]:py-2.5 [&>td]:align-middle [&>td:last-child]:border-r-0 even:[&>td]:bg-gray-50/70 sm:[&>td]:px-4 sm:[&>td]:py-3 [&>td]:transition-colors hover:[&>td]:bg-[#fdf5f5]"
                >
                  <td>
                    <span
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-bold ${
                        ok ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" : "bg-red-50 text-red-700 ring-1 ring-red-100"
                      }`}
                    >
                      {ok ? <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> : <AlertCircle className="h-3 w-3" aria-hidden />}
                      {ok ? "Applied" : a.note ?? "Couldn't apply"}
                    </span>
                  </td>

                  <td className="whitespace-nowrap">
                    <span className={`block font-medium ${ok ? "text-gray-800" : "text-red-600"}`}>{formatDate(a.appliedAt)}</span>
                    <span className="block text-[11px] text-gray-400">{formatTime(a.appliedAt)}</span>
                  </td>

                  <td>
                    <div className="flex w-[170px] items-center gap-2.5 sm:w-auto sm:min-w-[200px] sm:max-w-[260px]">
                      <span className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-lg sm:h-9 sm:w-9 bg-gray-100 ring-1 ring-gray-200">
                        {a.image ? (
                          <UniImage src={a.image} alt={a.university} className="object-cover" />
                        ) : (
                          <GraduationCap className="absolute inset-0 m-auto h-4 w-4 text-gray-400" aria-hidden />
                        )}
                      </span>
                      <span className={`line-clamp-2 font-semibold leading-snug ${ok ? "text-gray-900" : "text-red-600"}`}>{a.university}</span>
                    </div>
                  </td>

                  <td>
                    <span title={a.program} className={`line-clamp-2 min-w-[180px] max-w-[260px] leading-snug ${ok ? "text-gray-700" : "text-red-600"}`}>
                      {a.program}
                    </span>
                  </td>

                  <td className={`whitespace-nowrap font-semibold ${ok ? "text-gray-900" : "text-red-600"}`}>{a.fee || <span className="text-gray-300">—</span>}</td>

                  <td>
                    {typeof a.match === "number" ? (
                      <div className="flex w-24 items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, Math.max(0, a.match))}%` }}
                            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-500"
                          />
                        </div>
                        <span className="text-[11px] font-bold tabular-nums text-gray-700">{Math.round(a.match)}%</span>
                      </div>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td>
                    {a.viaAI ? (
                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-violet-50 px-2 py-1 text-[11px] font-semibold text-violet-700 ring-1 ring-violet-100">
                        <Sparkles className="h-3 w-3" aria-hidden /> AI Apply
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700 ring-1 ring-blue-100">
                        <MousePointerClick className="h-3 w-3" aria-hidden /> 1-Click Apply
                      </span>
                    )}
                  </td>

                  <td>
                    <span className="inline-flex items-center gap-0.5 whitespace-nowrap font-mono text-[12px] font-semibold text-gray-700">
                      {refId(a.id)}
                      <CopyValue value={refId(a.id)} />
                    </span>
                  </td>
                </motion.tr>
              );
            })}

            {visible.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-14 text-center">
                  <p className="text-sm font-semibold text-gray-800">No applications match</p>
                  <p className="mt-1 text-xs text-gray-500">Try another search or status filter.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer: count + pagination */}
      <div className="relative -mt-px flex flex-col items-center justify-between gap-3 border-t border-gray-200 px-4 py-3 sm:flex-row">
        <p className="text-xs text-gray-500">
          {rows.length === 0 ? (
            "No entries"
          ) : (
            <>
              Showing <span className="font-semibold text-gray-800">{start + 1}</span> to{" "}
              <span className="font-semibold text-gray-800">{Math.min(start + pageSize, rows.length)}</span> of{" "}
              <span className="font-semibold text-gray-800">{rows.length}</span> entries
            </>
          )}
        </p>

        <nav aria-label="Pagination" className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Previous
          </button>
          {pages.map((p, idx) => (
            <span key={p} className="flex items-center">
              {idx > 0 && p - pages[idx - 1] > 1 && <span className="px-1 text-xs text-gray-400">…</span>}
              <button
                type="button"
                onClick={() => setPage(p)}
                aria-current={p === page ? "page" : undefined}
                className={`h-8 min-w-[2rem] rounded-lg px-2 text-xs font-bold tabular-nums transition ${
                  p === page ? "bg-red-600 text-white shadow-sm shadow-red-600/25" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {p}
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            disabled={page === pageCount}
            className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </nav>
      </div>
    </section>
  );
}

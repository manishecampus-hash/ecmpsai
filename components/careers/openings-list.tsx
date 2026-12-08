"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Briefcase, Clock, MapPin, Search, SearchX, Users } from "lucide-react";
import type { JobOpening } from "@/data/careers-openings";

const ALL = "View all";

export default function OpeningsList({ jobs, departments }: { jobs: JobOpening[]; departments: string[] }) {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState(ALL);

  const counts = useMemo(() => {
    const c: Record<string, number> = { [ALL]: jobs.length };
    jobs.forEach((j) => (c[j.department] = (c[j.department] ?? 0) + 1));
    return c;
  }, [jobs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter(
      (j) =>
        (dept === ALL || j.department === dept) &&
        (!q || [j.title, j.department, j.location, ...j.skills].some((v) => v.toLowerCase().includes(q))),
    );
  }, [jobs, query, dept]);

  return (
    <div>
      {/* Search + team filters */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter by team" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
          {[ALL, ...departments].map((d) => {
            const active = dept === d;
            return (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDept(d)}
                className={`inline-flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
                  active
                    ? "border-red-600 bg-red-600 text-white shadow-sm shadow-red-600/25"
                    : "border-gray-200 bg-white text-gray-700 hover:border-red-200 hover:text-red-600"
                }`}
              >
                {d}
                <span
                  className={`rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                    active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {counts[d] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Search roles</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles or skills"
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-red-300 focus:ring-4 focus:ring-red-50"
          />
        </label>
      </div>

      <p className="mt-5 text-sm text-gray-500" aria-live="polite">
        <span className="font-semibold text-gray-900">{filtered.length}</span> open {filtered.length === 1 ? "role" : "roles"}
        {dept !== ALL && <> in {dept}</>}
      </p>

      {/* Role cards */}
      <ul className="mt-4 space-y-3">
        <AnimatePresence initial={false} mode="popLayout">
          {filtered.map((job) => (
            <motion.li
              key={job.slug}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href={`/careers/${job.slug}`}
                className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-[0_18px_40px_-24px_rgba(220,38,38,0.45)] sm:flex-row sm:items-center sm:p-6"
              >
                <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-red-600 transition-transform duration-300 group-hover:scale-y-100" aria-hidden />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">{job.department}</span>
                    {job.openings && job.openings > 1 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <Users className="h-3 w-3" aria-hidden />
                        {job.openings} openings
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-gray-900 transition-colors group-hover:text-red-600 sm:text-xl">
                    {job.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-600">{job.summary}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-gray-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-gray-400" aria-hidden />
                      {job.location} · {job.workMode}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gray-400" aria-hidden />
                      {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-gray-400" aria-hidden />
                      {job.experience}
                    </span>
                  </div>
                </div>

                <span className="inline-flex h-11 flex-shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 text-sm font-semibold text-gray-900 transition-colors group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                  View role
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {filtered.length === 0 && (
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 text-gray-500">
            <SearchX className="h-5 w-5" aria-hidden />
          </span>
          <p className="mt-3 text-sm font-semibold text-gray-900">No roles match your search</p>
          <p className="mt-1 text-sm text-gray-500">Try another keyword, or send us a general application below.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setDept(ALL);
            }}
            className="mt-4 text-sm font-semibold text-red-600 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

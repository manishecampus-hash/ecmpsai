"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, GraduationCap } from "lucide-react";
import Sidebar from "../components/sidebar";
import Topbar from "../components/topbar";
import type { StudentProfile } from "../types";
import { APPLIED_EVENT, readApplied, type AppliedProgram } from "../components/applications/applied-store";
import ApplicationsTable from "../components/applications/applications-table";

// My Applications: everything applied to with "1-Click Apply" (directly or by the agent's AI Apply).
// Shown as a table (search, status filter, sorting, pagination); failed attempts are shown in red.
// Frontend only for now: read from applied-store until the backend is connected.

export default function ApplicationsPage() {
  const [student, setStudent] = useState<StudentProfile>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [applied, setApplied] = useState<AppliedProgram[] | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ecampus_student");
      if (saved) setStudent(JSON.parse(saved));
    } catch {
      // No saved profile.
    }
    const sync = () => setApplied(readApplied());
    sync();
    window.addEventListener(APPLIED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(APPLIED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const count = applied?.filter((a) => a.status === "applied").length ?? 0;

  return (
    <div className="flex h-screen overflow-hidden bg-[#f9fafb]">
      <Sidebar mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar student={student} onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <main className="flex min-w-0 flex-1 flex-col overflow-y-auto p-4 pb-28 sm:p-6 sm:pb-24">
          <PageHeading count={count} />

          {applied &&
            (applied.length > 0 ? (
              <ApplicationsTable applications={applied} />
            ) : (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-14 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <p className="mt-4 text-base font-bold text-gray-900">No applications yet</p>
                <p className="mt-1 max-w-sm text-sm text-gray-500">Find a program you like and tap 1-Click Apply — it&apos;ll show up here.</p>
                <Link
                  href="/dashboard/matcher"
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
                >
                  Find programs <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
        </main>
      </div>
    </div>
  );
}

function PageHeading({ count }: { count: number }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-700">
          <GraduationCap className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-[28px]">My Applications</h1>
          <span className="rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold tabular-nums text-gray-600">
            {count} {count === 1 ? "application" : "applications"}
          </span>
        </div>
      </div>
      <Link
        href="/dashboard/matcher"
        className="group inline-flex h-10 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
      >
        <Compass className="h-4 w-4" /> Explore programs
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

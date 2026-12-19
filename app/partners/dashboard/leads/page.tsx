"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Handshake,
  Info,
  LayoutDashboard,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  User,
} from "lucide-react";
import { getPartnerPath, usePartnerPath } from "@/lib/partner-routes";
import { AddLeadModal } from "@/components/partners/add-lead-modal";

const FRONTEND_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

function formatDateTime(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function PartnerLeadsPage() {
  const router = useRouter();
  const dashboardHref = usePartnerPath("/dashboard");
  const leadsHref = usePartnerPath("/dashboard/leads");
  const profileHref = usePartnerPath("/dashboard/profile");

  const [leads, setLeads] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);

  const fetchLeads = useCallback(async () => {
    const token = localStorage.getItem("ecampus_partner_token");
    if (!token) {
      router.replace(getPartnerPath("/login"));
      return;
    }

    setLoading(true);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        limit: "25",
      });
      if (search.trim()) qs.set("search", search.trim());

      const res = await fetch(`${FRONTEND_API}/partners/leads?${qs.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem("ecampus_partner_token");
        localStorage.removeItem("ecampus_partner");
        router.replace(getPartnerPath("/login"));
        return;
      }
      const data = await res.json();
      setLeads(data.leads || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch {
      // Keep UI state
    } finally {
      setLoading(false);
    }
  }, [page, search, router]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchLeads();
    }, 200);
    return () => clearTimeout(t);
  }, [fetchLeads]);

  const handleLogout = () => {
    localStorage.removeItem("ecampus_partner_token");
    localStorage.removeItem("ecampus_partner");
    router.push(getPartnerPath("/login"));
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-5">
          <Handshake className="h-5 w-5 text-red-600" />
          <span className="text-base font-extrabold text-slate-900">eCampus Partners</span>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          <Link
            href={dashboardHref}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          >
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </Link>
          <Link
            href={leadsHref}
            className="flex items-center gap-2.5 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-700"
          >
            <ClipboardList className="h-4 w-4" /> Leads
          </Link>
          <Link
            href={profileHref}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          >
            <User className="h-4 w-4" /> Account &amp; Profile
          </Link>
        </nav>
        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-red-600" />
                Submitted Leads ({total})
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Track student leads submitted to your assigned universities and their live API statuses.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchLeads}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Refresh
              </button>
              <button
                type="button"
                onClick={() => setAddOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                <Plus className="h-3.5 w-3.5" /> Add a Lead
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setPage(1);
                  setSearch(e.target.value);
                }}
                placeholder="Search by student name, mobile, email, university, course, or API status..."
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-12 text-xs text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin text-red-600" /> Loading leads...
              </div>
            ) : leads.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500">
                No leads submitted yet. Click <strong>Add a Lead</strong> to register a student.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">S.No</th>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">University &amp; Course</th>
                    <th className="px-4 py-3">Student ID</th>
                    <th className="px-4 py-3">API Status</th>
                    <th className="px-4 py-3">Submitted At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leads.map((lead, idx) => (
                    <tr key={lead.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 text-xs font-semibold text-slate-500">
                        {(page - 1) * 25 + idx + 1}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">{lead.studentName}</div>
                        {lead.dob ? (
                          <div className="text-[11px] text-slate-500">DOB: {lead.dob}</div>
                        ) : lead.state ? (
                          <div className="text-[11px] text-slate-500">{lead.state}</div>
                        ) : null}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-mono text-xs text-slate-800">{lead.mobile}</div>
                        <div className="text-[11px] text-slate-500">{lead.email}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-xs font-semibold text-slate-800">{lead.universityName}</div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-600">
                          <span>{lead.courseName}</span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                            {lead.programCode}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {lead.apiSuccess && lead.externalUserId ? (
                          <span className="inline-block rounded-md bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-700 border border-emerald-200">
                            {lead.externalUserId}
                          </span>
                        ) : lead.apiStatus === "Already Registered" ||
                          /already\s+registered/i.test(lead.apiMessage || "") ? (
                          <span className="text-xs font-semibold text-red-600">
                            Already Exist
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                              lead.apiSuccess
                                ? "bg-emerald-50 text-emerald-700"
                                : "border border-amber-200 bg-amber-50 text-amber-700"
                            }`}
                          >
                            {lead.apiSuccess ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              <AlertCircle className="h-3.5 w-3.5" />
                            )}
                            {lead.apiStatus}
                          </span>
                          {lead.apiMessage && (
                            <span className="group relative inline-flex items-center">
                              <button
                                type="button"
                                aria-label={lead.apiMessage}
                                title={lead.apiMessage}
                                className="inline-flex h-5 w-5 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus:outline-none"
                              >
                                <Info className="h-3.5 w-3.5" />
                              </button>
                              <span className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-2 w-64 -translate-x-1/2 whitespace-normal rounded-lg bg-slate-900 px-3 py-2 text-[11px] font-medium leading-snug text-white opacity-0 shadow-lg transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                                {lead.apiMessage}
                              </span>
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                        {formatDateTime(lead.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <AddLeadModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onLeadSubmitted={() => fetchLeads()}
      />
    </div>
  );
}

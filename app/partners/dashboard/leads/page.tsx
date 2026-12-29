"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, ClipboardList, Info, Loader2, Plus, RefreshCw, Search } from "lucide-react";
import { AddLeadModal } from "@/components/partners/add-lead-modal";
import { usePartnerSession } from "@/components/partners/partner-provider";
import { PartnerPage } from "@/components/partners/partner-shell";
import {
  PartnerBadge,
  partnerCard,
  partnerField,
  partnerPrimaryBtn,
  partnerSecondaryBtn,
} from "@/components/partners/partner-ui";
import { PartnerApiError, partnerRequest, type PartnerLead } from "@/lib/partner-api";

const PAGE_SIZE = 25;
const SEARCH_DELAY_MS = 200;

interface LeadsResponse {
  leads?: PartnerLead[];
  total?: number;
  totalPages?: number;
}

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

function StudentMeta({ lead }: { lead: PartnerLead }) {
  const text = lead.dob ? `DOB: ${lead.dob}` : lead.state;
  return text ? <div className="mt-0.5 text-xs text-slate-600">{text}</div> : null;
}

function StudentId({ lead }: { lead: PartnerLead }) {
  if (lead.apiSuccess && lead.externalUserId) {
    return <span className="font-semibold tabular-nums text-slate-900">{lead.externalUserId}</span>;
  }
  if (lead.apiStatus === "Already Registered" || /already\s+registered/i.test(lead.apiMessage || "")) {
    return <span className="font-medium text-red-700">Already Exist</span>;
  }
  return <span className="text-slate-500">—</span>;
}

function LeadStatus({ lead }: { lead: PartnerLead }) {
  const StatusIcon = lead.apiSuccess ? CheckCircle2 : AlertCircle;
  return (
    <div className="inline-flex flex-shrink-0 items-center gap-1">
      <PartnerBadge tone={lead.apiSuccess ? "success" : "warning"}>
        <StatusIcon className="h-3.5 w-3.5" />
        {lead.apiStatus}
      </PartnerBadge>
      {lead.apiMessage && (
        <span className="group relative inline-flex items-center">
          <button
            type="button"
            aria-label={lead.apiMessage}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:bg-slate-100"
          >
            <Info className="h-4 w-4" />
          </button>
          {/* Opens to the left so the table's scroll area does not cut it off */}
          <span
            aria-hidden="true"
            className="pointer-events-none invisible absolute right-full top-1/2 z-30 mr-1 w-56 -translate-y-1/2 whitespace-normal rounded-[10px] bg-slate-900 px-3 py-2 text-xs font-medium leading-snug text-white opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
          >
            {lead.apiMessage}
          </span>
        </span>
      )}
    </div>
  );
}

export default function PartnerLeadsPage() {
  const { logout } = usePartnerSession();
  const [leads, setLeads] = useState<PartnerLead[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const latestRequest = useRef(0);

  const fetchLeads = useCallback(async () => {
    // Only the newest request may update the list, so a slow old search cannot replace it
    const requestId = ++latestRequest.current;
    const isLatest = () => requestId === latestRequest.current;

    const query = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (search.trim()) query.set("search", search.trim());

    setLoading(true);
    setError(null);
    try {
      const data = await partnerRequest<LeadsResponse>(`/leads?${query}`);
      if (!isLatest()) return;
      setLeads(data.leads ?? []);
      setTotal(data.total ?? 0);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      if (!isLatest()) return;
      if (err instanceof PartnerApiError && (err.status === 401 || err.status === 403)) {
        logout();
        return;
      }
      setError("Could not load your leads. Please click Refresh to try again.");
    } finally {
      if (isLatest()) setLoading(false);
    }
  }, [page, search, logout]);

  useEffect(() => {
    const timer = setTimeout(fetchLeads, SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [fetchLeads]);

  return (
    <>
      <PartnerPage
        title={`Submitted Leads (${total})`}
        description="Track student leads submitted to your assigned universities and their live API statuses."
        actions={
          <>
            <button type="button" onClick={fetchLeads} className={partnerSecondaryBtn}>
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
            </button>
            <button type="button" onClick={() => setAddOpen(true)} className={partnerPrimaryBtn}>
              <Plus className="h-4 w-4" /> Add a Lead
            </button>
          </>
        }
      >
        <section className={partnerCard}>
          <div className="border-b border-slate-200 p-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                aria-label="Search leads"
                value={search}
                onChange={(e) => {
                  setPage(1);
                  setSearch(e.target.value);
                }}
                placeholder="Search by student name, mobile, email, university, course, or API status..."
                className={`${partnerField} text-ellipsis !pl-9`}
              />
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-20 text-sm text-slate-500" role="status">
              <Loader2 className="h-5 w-5 animate-spin text-red-600" /> Loading leads...
            </div>
          ) : error ? (
            <div className="px-6 py-16 text-center" role="alert">
              <AlertCircle className="mx-auto h-8 w-8 text-red-600" />
              <p className="mt-3 text-sm text-slate-600">{error}</p>
            </div>
          ) : leads.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <ClipboardList className="mx-auto h-8 w-8 text-slate-400" />
              {search.trim() ? (
                <p className="mt-3 text-sm text-slate-600">No leads match your search.</p>
              ) : (
                <p className="mt-3 text-sm text-slate-600">
                  No leads submitted yet. Click <strong>Add a Lead</strong> to register a student.
                </p>
              )}
            </div>
          ) : (
            <>
              {/* Phones: one block per lead */}
              <ul className="divide-y divide-slate-200 md:hidden">
                {leads.map((lead) => (
                  <li key={lead.id} className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900">{lead.studentName}</div>
                        <StudentMeta lead={lead} />
                      </div>
                      <LeadStatus lead={lead} />
                    </div>
                    <div className="text-[13px] text-slate-700">
                      <div className="font-medium text-slate-900">{lead.universityName}</div>
                      <div>
                        {lead.courseName} ({lead.programCode})
                      </div>
                    </div>
                    <div className="break-words text-[13px] text-slate-700">
                      <div className="tabular-nums">{lead.mobile}</div>
                      <div>{lead.email}</div>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-600">
                      <span className="flex items-center gap-1.5">
                        Student ID: <StudentId lead={lead} />
                      </span>
                      <span>{formatDateTime(lead.createdAt)}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-[13px]">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                    <tr className="[&>th]:whitespace-nowrap [&>th]:px-4 [&>th]:py-3 [&>th]:font-semibold">
                      <th>S.No</th>
                      <th>Student</th>
                      <th>Contact</th>
                      <th>University &amp; Course</th>
                      <th>Student ID</th>
                      <th>API Status</th>
                      <th>Submitted At</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leads.map((lead, idx) => (
                      <tr key={lead.id} className="align-top hover:bg-slate-50 [&>td]:px-4 [&>td]:py-3.5">
                        <td className="tabular-nums text-slate-600">{(page - 1) * PAGE_SIZE + idx + 1}</td>
                        <td>
                          <div className="font-semibold text-slate-900">{lead.studentName}</div>
                          <StudentMeta lead={lead} />
                        </td>
                        <td>
                          <div className="tabular-nums text-slate-900">{lead.mobile}</div>
                          <div className="mt-0.5 text-xs text-slate-600">{lead.email}</div>
                        </td>
                        <td>
                          <div className="font-medium text-slate-900">{lead.universityName}</div>
                          <div className="mt-0.5 text-xs text-slate-600">
                            {lead.courseName} ({lead.programCode})
                          </div>
                        </td>
                        <td className="whitespace-nowrap">
                          <StudentId lead={lead} />
                        </td>
                        <td className="whitespace-nowrap">
                          <LeadStatus lead={lead} />
                        </td>
                        <td className="whitespace-nowrap tabular-nums text-slate-600">
                          {formatDateTime(lead.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-[13px] text-slate-600">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className={partnerSecondaryBtn}
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className={partnerSecondaryBtn}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </section>
      </PartnerPage>

      <AddLeadModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onLeadSubmitted={fetchLeads}
      />
    </>
  );
}

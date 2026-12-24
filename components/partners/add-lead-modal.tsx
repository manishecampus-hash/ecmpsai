"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { indianStates } from "@/data/indian-states";

const FRONTEND_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

export interface AssignedCourse {
  id: string;
  name: string;
  slug?: string;
  programCode: string | null;
  apiSupported: boolean;
}

export interface AssignedUniversity {
  id: string;
  name: string;
  shortcode?: string;
  location?: string;
  logoUrl?: string;
  slug?: string;
  integrationType: string | null;
  courses: AssignedCourse[];
}

interface AddLeadModalProps {
  open: boolean;
  onClose: () => void;
  onLeadSubmitted?: (lead: any) => void;
  initialUniversityId?: string | null;
}

export function AddLeadModal({
  open,
  onClose,
  onLeadSubmitted,
  initialUniversityId,
}: AddLeadModalProps) {
  const [universities, setUniversities] = useState<AssignedUniversity[]>([]);
  const [loadingUnis, setLoadingUnis] = useState(false);
  const [selectedUni, setSelectedUni] = useState<AssignedUniversity | null>(null);

  const [courseId, setCourseId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [state, setState] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    apiSuccess: boolean;
    apiStatus: string;
    apiMessage: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const token = localStorage.getItem("ecampus_partner_token");
    if (!token) return;

    setError(null);
    setResult(null);
    setLoadingUnis(true);

    fetch(`${FRONTEND_API}/partners/assigned-universities`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.message || "Failed to load assigned universities.");
        const list: AssignedUniversity[] = data.universities || [];
        setUniversities(list);
        if (initialUniversityId) {
          const found = list.find((u) => u.id === initialUniversityId) || null;
          setSelectedUni(found);
          if (found?.courses?.length) {
            const firstSupported = found.courses.find((c) => c.apiSupported) || found.courses[0];
            setCourseId(firstSupported?.id || "");
          }
        } else {
          setSelectedUni(null);
        }
      })
      .catch((err: any) => {
        setError(err?.message || "Could not load assigned universities.");
      })
      .finally(() => setLoadingUnis(false));
  }, [open, initialUniversityId]);

  const handleSelectUniversity = (uni: AssignedUniversity) => {
    setSelectedUni(uni);
    setError(null);
    setResult(null);
    const firstSupported = uni.courses.find((c) => c.apiSupported) || uni.courses[0];
    setCourseId(firstSupported?.id || "");
  };

  const resetAndClose = () => {
    if (submitting) return;
    setSelectedUni(null);
    setCourseId("");
    setStudentName("");
    setDob("");
    setEmail("");
    setMobile("");
    setState("");
    setError(null);
    setResult(null);
    onClose();
  };

  if (!open) return null;

  const selectedCourse = selectedUni?.courses.find((c) => c.id === courseId) || null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedUni) return;
    setError(null);
    setResult(null);

    if (!selectedCourse || !selectedCourse.apiSupported || !selectedCourse.programCode) {
      setError(
        "API submission is only enabled for BBA, MBA, BCA, B.Com, and MCA courses at GLA University."
      );
      return;
    }

    const token = localStorage.getItem("ecampus_partner_token");
    if (!token) {
      setError("Session expired. Please login again.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/leads/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          universityId: selectedUni.id,
          courseId: selectedCourse.id,
          courseName: selectedCourse.name,
          programCode: selectedCourse.programCode,
          studentName: studentName.trim(),
          dob,
          email: email.trim(),
          mobile: mobile.trim(),
          city: "0",
          state: state.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || "Failed to submit student lead.");
      }

      setResult(data.apiResult);
      if (onLeadSubmitted && data.lead) {
        onLeadSubmitted(data.lead);
      }

      setStudentName("");
      setDob("");
      setEmail("");
      setMobile("");
      setState("");
    } catch (err: any) {
      setError(err?.message || "Failed to submit lead.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-red-600" />
              {selectedUni ? `Add Lead · ${selectedUni.name}` : "Add a Student Lead"}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {selectedUni
                ? "Fill the student details to submit directly to the university API."
                : "Choose from the eCampus Assured universities assigned to your account."}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div
              className={`mb-4 flex items-start gap-2 rounded-xl border px-3.5 py-3 text-xs font-medium ${
                result.apiSuccess
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {result.apiSuccess ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
              )}
              <div>
                <p className="font-bold">API Status: {result.apiStatus}</p>
                <p className="mt-0.5">{result.apiMessage}</p>
              </div>
            </div>
          )}

          {loadingUnis ? (
            <div className="flex items-center justify-center gap-2 py-12 text-xs text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-red-600" /> Loading your assigned universities...
            </div>
          ) : !selectedUni ? (
            universities.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                <GraduationCap className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-2 text-sm font-bold text-slate-800">No Universities Assigned Yet</p>
                <p className="mt-1 text-xs text-slate-500">
                  Your eCampus admin has not assigned any universities to your partner account yet.
                </p>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {universities.map((uni) => {
                  const hasIntegration =
                    uni.integrationType === "gla" ||
                    uni.integrationType === "smu" ||
                    uni.integrationType === "muj" ||
                    uni.integrationType === "cu";
                  return (
                    <button
                      key={uni.id}
                      type="button"
                      onClick={() => handleSelectUniversity(uni)}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition hover:border-red-300 hover:bg-red-50/40"
                    >
                      {uni.logoUrl ? (
                        <img
                          src={uni.logoUrl}
                          alt={uni.name}
                          className="h-10 w-10 rounded-lg border border-slate-200 bg-white object-contain p-1 flex-shrink-0"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 flex-shrink-0">
                          {uni.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-slate-900">{uni.name}</p>
                        <p className="truncate text-[11px] text-slate-500">
                          {[uni.shortcode, uni.location].filter(Boolean).join(" · ") || "eCampus Assured"}
                        </p>
                        <span
                          className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            hasIntegration
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {hasIntegration ? "API Ready" : "API Coming Soon"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )
          ) : selectedUni.integrationType !== "gla" &&
            selectedUni.integrationType !== "smu" &&
            selectedUni.integrationType !== "muj" &&
            selectedUni.integrationType !== "cu" ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedUni(null)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-red-600"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Choose another university
              </button>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-xs text-amber-800">
                API integration for <strong>{selectedUni.name}</strong> is not configured yet. Please select another assigned university or contact support.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedUni(null);
                  setError(null);
                  setResult(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-red-600"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Change university
              </button>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Course / Program *
                </label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                >
                  <option value="">Select {selectedUni.shortcode || selectedUni.name} course</option>
                  {selectedUni.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                      {selectedUni.integrationType === "gla"
                        ? c.programCode
                          ? ` (${c.programCode})`
                          : " (API not configured)"
                        : ""}
                    </option>
                  ))}
                </select>
                {selectedCourse && !selectedCourse.apiSupported && (
                  <p className="mt-1 text-[11px] font-medium text-amber-700">
                    Note: This course does not have an API program code configured.
                  </p>
                )}
              </div>

              <div className={`grid gap-3 ${selectedUni.integrationType === "gla" ? "sm:grid-cols-2" : ""}`}>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter student name"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  />
                </div>
                {selectedUni.integrationType === "gla" && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                    />
                  </div>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  State *
                </label>
                <select
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                >
                  <option value="">Select state</option>
                  {indianStates.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  disabled={submitting}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={submitting || !selectedCourse?.apiSupported}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Submitting to {selectedUni.shortcode || selectedUni.name}...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" /> Submit Lead
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

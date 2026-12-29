"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, ArrowLeft, CheckCircle2, GraduationCap, Loader2, Send, X } from "lucide-react";
import { PartnerSelect, toOptions } from "@/components/partners/partner-select";
import {
  PartnerBadge,
  PartnerFormField,
  UniversityLogo,
  partnerField,
  partnerPrimaryBtn,
  partnerSecondaryBtn,
} from "@/components/partners/partner-ui";
import { indianStates } from "@/data/indian-states";
import {
  errorMessage,
  partnerRequest,
  type PartnerLead,
  type PartnerUniversity,
} from "@/lib/partner-api";

interface AssignedCourse {
  id: string;
  name: string;
  programCode: string | null;
  apiSupported: boolean;
}

interface AssignedUniversity extends PartnerUniversity {
  integrationType: string | null;
  courses: AssignedCourse[];
}

interface SubmitResult {
  apiSuccess: boolean;
  apiStatus: string;
  apiMessage: string;
}

interface AddLeadModalProps {
  open: boolean;
  onClose: () => void;
  onLeadSubmitted?: () => void;
  initialUniversityId?: string | null;
}

const API_INTEGRATIONS = ["gla", "smu", "muj", "cu"];
const STATE_OPTIONS = toOptions(indianStates);
const EMPTY_LEAD = { studentName: "", dob: "", email: "", mobile: "", state: "" };

const hasApi = (uni: AssignedUniversity) => API_INTEGRATIONS.includes(uni.integrationType ?? "");

const defaultCourseId = (uni: AssignedUniversity | null) =>
  (uni?.courses.find((course) => course.apiSupported) ?? uni?.courses[0])?.id ?? "";

/** GLA leads need a program code, so its course names show it */
function courseOptions(uni: AssignedUniversity) {
  return uni.courses.map(({ id, name, programCode }) => ({
    value: id,
    label: uni.integrationType === "gla" ? `${name} (${programCode || "API not configured"})` : name,
  }));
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
  const [lead, setLead] = useState(EMPTY_LEAD);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitResult | null>(null);

  const updateLead = (field: keyof typeof EMPTY_LEAD, value: string) =>
    setLead((current) => ({ ...current, [field]: value }));

  const selectUniversity = (uni: AssignedUniversity | null) => {
    setSelectedUni(uni);
    setCourseId(defaultCourseId(uni));
    setError(null);
    setResult(null);
  };

  useEffect(() => {
    if (!open) return;
    let active = true;
    setError(null);
    setResult(null);
    setLoadingUnis(true);

    partnerRequest<{ universities?: AssignedUniversity[] }>("/assigned-universities", {
      fallback: "Failed to load assigned universities.",
    })
      .then((data) => {
        if (!active) return;
        const list = data.universities ?? [];
        const initial = list.find((uni) => uni.id === initialUniversityId) ?? null;
        setUniversities(list);
        setSelectedUni(initial);
        setCourseId(defaultCourseId(initial));
      })
      .catch((err) => {
        if (active) setError(errorMessage(err, "Could not load assigned universities."));
      })
      .finally(() => {
        if (active) setLoadingUnis(false);
      });

    return () => {
      active = false;
    };
  }, [open, initialUniversityId]);

  // The page behind stays still while the popup is open
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  if (!open) return null;

  const selectedCourse = selectedUni?.courses.find((course) => course.id === courseId) ?? null;

  const resetAndClose = () => {
    if (submitting) return;
    selectUniversity(null);
    setLead(EMPTY_LEAD);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedUni) return;
    setError(null);
    setResult(null);

    if (!selectedCourse?.apiSupported || !selectedCourse.programCode) {
      setError(
        "API submission is only enabled for BBA, MBA, BCA, B.Com, and MCA courses at GLA University."
      );
      return;
    }

    setSubmitting(true);
    try {
      const data = await partnerRequest<{ apiResult: SubmitResult; lead?: PartnerLead }>(
        "/leads/submit",
        {
          method: "POST",
          fallback: "Failed to submit student lead.",
          body: {
            universityId: selectedUni.id,
            courseId: selectedCourse.id,
            courseName: selectedCourse.name,
            programCode: selectedCourse.programCode,
            studentName: lead.studentName.trim(),
            dob: lead.dob,
            email: lead.email.trim(),
            mobile: lead.mobile.trim(),
            city: "0",
            state: lead.state.trim(),
          },
        }
      );
      setResult(data.apiResult);
      setLead(EMPTY_LEAD);
      if (data.lead) onLeadSubmitted?.();
    } catch (err) {
      setError(errorMessage(err, "Failed to submit lead."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/50 sm:items-center sm:p-4"
      onClick={resetAndClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-lead-title"
        className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-xl bg-white shadow-xl sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2 id="add-lead-title" className="text-lg font-bold leading-tight text-slate-900">
              {selectedUni ? `Add Lead · ${selectedUni.name}` : "Add a Student Lead"}
            </h2>
            <p className="mt-1 text-[13px] leading-snug text-slate-500">
              {selectedUni
                ? "Fill the student details to submit directly to the university API."
                : "Choose from the eCampus Assured universities assigned to your account."}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close"
            className="-mr-2 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div
              className={`mb-4 flex items-start gap-2 rounded-[10px] border px-4 py-3 text-[13px] font-medium ${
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
                <p className="font-semibold !text-inherit">API Status: {result.apiStatus}</p>
                <p className="mt-0.5 !text-inherit">{result.apiMessage}</p>
              </div>
            </div>
          )}

          {loadingUnis ? (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-red-600" /> Loading your assigned universities...
            </div>
          ) : !selectedUni ? (
            universities.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <GraduationCap className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-3 text-sm font-semibold text-slate-900">No Universities Assigned Yet</p>
                <p className="mt-1 text-[13px] text-slate-500">
                  Your eCampus admin has not assigned any universities to your partner account yet.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {universities.map((uni) => {
                  const hasIntegration = hasApi(uni);
                  return (
                    <button
                      key={uni.id}
                      type="button"
                      onClick={() => selectUniversity(uni)}
                      className="flex items-start gap-3 rounded-[10px] border border-slate-200 bg-white p-4 text-left hover:border-red-300 hover:bg-red-50/40 focus-visible:!border-red-600"
                    >
                      <UniversityLogo name={uni.name} logoUrl={uni.logoUrl} />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900">{uni.name}</p>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {[uni.shortcode, uni.location].filter(Boolean).join(" · ") || "eCampus Assured"}
                        </p>
                        <span className="mt-2 block">
                          <PartnerBadge tone={hasIntegration ? "success" : "neutral"}>
                            {hasIntegration ? "API Ready" : "API Coming Soon"}
                          </PartnerBadge>
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )
          ) : !hasApi(selectedUni) ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => selectUniversity(null)}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-red-700 focus-visible:underline"
              >
                <ArrowLeft className="h-4 w-4" /> Choose another university
              </button>
              <div className="rounded-[10px] border border-amber-200 bg-amber-50 p-4 text-[13px] leading-relaxed text-amber-900">
                API integration for <strong>{selectedUni.name}</strong> is not configured yet. Please select another assigned university or contact support.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <button
                type="button"
                onClick={() => selectUniversity(null)}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-red-700 focus-visible:underline"
              >
                <ArrowLeft className="h-4 w-4" /> Change university
              </button>

              <PartnerFormField
                label="Course / Program *"
                htmlFor="lead-course"
                hint={
                  selectedCourse &&
                  !selectedCourse.apiSupported && (
                    <span className="text-amber-800">
                      Note: This course does not have an API program code configured.
                    </span>
                  )
                }
              >
                <PartnerSelect
                  id="lead-course"
                  label="Course"
                  required
                  value={courseId}
                  onChange={setCourseId}
                  options={courseOptions(selectedUni)}
                  placeholder={`Select ${selectedUni.shortcode || selectedUni.name} course`}
                />
              </PartnerFormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <PartnerFormField label="Student Full Name *" htmlFor="lead-name">
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={lead.studentName}
                    onChange={(e) => updateLead("studentName", e.target.value)}
                    placeholder="Enter student name"
                    className={partnerField}
                  />
                </PartnerFormField>
                {selectedUni.integrationType === "gla" && (
                  <PartnerFormField label="Date of Birth *" htmlFor="lead-dob">
                    <input
                      id="lead-dob"
                      type="date"
                      required
                      value={lead.dob}
                      onChange={(e) => updateLead("dob", e.target.value)}
                      className={partnerField}
                    />
                  </PartnerFormField>
                )}
                <PartnerFormField label="Email Address *" htmlFor="lead-email">
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={lead.email}
                    onChange={(e) => updateLead("email", e.target.value)}
                    placeholder="student@example.com"
                    className={partnerField}
                  />
                </PartnerFormField>
                <PartnerFormField label="Mobile Number *" htmlFor="lead-mobile">
                  <input
                    id="lead-mobile"
                    type="tel"
                    required
                    value={lead.mobile}
                    onChange={(e) => updateLead("mobile", e.target.value)}
                    placeholder="10-digit mobile number"
                    className={partnerField}
                  />
                </PartnerFormField>
                <PartnerFormField
                  label="State *"
                  htmlFor="lead-state"
                  className={selectedUni.integrationType === "gla" ? "sm:col-span-2" : undefined}
                >
                  <PartnerSelect
                    id="lead-state"
                    label="State"
                    required
                    value={lead.state}
                    onChange={(value) => updateLead("state", value)}
                    options={STATE_OPTIONS}
                    placeholder="Select state"
                  />
                </PartnerFormField>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  disabled={submitting}
                  className={partnerSecondaryBtn}
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={submitting || !selectedCourse?.apiSupported}
                  className={partnerPrimaryBtn}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Submitting to {selectedUni.shortcode || selectedUni.name}...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Submit Lead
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

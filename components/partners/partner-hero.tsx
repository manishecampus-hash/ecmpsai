"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  Wallet,
} from "lucide-react";
import { indianStates } from "@/data/indian-states";

const PARTNER_TYPES = [
  "Educator / Teacher",
  "Coaching Institute / Tuition Center",
  "Career Counselor",
  "Content Creator / Influencer",
  "HR / Corporate Professional",
  "Freelancer / Entrepreneur",
  "Other",
];

const WORKING_MODELS = [
  {
    id: "Lead Only Model",
    title: "Lead Only Model",
    subtitle: "Share leads — our counselors handle calls & admissions",
  },
  {
    id: "Lead + Admission Model",
    title: "Lead + Admission Model",
    subtitle: "Counsel end-to-end for higher payouts",
  },
];

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  state: string;
  city: string;
  partnerType: string;
  workingModel: string;
  organization: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  state: "",
  city: "",
  partnerType: "",
  workingModel: "Lead Only Model",
  organization: "",
};

export function PartnerHero() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (submitError) setSubmitError(null);
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) next.fullName = "Enter your full name";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim()))
      next.phone = "Enter a valid 10-digit mobile number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address";
    if (!form.state) next.state = "Select your state";
    if (form.city.trim().length < 2) next.city = "Enter your city";
    if (!form.partnerType) next.partnerType = "Select your profession / partner type";
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
      const res = await fetch(`${apiUrl}/partners/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          state: form.state,
          city: form.city.trim(),
          partnerType: form.partnerType,
          workingModel: form.workingModel,
          organization: form.organization.trim(),
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.message || "Failed to submit partner application");
      }

      setSubmittedName(form.fullName.trim());
      setForm(INITIAL_FORM);
    } catch (err: any) {
      setSubmitError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-red-50/50 via-white to-white py-10 sm:py-14 lg:py-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-red-100/40 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-orange-100/30 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:px-8">
        {/* Left: Copy & Value Props */}
        <div className="pt-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
            <Sparkles className="h-3.5 w-3.5" />
            eCampus Partner Program
          </span>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
            Start Your Own EdTech Business.{" "}
            <span className="text-red-600">Empower Students &amp; Earn Monthly.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            Join India&apos;s fast-growing higher education partner network with{" "}
            <strong className="font-semibold text-slate-900">zero investment</strong>. Guide
            learners to 100+ UGC-approved online degrees and certifications, backed by eCampus&apos;s
            AI Degree Finder, CRM, and on-time monthly payouts.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              { icon: Wallet, title: "Zero Investment", desc: "Free onboarding, zero franchise fee" },
              { icon: BadgeCheck, title: "On-Time Monthly Payouts", desc: "Transparent ledger & direct transfers" },
              { icon: Building2, title: "100+ Top Universities", desc: "UGC, NAAC A+ & AICTE approved" },
              { icon: ShieldCheck, title: "Dedicated RM & CRM", desc: "End-to-end sales & tech support" },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="/partners/login"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Partner Login
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-red-200 hover:bg-red-50/40 hover:text-red-600"
            >
              See How It Works
              <ArrowRight className="h-4 w-4" />
            </a>
            <span className="text-xs font-medium text-slate-500">
              Trusted by <strong className="text-slate-800">3,500+</strong> partners across{" "}
              <strong className="text-slate-800">28+</strong> states
            </span>
          </div>
        </div>

        {/* Right: Partner Registration Form */}
        <div
          id="partner-form"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.2)] sm:p-6"
        >
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Become an eCampus Partner
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Fill in your details — our partner team will onboard you within 24 hours.
            </p>
          </div>

          {submittedName ? (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="mt-3 text-base font-bold text-emerald-900">
                Application Received, {submittedName}!
              </h3>
              <p className="mt-1 text-xs leading-5 text-emerald-800">
                Thank you for applying to the eCampus Partner Program. Our Partner Relationship
                Manager will reach out shortly to activate your dashboard.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedName(null)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
              {submitError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {submitError}
                </div>
              )}

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Full Name *
                  </label>
                  <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 focus-within:border-red-500">
                    <User className="h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setField("fullName", e.target.value)}
                      placeholder="Enter your name"
                      className="h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-[11px] font-medium text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Mobile Number *
                  </label>
                  <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 focus-within:border-red-500">
                    <Phone className="h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) => setField("phone", e.target.value.replace(/\D/g, ""))}
                      placeholder="10-digit mobile"
                      className="h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-[11px] font-medium text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email Address *
                </label>
                <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 focus-within:border-red-500">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    placeholder="you@example.com"
                    className="h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-[11px] font-medium text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    State *
                  </label>
                  <select
                    value={form.state}
                    onChange={(e) => setField("state", e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                  >
                    <option value="">Select state</option>
                    {indianStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="mt-1 text-[11px] font-medium text-red-600">{errors.state}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    City *
                  </label>
                  <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 focus-within:border-red-500">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setField("city", e.target.value)}
                      placeholder="Enter city"
                      className="h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </div>
                  {errors.city && (
                    <p className="mt-1 text-[11px] font-medium text-red-600">{errors.city}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Partner Type / Profession *
                  </label>
                  <select
                    value={form.partnerType}
                    onChange={(e) => setField("partnerType", e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                  >
                    <option value="">Select profession</option>
                    {PARTNER_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                  {errors.partnerType && (
                    <p className="mt-1 text-[11px] font-medium text-red-600">
                      {errors.partnerType}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Organization / Channel (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setField("organization", e.target.value)}
                    placeholder="Institute or channel name"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Preferred Working Model
                </label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {WORKING_MODELS.map((model) => {
                    const active = form.workingModel === model.id;
                    return (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => setField("workingModel", model.id)}
                        className={`rounded-xl border p-2.5 text-left transition ${
                          active
                            ? "border-red-500 bg-red-50/70 ring-1 ring-red-200"
                            : "border-slate-200 bg-white hover:border-red-200"
                        }`}
                      >
                        <p
                          className={`text-xs font-bold ${
                            active ? "text-red-700" : "text-slate-800"
                          }`}
                        >
                          {model.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-4 text-slate-500">
                          {model.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    Become a Partner <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

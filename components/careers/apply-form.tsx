"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

const EXPERIENCE_OPTIONS = ["Fresher", "Less than 1 year", "1–3 years", "3–5 years", "5–8 years", "8+ years"];

type Fields = {
  name: string;
  email: string;
  phone: string;
  city: string;
  experience: string;
  resumeUrl: string;
  linkedinUrl: string;
  message: string;
};

const EMPTY: Fields = { name: "", email: "", phone: "", city: "", experience: "", resumeUrl: "", linkedinUrl: "", message: "" };

const inputClass = (error?: string) =>
  `h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:ring-4 ${
    error ? "border-red-400 focus:border-red-400 focus:ring-red-50" : "border-gray-200 focus:border-red-300 focus:ring-red-50"
  }`;

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-gray-800">
        {label}
        {optional ? <span className="ml-1 font-normal text-gray-400">(optional)</span> : <span className="ml-0.5 text-red-600">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/** Application form. `slug` = the role's slug, or "general" for an open application. */
export default function ApplyForm({ slug, roleTitle }: { slug: string; roleTitle: string }) {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [formError, setFormError] = useState("");

  const set = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const a11y = (key: keyof Fields) => ({
    id: `apply-${key}`,
    "aria-invalid": Boolean(errors[key]) || undefined,
    "aria-describedby": errors[key] ? `apply-${key}-error` : undefined,
  });

  const validate = () => {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (values.name.trim().length < 2) e.name = "Enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = "Enter a valid email address";
    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""))) e.phone = "Enter a valid 10-digit mobile number";
    if (!values.city.trim()) e.city = "Enter your current city";
    if (!values.experience) e.experience = "Select your experience";
    if (!/^https?:\/\/\S+$/i.test(values.resumeUrl.trim())) e.resumeUrl = "Paste a link to your resume (Google Drive, Dropbox, etc.)";
    if (values.linkedinUrl.trim() && !/^https?:\/\/\S+$/i.test(values.linkedinUrl.trim())) e.linkedinUrl = "Enter a valid link";
    return e;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    setFormError("");
    if (Object.keys(e).length) {
      document.getElementById(`apply-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    // Frontend only for now: nothing is sent or saved yet.
    // TODO: when the careers API is ready, POST { slug, ...values } here and show its errors via setFormError.
    void slug;
    await new Promise((r) => setTimeout(r, 600));
    setStatus("done");
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "done" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center rounded-2xl border border-emerald-100 bg-emerald-50/60 px-6 py-10 text-center"
          role="status"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-7 w-7" aria-hidden />
          </span>
          <h3 className="mt-4 text-lg font-bold text-gray-900">Application received!</h3>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-gray-600">
            Thanks for applying for <span className="font-semibold text-gray-900">{roleTitle}</span>. Our talent team reviews every
            application and will reach out if your profile is a match.
          </p>
          <button
            type="button"
            onClick={() => {
              setValues(EMPTY);
              setStatus("idle");
            }}
            className="mt-5 text-sm font-semibold text-red-600 hover:underline"
          >
            Submit another application
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" initial={false} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="apply-name" label="Full name" error={errors.name}>
              <input {...a11y("name")} type="text" autoComplete="name" value={values.name} onChange={set("name")} placeholder="Your full name" className={inputClass(errors.name)} />
            </Field>
            <Field id="apply-email" label="Email" error={errors.email}>
              <input {...a11y("email")} type="email" autoComplete="email" value={values.email} onChange={set("email")} placeholder="you@example.com" className={inputClass(errors.email)} />
            </Field>
            <Field id="apply-phone" label="Mobile number" error={errors.phone}>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-500">+91</span>
                <input
                  {...a11y("phone")}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  value={values.phone}
                  onChange={(e) => set("phone")({ target: { value: e.target.value.replace(/\D/g, "") } })}
                  placeholder="10-digit number"
                  className={`${inputClass(errors.phone)} pl-12`}
                />
              </div>
            </Field>
            <Field id="apply-city" label="Current city" error={errors.city}>
              <input {...a11y("city")} type="text" autoComplete="address-level2" value={values.city} onChange={set("city")} placeholder="e.g. Noida" className={inputClass(errors.city)} />
            </Field>
            <Field id="apply-experience" label="Total experience" error={errors.experience}>
              <select {...a11y("experience")} value={values.experience} onChange={set("experience")} className={`${inputClass(errors.experience)} ${values.experience ? "" : "text-gray-400"}`}>
                <option value="" disabled>
                  Select experience
                </option>
                {EXPERIENCE_OPTIONS.map((o) => (
                  <option key={o} value={o} className="text-gray-900">
                    {o}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="apply-linkedinUrl" label="LinkedIn profile" optional error={errors.linkedinUrl}>
              <input {...a11y("linkedinUrl")} type="url" value={values.linkedinUrl} onChange={set("linkedinUrl")} placeholder="https://linkedin.com/in/…" className={inputClass(errors.linkedinUrl)} />
            </Field>
          </div>

          <Field id="apply-resumeUrl" label="Resume link" error={errors.resumeUrl}>
            <input {...a11y("resumeUrl")} type="url" value={values.resumeUrl} onChange={set("resumeUrl")} placeholder="Google Drive / Dropbox link (set to “Anyone with the link”)" className={inputClass(errors.resumeUrl)} />
          </Field>

          <Field id="apply-message" label="Why are you a good fit?" optional>
            <textarea
              id="apply-message"
              rows={4}
              maxLength={2000}
              value={values.message}
              onChange={set("message")}
              placeholder="A few lines about you and why you'd like to join eCampus"
              className="w-full resize-y rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-300 focus:ring-4 focus:ring-red-50"
            />
          </Field>

          {formError && (
            <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden />
              {formError}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-gray-500">By applying you agree to be contacted by eCampus about this and future roles.</p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex h-12 flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 text-sm font-semibold text-white shadow-sm shadow-red-600/25 transition hover:bg-red-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
              {status === "sending" ? "Submitting…" : "Submit application"}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

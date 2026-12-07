"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Mail, Phone, Send, User, UserPlus, Users, X } from "lucide-react";
import SelectField from "@/components/application-flow/select-field";
import { indianStates } from "@/data/indian-states";
import CourseMultiSelect from "./course-multi-select";
import FormField from "./form-field";
import {
  EMAIL_PATTERN,
  PHONE_PATTERN,
  REFERRAL_COURSES,
  type Referral,
} from "./referral-store";

type Draft = Pick<Referral, "name" | "phone" | "email" | "state" | "courses">;
type Errors = Partial<Record<keyof Draft, string>>;

const EMPTY_DRAFT: Draft = { name: "", phone: "", email: "", state: "", courses: [] };

export default function ReferFriendCard({
  referrals,
  onSubmit,
}: {
  referrals: Referral[];
  onSubmit: (draft: Draft) => Promise<void> | void;
}) {
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [justInvited, setJustInvited] = useState<string | null>(null);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    if (submitError) setSubmitError(null);
  };

  const validate = (d: Draft): Errors => {
    const next: Errors = {};
    if (d.name.trim().length < 3) next.name = "Enter your friend's full name";
    if (!PHONE_PATTERN.test(d.phone)) next.phone = "Enter a valid 10-digit mobile number";
    else if (referrals.some((r) => r.phone === d.phone)) next.phone = "You've already invited this number";
    if (!EMAIL_PATTERN.test(d.email.trim())) next.email = "Enter a valid email address";
    if (!d.state) next.state = "Select a state";
    if (d.courses.length === 0) next.courses = "Pick at least one course";
    return next;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate(draft);
    setErrors(next);
    if (Object.keys(next).length) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const candidateName = draft.name.trim();
      await onSubmit({ ...draft, name: candidateName, email: draft.email.trim() });
      setJustInvited(candidateName);
      setDraft(EMPTY_DRAFT);
    } catch (err: any) {
      setSubmitError(err?.message || "Could not submit referral. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-5 sm:pt-5">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm">
            <UserPlus className="h-[18px] w-[18px]" aria-hidden />
          </span>
          <div className="min-w-0">
            <h2 className="text-[15px] font-bold tracking-tight text-gray-900">Refer a Friend</h2>
            <p className="mt-0.5 text-xs text-gray-500">Share a friend&apos;s details — our counselor will guide them</p>
          </div>
        </div>
        {/* Invited friends and their progress live on the Your Referrals page */}
        <Link
          href="/dashboard/referrals"
          className="group inline-flex h-10 flex-shrink-0 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-800 shadow-sm transition hover:border-gray-900 hover:bg-gray-900 hover:text-white active:scale-[0.98] sm:px-4"
        >
          <Users className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden />
          <span className="hidden sm:inline">Show friends</span>
          <span className="sm:hidden">Friends</span>
          {referrals.length > 0 && (
            <span className="rounded-md bg-red-600 px-1.5 text-[11px] font-bold tabular-nums text-white">{referrals.length}</span>
          )}
        </Link>
      </div>

      <AnimatePresence initial={false}>
        {justInvited && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mx-4 mt-4 flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 sm:mx-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-emerald-800">{justInvited} has been invited!</p>
                <p className="mt-0.5 text-xs text-emerald-700">Our counselor will reach out to them shortly.</p>
                <Link
                  href="/dashboard/referrals"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 underline-offset-2 hover:underline"
                >
                  Track their progress in Your Referrals
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setJustInvited(null)}
                aria-label="Dismiss"
                className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-emerald-700 transition hover:bg-emerald-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

        <form
          noValidate
          onSubmit={submit}
          className="mt-4 border-t border-gray-100 px-4 pb-4 pt-4 sm:px-5 sm:pb-5"
        >
          {submitError && (
            <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {submitError}
            </div>
          )}
          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-x-4">
            <FormField
              id="ref-name"
              label="Candidate Name"
              icon={User}
              placeholder="Enter candidate name"
              autoComplete="off"
              value={draft.name}
              onChange={(e) => set("name", e.target.value)}
              error={errors.name}
            />
            <FormField
              id="ref-phone"
              label="Phone Number"
              icon={Phone}
              placeholder="Enter 10 digit mobile number"
              inputMode="numeric"
              maxLength={10}
              autoComplete="off"
              value={draft.phone}
              onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
              error={errors.phone}
            />
            <FormField
              id="ref-email"
              label="Email Address"
              icon={Mail}
              type="email"
              placeholder="Enter email address"
              autoComplete="off"
              value={draft.email}
              onChange={(e) => set("email", e.target.value)}
              error={errors.email}
            />
            <FormField id="ref-state" label="State" error={errors.state}>
              <SelectField
                id="ref-state"
                value={draft.state}
                onChange={(v) => set("state", v)}
                options={indianStates}
                placeholder="Select state"
                searchPlaceholder="Search state…"
                error={errors.state}
              />
            </FormField>
            <div className="sm:col-span-2">
              <FormField
                id="ref-courses"
                label="Interested Courses"
                error={errors.courses}
                hint="You can select multiple courses"
              >
                <CourseMultiSelect
                  id="ref-courses"
                  value={draft.courses}
                  onChange={(v) => set("courses", v)}
                  options={REFERRAL_COURSES}
                  error={errors.courses}
                />
              </FormField>
            </div>
          </div>

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 text-sm font-semibold text-white shadow-sm shadow-red-600/20 transition-[background-color,box-shadow,transform] duration-200 hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/25 active:scale-[0.98] disabled:opacity-70 sm:min-w-[200px]"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:-rotate-12" aria-hidden />}
              {submitting ? "Submitting…" : "Submit Referral"}
            </button>
          </div>
        </form>
    </section>
  );
}

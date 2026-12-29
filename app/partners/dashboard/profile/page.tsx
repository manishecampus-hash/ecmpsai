"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AlertCircle, BadgeCheck, Camera, CheckCircle2, Loader2, Save, ShieldCheck } from "lucide-react";
import { usePartner, usePartnerSession } from "@/components/partners/partner-provider";
import { PartnerSelect, toOptions } from "@/components/partners/partner-select";
import { PartnerPage } from "@/components/partners/partner-shell";
import {
  PartnerAvatar,
  PartnerBadge,
  PartnerFormField,
  partnerCard,
  partnerField,
  partnerPrimaryBtn,
  partnerSecondaryBtn,
} from "@/components/partners/partner-ui";
import { indianStates } from "@/data/indian-states";
import { errorMessage, partnerRequest, type Partner } from "@/lib/partner-api";
import { cn } from "@/lib/utils";

const STATE_OPTIONS = toOptions(indianStates);
const WORKING_MODEL_OPTIONS = toOptions(["Lead Only Model", "Lead + Admission Model"]);
const PARTNER_TYPE_OPTIONS = toOptions([
  "Educator / Teacher",
  "Coaching Institute / Tuition Center",
  "Career Counselor",
  "Content Creator / Influencer",
  "HR / Corporate Professional",
  "Freelancer / Entrepreneur",
  "Other",
]);
const FEEDBACK_MS = 4000;

type Feedback = { type: "success" | "error"; text: string };
type BusyAction = "save" | "email" | "profile";

const toForm = (partner: Partner) => ({
  fullName: partner.fullName || "",
  email: partner.email || "",
  city: partner.city || "",
  state: partner.state || "",
  partnerType: partner.partnerType || "",
  workingModel: partner.workingModel || "Lead Only Model",
  organization: partner.organization || "",
  bio: partner.bio || "",
  profileImage: partner.profileImage || "",
});

type ProfileForm = ReturnType<typeof toForm>;

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 280;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not supported"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("Invalid image file"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-slate-200 p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <h3 aria-hidden="true" className="mb-4 text-sm font-bold text-slate-900">
        {title}
      </h3>
      <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function PartnerProfilePage() {
  const partner = usePartner();
  const { updatePartner } = usePartnerSession();
  const [form, setForm] = useState(() => toForm(partner));
  const [busy, setBusy] = useState<BusyAction | null>(null);
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), FEEDBACK_MS);
    return () => clearTimeout(timer);
  }, [feedback]);

  const updateForm = (field: keyof ProfileForm, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  /** Runs one API action with its loading state, and shows the message it returns */
  const runAction = async (action: BusyAction, fallback: string, task: () => Promise<string>) => {
    setBusy(action);
    try {
      setFeedback({ type: "success", text: await task() });
    } catch (err) {
      setFeedback({ type: "error", text: errorMessage(err, fallback) });
    } finally {
      setBusy(null);
    }
  };

  const applyPartner = (next: Partner) => {
    updatePartner(next);
    setForm(toForm(next));
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      updateForm("profileImage", await resizeImageToDataUrl(file));
      setFeedback({ type: "success", text: "Image ready. Click Save Profile to apply." });
    } catch (err) {
      setFeedback({ type: "error", text: errorMessage(err, "Could not process image.") });
    }
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    const fallback = "Failed to update profile";
    return runAction("save", fallback, async () => {
      const data = await partnerRequest<{ partner: Partner }>("/profile", {
        method: "PATCH",
        body: form,
        fallback,
      });
      applyPartner(data.partner);
      return "Profile updated successfully.";
    });
  };

  const handleSendEmailOtp = () => {
    const fallback = "Failed to send OTP";
    return runAction("email", fallback, async () => {
      const data = await partnerRequest<{ message?: string }>("/verify-email/send", {
        method: "POST",
        fallback,
      });
      setEmailOtpSent(true);
      return data.message || "Verification OTP sent to your email.";
    });
  };

  const handleConfirmEmailOtp = () => {
    if (!emailOtp) return;
    const fallback = "Invalid OTP";
    return runAction("email", fallback, async () => {
      const data = await partnerRequest<{ partner: Partner }>("/verify-email/confirm", {
        method: "POST",
        body: { otp: emailOtp },
        fallback,
      });
      applyPartner(data.partner);
      setEmailOtpSent(false);
      setEmailOtp("");
      return "Email verified successfully!";
    });
  };

  const handleVerifyProfile = () => {
    const fallback = "Could not verify profile";
    return runAction("profile", fallback, async () => {
      const data = await partnerRequest<{ partner: Partner }>("/verify-profile", {
        method: "POST",
        fallback,
      });
      applyPartner(data.partner);
      return "Your partner profile is now verified!";
    });
  };

  return (
    <PartnerPage
      title="Account &amp; Profile"
      description="Upload your photo, verify your email &amp; profile, and manage your partner details."
    >
      <div className="grid items-start gap-5 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-1">
          {/* Profile Photo + Profile Verification */}
          <section className={partnerCard}>
            <div className="flex flex-col items-center p-6 text-center">
              <div className="relative">
                <PartnerAvatar name={form.fullName} image={form.profileImage} className="h-24 w-24 text-3xl" />
                <label
                  title="Upload photo"
                  className="absolute -bottom-1 -right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-red-600 text-white transition-colors focus-within:bg-red-800 hover:bg-red-700"
                >
                  <Camera className="h-4 w-4" />
                  <input
                    type="file"
                    accept="image/*"
                    aria-label="Upload profile image"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>
              <h2 className="mt-4 text-base font-bold text-slate-900">{partner.fullName}</h2>
              <p className="mt-0.5 text-[13px] text-slate-500">{partner.partnerCode}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Upload JPG/PNG photo. Click Save Profile to persist changes.
              </p>
            </div>
            <div className="border-t border-slate-200 p-5">
              {partner.profileVerified ? (
                <div className="flex items-center justify-center gap-1.5 text-sm font-semibold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" /> Profile Verified
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleVerifyProfile}
                  disabled={busy === "profile"}
                  className={`${partnerSecondaryBtn} w-full`}
                >
                  {busy === "profile" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                  Verify Profile
                </button>
              )}
            </div>
          </section>

          {/* Email Verification */}
          <section className={`${partnerCard} p-5`}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-slate-900">Email Verification</h2>
              {partner.emailVerified ? (
                <PartnerBadge tone="success">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                </PartnerBadge>
              ) : (
                <PartnerBadge tone="warning">Pending</PartnerBadge>
              )}
            </div>
            <p className="mt-2 break-words text-[13px] text-slate-500">{partner.email}</p>

            {!partner.emailVerified && (
              <button
                type="button"
                onClick={handleSendEmailOtp}
                disabled={busy === "email"}
                className={`${partnerSecondaryBtn} mt-4 w-full`}
              >
                {busy === "email" ? "Sending..." : "Verify Email"}
              </button>
            )}

            {emailOtpSent && !partner.emailVerified && (
              <div className="mt-3 flex items-center gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  aria-label="Email verification OTP"
                  maxLength={6}
                  value={emailOtp}
                  onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="6-digit OTP"
                  className={`${partnerField} !h-10 min-w-0 flex-1`}
                />
                <button
                  type="button"
                  onClick={handleConfirmEmailOtp}
                  disabled={busy === "email"}
                  className={partnerPrimaryBtn}
                >
                  Confirm
                </button>
              </div>
            )}
          </section>
        </div>

        <form onSubmit={handleSaveProfile} className={partnerCard}>
          <h2 className="px-5 py-4 text-base font-bold text-slate-900 sm:px-6">Partner Details</h2>

          <FormSection title="Personal information">
            <PartnerFormField label="Full Name *" htmlFor="partner-name">
              <input
                id="partner-name"
                type="text"
                value={form.fullName}
                onChange={(e) => updateForm("fullName", e.target.value)}
                required
                className={partnerField}
              />
            </PartnerFormField>
            <PartnerFormField label="Email Address *" htmlFor="partner-email">
              <input
                id="partner-email"
                type="email"
                value={form.email}
                onChange={(e) => updateForm("email", e.target.value)}
                required
                className={partnerField}
              />
            </PartnerFormField>
            <PartnerFormField
              label="Verified Mobile Number"
              htmlFor="partner-phone"
              hint={
                <span className="flex items-center gap-1 text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" /> Locked &amp; Unique
                </span>
              }
            >
              <input id="partner-phone" value={partner.phone || ""} disabled className={partnerField} />
            </PartnerFormField>
            <PartnerFormField label="Partner Code" htmlFor="partner-code">
              <input id="partner-code" value={partner.partnerCode || ""} disabled className={partnerField} />
            </PartnerFormField>
          </FormSection>

          <FormSection title="Location">
            <PartnerFormField label="State" htmlFor="partner-state">
              <PartnerSelect
                id="partner-state"
                label="State"
                value={form.state}
                onChange={(value) => updateForm("state", value)}
                options={STATE_OPTIONS}
                placeholder="Select state"
              />
            </PartnerFormField>
            <PartnerFormField label="City" htmlFor="partner-city">
              <input
                id="partner-city"
                type="text"
                value={form.city}
                onChange={(e) => updateForm("city", e.target.value)}
                className={partnerField}
              />
            </PartnerFormField>
          </FormSection>

          <FormSection title="Partnership details">
            <PartnerFormField label="Partner Type" htmlFor="partner-type">
              <PartnerSelect
                id="partner-type"
                label="Partner type"
                value={form.partnerType}
                onChange={(value) => updateForm("partnerType", value)}
                options={PARTNER_TYPE_OPTIONS}
                placeholder="Select partner type"
              />
            </PartnerFormField>
            <PartnerFormField label="Working Model" htmlFor="partner-model">
              <PartnerSelect
                id="partner-model"
                label="Working model"
                value={form.workingModel}
                onChange={(value) => updateForm("workingModel", value)}
                options={WORKING_MODEL_OPTIONS}
                placeholder="Select working model"
              />
            </PartnerFormField>
            <PartnerFormField label="Organization / Channel" htmlFor="partner-org" className="sm:col-span-2">
              <input
                id="partner-org"
                type="text"
                value={form.organization}
                onChange={(e) => updateForm("organization", e.target.value)}
                className={partnerField}
              />
            </PartnerFormField>
            <PartnerFormField label="Bio / About" htmlFor="partner-bio" className="sm:col-span-2">
              <textarea
                id="partner-bio"
                rows={4}
                value={form.bio}
                onChange={(e) => updateForm("bio", e.target.value)}
                placeholder="Tell us briefly about your counseling or teaching background..."
                className={cn(partnerField, "h-auto py-2.5")}
              />
            </PartnerFormField>
          </FormSection>

          <div className="flex justify-end border-t border-slate-200 px-5 py-4 sm:px-6">
            <button type="submit" disabled={busy === "save"} className={`${partnerPrimaryBtn} w-full sm:w-auto`}>
              {busy === "save" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Profile
            </button>
          </div>
        </form>
      </div>

      {/* Fixed, so the message is seen even when saving from the bottom of the form */}
      {feedback && (
        <div
          role="status"
          className={`fixed inset-x-4 !mt-0 top-28 z-50 flex items-start gap-2.5 rounded-[10px] border bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-lg sm:left-auto sm:right-6 sm:w-96 lg:top-24 ${
            feedback.type === "success" ? "border-emerald-300" : "border-red-300"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-600" />
          )}
          {feedback.text}
        </div>
      )}
    </PartnerPage>
  );
}

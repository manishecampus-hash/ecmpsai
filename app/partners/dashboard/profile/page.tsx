"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getPartnerPath, usePartnerPath } from "@/lib/partner-routes";
import {
  ArrowLeft,
  BadgeCheck,
  Camera,
  CheckCircle2,
  ClipboardList,
  Handshake,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";
import { indianStates } from "@/data/indian-states";

const FRONTEND_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

const PARTNER_TYPES = [
  "Educator / Teacher",
  "Coaching Institute / Tuition Center",
  "Career Counselor",
  "Content Creator / Influencer",
  "HR / Corporate Professional",
  "Freelancer / Entrepreneur",
  "Other",
];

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

export default function PartnerProfilePage() {
  const router = useRouter();
  const dashboardHref = usePartnerPath("/dashboard");
  const leadsHref = usePartnerPath("/dashboard/leads");
  const profileHref = usePartnerPath("/dashboard/profile");
  const [partner, setPartner] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [partnerType, setPartnerType] = useState("");
  const [workingModel, setWorkingModel] = useState("Lead Only Model");
  const [organization, setOrganization] = useState("");
  const [bio, setBio] = useState("");
  const [profileImage, setProfileImage] = useState("");

  // Email verification OTP
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState("");
  const [verifyingEmail, setVerifyingEmail] = useState(false);
  const [verifyingProfile, setVerifyingProfile] = useState(false);

  // Change password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const showFeedback = (type: "success" | "error", text: string) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4000);
  };

  const hydrate = (p: any) => {
    setPartner(p);
    setFullName(p.fullName || "");
    setEmail(p.email || "");
    setCity(p.city || "");
    setState(p.state || "");
    setPartnerType(p.partnerType || "");
    setWorkingModel(p.workingModel || "Lead Only Model");
    setOrganization(p.organization || "");
    setBio(p.bio || "");
    setProfileImage(p.profileImage || "");
    localStorage.setItem("ecampus_partner", JSON.stringify(p));
  };

  useEffect(() => {
    const token = localStorage.getItem("ecampus_partner_token");
    if (!token) {
      router.replace(getPartnerPath("/login"));
      return;
    }

    fetch(`${FRONTEND_API}/partners/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Unauthorized");
        const data = await res.json();
        hydrate(data.partner);
      })
      .catch(() => {
        localStorage.removeItem("ecampus_partner_token");
        localStorage.removeItem("ecampus_partner");
        router.replace(getPartnerPath("/login"));
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setProfileImage(dataUrl);
      showFeedback("success", "Image ready — click Save Profile to apply.");
    } catch (err: any) {
      showFeedback("error", err?.message || "Could not process image.");
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("ecampus_partner_token");
    if (!token) return;

    setSaving(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/profile`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fullName,
          email,
          city,
          state,
          partnerType,
          workingModel,
          organization,
          bio,
          profileImage,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to update profile");
      hydrate(data.partner);
      showFeedback("success", "Profile updated successfully.");
    } catch (err: any) {
      showFeedback("error", err?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleSendEmailOtp = async () => {
    const token = localStorage.getItem("ecampus_partner_token");
    if (!token) return;
    setVerifyingEmail(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/verify-email/send`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to send OTP");
      setEmailOtpSent(true);
      showFeedback("success", data?.message || "Verification OTP sent to your email.");
    } catch (err: any) {
      showFeedback("error", err?.message || "Failed to send verification OTP.");
    } finally {
      setVerifyingEmail(false);
    }
  };

  const handleConfirmEmailOtp = async () => {
    const token = localStorage.getItem("ecampus_partner_token");
    if (!token || !emailOtp.trim()) return;
    setVerifyingEmail(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/verify-email/confirm`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ otp: emailOtp.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Invalid OTP");
      hydrate(data.partner);
      setEmailOtpSent(false);
      setEmailOtp("");
      showFeedback("success", "Email verified successfully!");
    } catch (err: any) {
      showFeedback("error", err?.message || "Failed to verify email.");
    } finally {
      setVerifyingEmail(false);
    }
  };

  const handleVerifyProfile = async () => {
    const token = localStorage.getItem("ecampus_partner_token");
    if (!token) return;
    setVerifyingProfile(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/verify-profile`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Could not verify profile");
      hydrate(data.partner);
      showFeedback("success", "Your partner profile is now verified!");
    } catch (err: any) {
      showFeedback("error", err?.message || "Could not verify profile.");
    } finally {
      setVerifyingProfile(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("ecampus_partner_token");
    if (!token) return;
    setChangingPassword(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Failed to update password");
      setCurrentPassword("");
      setNewPassword("");
      showFeedback("success", "Password updated successfully.");
    } catch (err: any) {
      showFeedback("error", err?.message || "Failed to update password.");
    } finally {
      setChangingPassword(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ecampus_partner_token");
    localStorage.removeItem("ecampus_partner");
    router.push(getPartnerPath("/login"));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500 gap-2">
        <Loader2 className="h-5 w-5 animate-spin text-red-600" /> Loading Account Profile...
      </div>
    );
  }

  if (!partner) return null;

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
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          >
            <ClipboardList className="h-4 w-4" /> Leads
          </Link>
          <Link
            href={profileHref}
            className="flex items-center gap-2.5 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-700"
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

      <main className="flex-1 p-5 sm:p-8">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-600 md:hidden mb-2"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
              </Link>
              <h1 className="text-2xl font-extrabold text-slate-900">Account &amp; Profile</h1>
              <p className="text-xs text-slate-500">
                Upload your photo, verify your email &amp; profile, and manage your partner details.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {partner.profileVerified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" /> Profile Verified
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleVerifyProfile}
                  disabled={verifyingProfile}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  {verifyingProfile ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <ShieldCheck className="h-3.5 w-3.5" />
                  )}
                  Verify Profile
                </button>
              )}
            </div>
          </div>

          {feedback && (
            <div
              className={`rounded-xl border px-4 py-3 text-xs font-semibold ${
                feedback.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* Profile Photo + Email Verification */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="relative">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={fullName}
                    className="h-20 w-20 rounded-full object-cover border border-slate-200"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-2xl font-bold text-red-600">
                    {(fullName || "P").charAt(0).toUpperCase()}
                  </div>
                )}
                <label className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-900 text-white shadow hover:bg-red-600">
                  <Camera className="h-3.5 w-3.5" />
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Profile Image</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Upload JPG/PNG photo. Click Save Profile below to persist changes.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-red-600" /> Email Verification
                </h2>
                {partner.emailVerified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleSendEmailOtp}
                    disabled={verifyingEmail}
                    className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {verifyingEmail ? "Sending..." : "Verify Email"}
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-xs text-slate-500">{partner.email}</p>

              {emailOtpSent && !partner.emailVerified && (
                <div className="mt-3 flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={emailOtp}
                    onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter 6-digit OTP"
                    className="h-9 flex-1 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-red-500"
                  />
                  <button
                    type="button"
                    onClick={handleConfirmEmailOtp}
                    disabled={verifyingEmail}
                    className="h-9 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Confirm
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Profile Details Form */}
          <form onSubmit={handleSaveProfile} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Partner Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="h-10 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Verified Mobile Number</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                    <BadgeCheck className="h-3.5 w-3.5" /> Locked &amp; Unique
                  </span>
                </label>
                <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600">
                  <Phone className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={partner.phone || ""}
                    readOnly
                    disabled
                    className="h-full w-full cursor-not-allowed border-0 bg-transparent font-mono text-sm text-slate-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Email Address *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-10 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Partner Code</label>
                <input
                  type="text"
                  value={partner.partnerCode || ""}
                  readOnly
                  disabled
                  className="h-10 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-600"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">State</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                >
                  <option value="">Select state</option>
                  {indianStates.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Partner Type</label>
                <select
                  value={partnerType}
                  onChange={(e) => setPartnerType(e.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                >
                  {PARTNER_TYPES.map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Working Model</label>
                <select
                  value={workingModel}
                  onChange={(e) => setWorkingModel(e.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                >
                  <option value="Lead Only Model">Lead Only Model</option>
                  <option value="Lead + Admission Model">Lead + Admission Model</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">Organization / Channel</label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">Bio / About</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us briefly about your counseling or teaching background..."
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-900 outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-red-700 disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Profile
              </button>
            </div>
          </form>

          {/* Change Password */}
          <form onSubmit={handleChangePassword} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <KeyRound className="h-4 w-4 text-red-600" /> Change Password
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="h-10 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">New Password (min 8 chars)</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  className="h-10 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-red-500"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={changingPassword}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60"
              >
                {changingPassword ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                Update Password
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

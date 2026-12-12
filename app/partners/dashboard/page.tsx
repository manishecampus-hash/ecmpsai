"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getPartnerPath, usePartnerPath } from "@/lib/partner-routes";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  Handshake,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";

const FRONTEND_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

export default function PartnerDashboardPage() {
  const router = useRouter();
  const dashboardHref = usePartnerPath("/dashboard");
  const profileHref = usePartnerPath("/dashboard/profile");
  const [partner, setPartner] = useState<any>(null);
  const [loading, setLoading] = useState(true);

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
        setPartner(data.partner);
        localStorage.setItem("ecampus_partner", JSON.stringify(data.partner));
      })
      .catch(() => {
        localStorage.removeItem("ecampus_partner_token");
        localStorage.removeItem("ecampus_partner");
        router.replace(getPartnerPath("/login"));
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("ecampus_partner_token");
    localStorage.removeItem("ecampus_partner");
    router.push(getPartnerPath("/login"));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500 gap-2">
        <Loader2 className="h-5 w-5 animate-spin text-red-600" /> Loading Partner Dashboard...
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
            className="flex items-center gap-2.5 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-700"
          >
            <LayoutDashboard className="h-4 w-4" /> Dashboard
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
        <div className="mx-auto max-w-5xl space-y-6">
          {/* Mobile Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              {partner.profileImage ? (
                <img
                  src={partner.profileImage}
                  alt={partner.fullName}
                  className="h-14 w-14 rounded-full object-cover border border-slate-200"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-lg font-bold text-red-600">
                  {(partner.fullName || "P").charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-900">
                    Welcome, {partner.fullName}
                  </h1>
                  <span className="rounded-full bg-red-50 px-2.5 py-0.5 font-mono text-xs font-bold text-red-700">
                    {partner.partnerCode}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  {partner.partnerType} · {partner.workingModel}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={profileHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                Account Profile <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 md:hidden"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>
          </div>

          {/* Verification Prompt */}
          {(!partner.emailVerified || !partner.profileVerified) && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600" />
                <div>
                  <p className="text-sm font-bold text-amber-900">
                    Complete your Account &amp; Profile Verification
                  </p>
                  <p className="text-xs text-amber-800">
                    Verify your email address and complete your partner profile to unlock full portal features.
                  </p>
                </div>
              </div>
              <Link
                href={profileHref}
                className="rounded-full bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
              >
                Verify Now
              </Link>
            </div>
          )}

          {/* Status Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Mobile Number</span>
                <Phone className="h-4 w-4 text-emerald-600" />
              </div>
              <p className="mt-2 font-mono text-sm font-bold text-slate-900">{partner.phone}</p>
              <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <BadgeCheck className="h-3.5 w-3.5" /> Verified &amp; Unique
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Email Status</span>
                <Mail className="h-4 w-4 text-red-500" />
              </div>
              <p className="mt-2 truncate text-sm font-bold text-slate-900">{partner.email}</p>
              {partner.emailVerified ? (
                <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Email Verified
                </span>
              ) : (
                <Link
                  href={profileHref}
                  className="mt-1.5 inline-block text-[11px] font-semibold text-amber-700 hover:underline"
                >
                  Pending Verification →
                </Link>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Profile Status</span>
                <ShieldCheck className="h-4 w-4 text-red-500" />
              </div>
              <p className="mt-2 text-sm font-bold text-slate-900">
                {partner.profileVerified ? "Verified Partner" : "Pending Verification"}
              </p>
              <Link
                href={profileHref}
                className="mt-1.5 inline-block text-[11px] font-semibold text-red-600 hover:underline"
              >
                Manage Profile →
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Working Model</span>
                <Briefcase className="h-4 w-4 text-red-500" />
              </div>
              <p className="mt-2 text-sm font-bold text-slate-900">{partner.workingModel}</p>
              <span className="mt-1.5 inline-block text-[11px] text-slate-500">
                {[partner.city, partner.state].filter(Boolean).join(", ") || "India"}
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getPartnerPath, usePartnerPath } from "@/lib/partner-routes";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Handshake,
  KeyRound,
  Loader2,
  Phone,
  RefreshCw,
} from "lucide-react";

const FRONTEND_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

export default function PartnerLoginPage() {
  const router = useRouter();
  const backHref = usePartnerPath("/");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const sendOtpRequest = async () => {
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError("Please enter a valid 10-digit registered mobile number.");
      return;
    }

    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      const res = await fetch(`${FRONTEND_API}/partners/login/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: digits }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || "Could not send OTP.");
      }
      setPhone(digits);
      setStep("otp");
      setOtp("");
      setResendCooldown(30);
      setSuccessMsg(data?.message || `OTP sent to +91-${digits}`);
    } catch (err: any) {
      setError(err?.message || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    await sendOtpRequest();
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const cleanOtp = otp.replace(/\D/g, "").slice(0, 6);
    if (!/^\d{6}$/.test(cleanOtp)) {
      setError("Please enter the 6-digit OTP sent to your mobile.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/login/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp: cleanOtp }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || "Invalid or expired OTP.");
      }

      localStorage.setItem("ecampus_partner_token", data.token);
      localStorage.setItem("ecampus_partner", JSON.stringify(data.partner));
      router.push(getPartnerPath("/dashboard"));
    } catch (err: any) {
      setError(err?.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-50/50 via-white to-slate-50 px-4 py-12 flex flex-col items-center justify-center">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Partners
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-bold text-red-600">
            <Handshake className="h-3.5 w-3.5" /> Partner Portal
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-slate-900">
              {step === "phone" ? "Partner OTP Login" : "Verify Mobile OTP"}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {step === "phone"
                ? "Sign in with your authorized mobile number to access your Partner Dashboard."
                : `Enter the 6-digit OTP sent via SMS to +91-${phone}.`}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Registered Mobile Number *
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-white px-3 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100">
                  <Phone className="h-4 w-4 text-slate-400" />
                  <span className="ml-2 border-r border-slate-200 pr-2 text-xs font-semibold text-slate-500">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="w-full bg-transparent px-2.5 py-2.5 text-sm text-slate-900 outline-none"
                    autoFocus
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending OTP...
                  </>
                ) : (
                  <>
                    Send OTP <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                <span className="font-mono font-semibold text-slate-700">+91-{phone}</span>
                <button
                  type="button"
                  onClick={() => {
                    setStep("phone");
                    setOtp("");
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className="font-semibold text-red-600 hover:underline"
                >
                  Change number
                </button>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  6-Digit OTP *
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-white px-3 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100">
                  <KeyRound className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full bg-transparent px-2.5 py-2.5 font-mono text-sm tracking-[0.25em] text-slate-900 outline-none"
                    autoFocus
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Verifying...
                  </>
                ) : (
                  <>
                    Verify &amp; Sign In <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center pt-1">
                <button
                  type="button"
                  disabled={loading || resendCooldown > 0}
                  onClick={sendOtpRequest}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : "Resend OTP"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getPartnerPath, usePartnerPath } from "@/lib/partner-routes";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Handshake,
  KeyRound,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";

const FRONTEND_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

export default function PartnerLoginPage() {
  const router = useRouter();
  const backHref = usePartnerPath("/");
  const [mode, setMode] = useState<"login" | "forgot" | "reset">("login");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [resetEmail, setResetEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    if (!identifier.trim() || !password) {
      setError("Enter your email / partner code and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || "Invalid credentials.");
      }

      localStorage.setItem("ecampus_partner_token", data.token);
      localStorage.setItem("ecampus_partner", JSON.stringify(data.partner));
      router.push(getPartnerPath("/dashboard"));
    } catch (err: any) {
      setError(err?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendResetOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    if (!resetEmail.trim()) {
      setError("Enter your registered partner email.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resetEmail.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || "Failed to send reset OTP.");
      }
      setSuccessMsg(data?.message || "OTP sent to your email.");
      setMode("reset");
    } catch (err: any) {
      setError(err?.message || "Failed to send reset OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    if (!otp.trim() || newPassword.trim().length < 8) {
      setError("Enter the 6-digit OTP and a new password (min 8 characters).");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${FRONTEND_API}/partners/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: resetEmail.trim(),
          otp: otp.trim(),
          newPassword: newPassword.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || "Failed to reset password.");
      }
      setSuccessMsg("Password reset successfully! Please log in with your new password.");
      setIdentifier(resetEmail.trim());
      setPassword("");
      setOtp("");
      setNewPassword("");
      setMode("login");
    } catch (err: any) {
      setError(err?.message || "Failed to reset password.");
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
              {mode === "login"
                ? "Partner Login"
                : mode === "forgot"
                ? "Reset Password"
                : "Enter OTP & New Password"}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {mode === "login"
                ? "Sign in with your approved partner email, phone, or Partner Code."
                : mode === "forgot"
                ? "We will send a 6-digit verification code to your registered email."
                : `Enter the OTP sent to ${resetEmail}`}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === "login" && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Email / Partner Code / Mobile
                </label>
                <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-red-500">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="you@example.com or ECP-XXXXXX"
                    className="h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("forgot");
                      setError(null);
                      setSuccessMsg(null);
                    }}
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-red-500">
                  <Lock className="h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-red-600 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign In"}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
          )}

          {mode === "forgot" && (
            <form onSubmit={handleSendResetOtp} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Registered Email Address
                </label>
                <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-red-500">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-red-600 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send Reset OTP"}
              </button>
              <button
                type="button"
                onClick={() => setMode("login")}
                className="w-full text-center text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Back to Sign In
              </button>
            </form>
          )}

          {mode === "reset" && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  6-Digit OTP
                </label>
                <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-red-500">
                  <KeyRound className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    placeholder="123456"
                    className="h-full w-full border-0 bg-transparent text-sm tracking-widest text-slate-900 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  New Password (min 8 chars)
                </label>
                <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-red-500">
                  <Lock className="h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-red-600 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Reset Password"}
              </button>
              <button
                type="button"
                onClick={() => setMode("login")}
                className="w-full text-center text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Back to Sign In
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

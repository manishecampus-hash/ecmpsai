"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Smartphone,
  Mail,
  ArrowRight,
  ArrowLeft,
  RotateCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  User,
  GraduationCap,
  MapPin,
  Calendar,
  Check,
  MessageSquare,
  ShieldCheck,
  Gift,
  ChevronDown,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { OtpProgressButton } from "@/components/auth/otp-progress-button";
import { useAnimate } from "framer-motion";
import { indianStates } from "@/data/indian-states";
import { AIAdvisorModal, type AdvisorAnswers } from "@/components/layout/ai-advisor-modal";
import {
  fetchFormCourseOptions,
  getUtmParams,
  submitSignupLeadToCrm,
  type FormCourseOption,
} from "@/lib/signup-crm";

const countryCodes = [
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+1", flag: "🇺🇸", name: "US / Canada" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
  { code: "+65", flag: "🇸🇬", name: "Singapore" },
  { code: "+60", flag: "🇲🇾", name: "Malaysia" },
  { code: "+49", flag: "🇩🇪", name: "Germany" },
  { code: "+33", flag: "🇫🇷", name: "France" },
  { code: "+81", flag: "🇯🇵", name: "Japan" },
];

type SignupStep = "identifier" | "otp" | "details";

// Where to go after sign-up: a same-site path from ?returnUrl= (e.g. the home page's
// "AI career readiness" CTA sends /dashboard/agent), else the dashboard. Read at redirect time
// from window.location so the page doesn't need a Suspense boundary for useSearchParams.
function getReturnUrl() {
  try {
    const value = new URLSearchParams(window.location.search).get("returnUrl");
    if (value && value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\")) return value;
  } catch {}
  return "/dashboard";
}

export default function SignupPage() {
  const router = useRouter();

  const [mode, setMode] = useState<"mobile" | "email">("mobile");
  const [step, setStep] = useState<SignupStep>("identifier");

  // Identifier state
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [challengeId, setChallengeId] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpScope, animateOtp] = useAnimate();

  // Details state
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [formCourseOptions, setFormCourseOptions] = useState<FormCourseOption[]>([]);
  const [state, setState] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);

  useEffect(() => {
    fetchFormCourseOptions().then(setFormCourseOptions);
  }, []);

  // Advisor questionnaire
  const [showAdvisor, setShowAdvisor] = useState(false);

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fullPhone = `${countryCode}${phone.trim()}`;

  // Check if already authenticated
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ecampus_student");
      if (saved) {
        const student = JSON.parse(saved);
        if (student && (student.id || student.phone || student.email)) {
          router.replace(getReturnUrl());
        }
      }
    } catch {}
  }, [router]);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (mode === "mobile" && !/^\d{10}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (mode === "email" && !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "mobile"
            ? { phone: fullPhone }
            : { mode: "email", email: email.trim().toLowerCase() }
        ),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send verification code.");
      }

      setChallengeId(data.challenge_id || "");
      setResendCooldown(data.resend_cooldown || 30);
      setStep("otp");
    } catch (err: any) {
      setError(err.message || "Failed to send code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (overrideOtp?: string) => {
    if (loading || otpVerified) return;
    setError("");
    const code = (overrideOtp || otp).trim();

    if (!/^\d{6}$/.test(code)) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "mobile"
            ? { phone: fullPhone, otp: code, challenge_id: challengeId }
            : { email: email.trim().toLowerCase(), otp: code, challenge_id: challengeId }
        ),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Invalid OTP code. Please check and try again.");
      }

      // Let the boxes and button settle on their green "Verified" state before moving on
      setOtpVerified(true);
      await new Promise((r) => setTimeout(r, 450));

      // CRITICAL CHECK: If account was already made and questions already answered, do NOT ask again!
      if ((data.isExistingUser || data.hasProfileDetails) && data.hasProfileDetails && data.hasAdvisorProfile && data.student) {
        localStorage.setItem("ecampus_student", JSON.stringify(data.student));
        window.dispatchEvent(new Event("ecampus-auth-change"));
        router.push(getReturnUrl());
        return;
      }

      // Pre-fill whatever exists
      if (data.student) {
        if (data.student.name) setName(data.student.name);
        if (data.student.email && !email) setEmail(data.student.email);
        if (data.student.state) setState(data.student.state);
        if (data.student.course) setCourse(data.student.course);
        else if (data.student.coursesInterested?.length) setCourse(data.student.coursesInterested[0]);

        if (data.hasProfileDetails && !data.hasAdvisorProfile) {
          localStorage.setItem("ecampus_student", JSON.stringify(data.student));
          window.dispatchEvent(new Event("ecampus-auth-change"));
          setShowAdvisor(true);
          return;
        }
      }

      setStep("details");
    } catch (err: any) {
      setError(err.message || "Verification failed. Please try again.");
      // Wrong code: clear the boxes and give them a little shake
      setOtp("");
      if (otpScope.current) {
        animateOtp(otpScope.current, { x: [0, -8, 8, -5, 5, 0] }, { duration: 0.35 });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDetailsSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (mode === "mobile" && !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (mode === "email" && !/^\d{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!course.trim()) {
      setError("Please select a course you are interested in.");
      return;
    }

    setLoading(true);

    const rawPrev = localStorage.getItem("ecampus_student");
    const prevData = rawPrev ? JSON.parse(rawPrev) : {};
    const { utm_source, utm_medium, utm_campaign } = getUtmParams();

    const studentPayload = {
      ...prevData,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: fullPhone,
      coursesInterested: course ? [course] : (prevData.coursesInterested || []),
      course: course || prevData.course || undefined,
      state: state || prevData.state || undefined,
      referralCode: referralCode.trim() || prevData.referralCode || undefined,
      whatsappOptIn,
      utm_source,
      utm_medium,
      utm_campaign,
      joinedAt: prevData.joinedAt || new Date().toISOString(),
      ...(prevData.spinReward ? { spinReward: prevData.spinReward } : {}),
      ...(prevData.spinSkipped ? { spinSkipped: true } : {}),
    };

    try {
      await Promise.all([
        fetch("/api/auth/register-details", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...studentPayload, sendAdminEmail: true }),
        }),
        submitSignupLeadToCrm({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: fullPhone,
          course,
          state,
        }),
      ]);
    } catch {}

    localStorage.setItem("ecampus_student", JSON.stringify(studentPayload));
    window.dispatchEvent(new Event("ecampus-auth-change"));
    setLoading(false);

    // Proceed to advisor modal
    setShowAdvisor(true);
  };

  const finishOnboarding = async (answers?: AdvisorAnswers) => {
    if (answers) {
      const raw = localStorage.getItem("ecampus_student");
      const current = raw ? JSON.parse(raw) : {};
      const updated = { ...current, advisorProfile: answers };
      localStorage.setItem("ecampus_student", JSON.stringify(updated));
      window.dispatchEvent(new Event("ecampus-auth-change"));

      try {
        await fetch("/api/auth/register-details", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updated),
        });
      } catch {}
    }

    setShowAdvisor(false);
    router.push(getReturnUrl());
  };

  if (showAdvisor) {
    return (
      <AIAdvisorModal
        onClose={() => finishOnboarding()}
        onComplete={(answers) => finishOnboarding(answers)}
      />
    );
  }

  return (
    <div className="relative flex min-h-[calc(100dvh-64px)] flex-col justify-start overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-5 pb-24 sm:min-h-screen sm:justify-start sm:px-6 sm:pt-6 sm:pb-12 lg:px-8">
      {/* Decorative ambient background */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-red-100/50 rounded-full blur-3xl opacity-70" />
      <div className="pointer-events-none absolute -bottom-40 right-10 w-[400px] h-[300px] bg-amber-100/40 rounded-full blur-3xl opacity-60" />

      {/* Top Logo — mobile already shows it in the site header, so only from sm up */}
      <div className="relative z-10 hidden justify-center px-4 sm:flex">
        <Link href="/" className="relative block h-12 w-40" aria-label="eCampus home">
          <Image
            src="/image/logo.png"
            alt="eCampus Logo"
            fill
            className="object-contain"
            priority
          />
        </Link>
      </div>

      {/* Main Card */}
      <div className="relative z-10 mx-auto w-full max-w-[540px] px-3.5 sm:mt-4 sm:px-4">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_rgba(15,23,42,0.10)] sm:shadow-[0_25px_70px_rgba(15,23,42,0.12)] border border-slate-100">
          <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500" />

          <div className="px-4 py-5 min-[380px]:px-5 sm:p-7">
            {/* Step 1 heading — full "Sign up & get ₹20,000 off" offer banner image */}
            {step === "identifier" && (
              // -mt: pulls the banner up into the card's top padding (less white space above it)
              <div className="-mx-3 -mt-3 mb-3 min-[380px]:-mx-4 sm:-mx-4 sm:-mt-4 sm:mb-3">
                <h1 className="sr-only">Sign up and get ₹20,000 off on your online degree</h1>
                {/* Source image is 1983×793 with ~40px white margin on the left (artwork runs to the
                    right edge) — trim the left (x 40–1983) and let the banner run into the card padding
                    so it reads bigger, almost edge to edge on mobile. The empty strip at the bottom is
                    trimmed too (box = 1943×756 of the image — the artwork ends at y 748; the image keeps its own height and the box
                    clips the rest). */}
                <div className="relative aspect-[1943/756] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://ecampus-admin-ui.b-cdn.net/ecampus-images/Online%20Degree%20Signup_%20%E2%82%B920%2C000%20Off.png"
                    alt="Sign up and get up to ₹20,000 off on your online degree. Create your free account to explore top UGC online degrees, compare fees, and get exclusive offers."
                    className="absolute top-0 h-auto max-w-none select-none"
                    style={{ left: "-2.06%", width: "102.06%" }}
                    draggable={false}
                  />
                </div>
              </div>
            )}

            {/* Steps 2–3 heading — centred, same style as the login popup */}
            {step !== "identifier" && (
            <div className="mb-5 flex flex-col items-center text-center sm:mb-6">
              <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-600">
                {step === "otp" && (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" /> Verify {mode === "mobile" ? "Mobile" : "Email"}
                  </>
                )}
                {step === "details" && (
                  <>
                    <GraduationCap className="h-3.5 w-3.5" /> Complete Profile
                  </>
                )}
              </span>
              <h1 className="text-[22px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[26px]">
                {step === "otp" && "Enter verification code"}
                {step === "details" && "Almost there!"}
              </h1>
              <p className="mx-auto mt-1.5 max-w-[360px] text-[13px] leading-relaxed text-slate-500">
                {step === "otp" && (
                  <>
                    We sent a 6-digit code to{" "}
                    <span className="font-bold text-slate-900">
                      {mode === "mobile" ? `${countryCode} ${phone}` : email}
                    </span>
                  </>
                )}
                {step === "details" && "Tell us a little about yourself to personalise your degree recommendations."}
              </p>
            </div>
            )}

            {error && (
              <div className="mb-5 flex items-start gap-2.5 rounded-2xl p-3.5 text-xs bg-red-50 border border-red-200 text-red-700 leading-relaxed">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* STEP 1: IDENTIFIER INPUT */}
            {step === "identifier" && (
              <>
                <div className="grid grid-cols-2 p-1.5 bg-[#F0F4F8] rounded-2xl mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("mobile");
                      setError("");
                    }}
                    className={`flex h-11 items-center justify-center gap-2 text-[13px] font-bold rounded-xl transition-all cursor-pointer ${
                      mode === "mobile"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Smartphone className={`w-4 h-4 ${mode === "mobile" ? "text-red-600" : "text-slate-500"}`} />
                    Mobile Number
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("email");
                      setError("");
                    }}
                    className={`flex h-11 items-center justify-center gap-2 text-[13px] font-bold rounded-xl transition-all cursor-pointer ${
                      mode === "email"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Mail className={`w-4 h-4 ${mode === "email" ? "text-red-600" : "text-slate-500"}`} />
                    Email
                  </button>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-4">
                  {mode === "mobile" ? (
                    <div>
                      <label className="block text-[13px] font-semibold text-slate-800 mb-2">
                        Mobile Number
                      </label>
                      <div className="relative flex h-[52px] items-center overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xs transition-all hover:border-slate-400 focus-within:border-red-500 focus-within:ring-4 focus-within:ring-red-500/10">
                        {/* Country code: styled label with the native select laid over it (same as the login popup) */}
                        <div className="relative flex h-full shrink-0 items-center gap-1.5 border-r border-slate-200 px-4 text-slate-800 transition-colors hover:bg-slate-50/70">
                          <span className="text-[15px] font-bold tracking-tight text-slate-900">{countryCode}</span>
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                          <select
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            aria-label="Country code"
                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          >
                            {countryCodes.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.flag} {c.code} ({c.name})
                              </option>
                            ))}
                          </select>
                        </div>
                        <input
                          type="tel"
                          inputMode="numeric"
                          placeholder="Enter 10-digit number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                          autoFocus
                          required
                          className="h-full min-w-0 flex-1 !border-0 !bg-transparent px-4 text-base font-medium text-slate-900 !outline-none !shadow-none !ring-0 focus:!border-0 focus:!outline-none focus:!ring-0 focus:!shadow-none placeholder:text-slate-400 placeholder:font-normal"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        <input
                          type="email"
                          placeholder="name@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          autoFocus
                          required
                          className="w-full h-[52px] pl-10 pr-4 rounded-2xl border border-slate-300 bg-white text-slate-900 text-base placeholder:text-slate-400 outline-none hover:border-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 shadow-2xs transition-all"
                        />
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={loading || (mode === "mobile" ? phone.length !== 10 : !email.trim())}
                    className="group w-full h-[52px] rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-[15px] sm:text-base shadow-[0_12px_26px_-12px_rgba(220,38,38,0.85)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending verification code…
                      </>
                    ) : (
                      <>
                        Unlock My ₹20,000 Discount
                        <ArrowRight className="w-[18px] h-[18px] transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </Button>

                  <div className="space-y-2 pt-0.5 text-center">
                    <p className="flex items-center justify-center gap-1.5 text-[12.5px] text-slate-600">
                      <Lock className="h-3.5 w-3.5 text-slate-500" />
                      Your details are safe &amp; secure with eCampus
                    </p>
                    <p className="text-[11px] italic leading-relaxed text-slate-500">
                      *Discount is subject to university, program, eligibility and applicable offer terms.
                    </p>
                  </div>
                </form>
              </>
            )}

            {/* STEP 2: OTP VERIFICATION */}
            {step === "otp" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleVerifyOtp();
                }}
                className="space-y-5"
              >
                {/* OTP Pin Input — submits itself on the 6th digit (same look as the Login / Sign Up popup) */}
                <div ref={otpScope} className="flex justify-center py-1">
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={(val) => {
                      setOtp(val);
                      if (error) setError("");
                      if (val.length === 6) handleVerifyOtp(val);
                    }}
                    autoFocus
                  >
                    <InputOTPGroup className="gap-1.5 min-[360px]:gap-2 sm:gap-2.5">
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <InputOTPSlot
                          key={idx}
                          index={idx}
                          className={`h-11 w-9 min-[360px]:h-12 min-[360px]:w-10 sm:w-11 rounded-xl border text-lg sm:text-xl font-bold text-slate-900 shadow-xs transition-colors duration-200 first:rounded-xl first:border last:rounded-xl ${
                            idx < otp.length
                              ? otpVerified
                                ? "border-emerald-400 bg-emerald-50"
                                : "border-red-300 bg-white"
                              : "border-slate-200 bg-slate-50/60"
                          }`}
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                <OtpProgressButton filled={otp.length} loading={loading} verified={otpVerified} label="Verify & Continue" />

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("identifier");
                      setOtp("");
                      setOtpVerified(false);
                      setError("");
                    }}
                    className="text-slate-600 hover:underline flex items-center gap-1"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    Change {mode}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleSendOtp(e)}
                    disabled={resendCooldown > 0 || loading}
                    className="flex items-center gap-1 font-semibold text-red-600 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RotateCw className="w-3 h-3" />
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: DETAILS FORM */}
            {step === "details" && (
              <form onSubmit={handleDetailsSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      autoFocus
                      className="w-full h-11 pl-10 pr-4 rounded-2xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 shadow-xs"
                    />
                  </div>
                </div>

                {mode === "mobile" ? (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full h-11 pl-10 pr-4 rounded-2xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 shadow-xs"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <input
                        type="tel"
                        inputMode="numeric"
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        required
                        className="w-full h-11 pl-10 pr-4 rounded-2xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 shadow-xs"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Course Interested In <span className="text-[#DC2626] font-medium">*</span>
                    </label>
                    <select
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      required
                      className={`w-full h-11 px-3.5 rounded-2xl border border-slate-200 bg-white text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 shadow-xs cursor-pointer ${
                        course ? "text-slate-900 font-medium" : "text-slate-400"
                      }`}
                    >
                      <option value="">Select a course</option>
                      {formCourseOptions.map((c) => (
                        <option key={c.id} value={c.value} className="text-slate-900">
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your State
                    </label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-2xl border border-slate-200 bg-white text-slate-900 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 shadow-xs cursor-pointer"
                    >
                      <option value="">Select your state</option>
                      {indianStates.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* WhatsApp Opt-in Card */}
                <div
                  onClick={() => setWhatsappOptIn(!whatsappOptIn)}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7] p-3.5 cursor-pointer select-none transition-colors hover:bg-[#EAFBF0]"
                >
                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors ${
                      whatsappOptIn
                        ? "bg-[#059669] text-white shadow-2xs"
                        : "border-2 border-slate-300 bg-white"
                    }`}
                  >
                    {whatsappOptIn && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                      <MessageSquare className="h-4 w-4 text-[#059669] shrink-0" />
                      <span>Get updates on WhatsApp</span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#065F46]/80">
                      Receive university brochures, EMI options & counseling alerts.
                    </p>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="group mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#E11D48] hover:bg-[#BE123C] text-sm font-bold tracking-wide text-white shadow-[0_8px_20px_rgba(225,29,72,0.3)] transition-all active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Profile...</span>
                    </>
                  ) : (
                    <>
                      <span>Complete & Explore Universities</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </Button>
              </form>
            )}


          </div>
        </div>


      </div>
    </div>
  );
}
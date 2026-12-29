"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, RefreshCw, ShieldCheck, Smartphone } from "lucide-react";
import { PartnerOtpInput } from "@/components/partners/partner-otp-input";
import { BrandMotif, partnerField, partnerPrimaryBtn } from "@/components/partners/partner-ui";
import { errorMessage, partnerRequest, savePartnerSession, type Partner } from "@/lib/partner-api";
import { getPartnerPath, usePartnerPath } from "@/lib/partner-routes";
import { cn } from "@/lib/utils";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;
const TEAM_IMAGE = "https://ecampus-admin-ui.b-cdn.net/ecampus-images/partners-image1.jpeg";
const BENEFITS = [
  "Submit student leads to your assigned universities",
  "Track the live status of every lead",
  "Monthly payouts to your bank account",
];
/* Same figures as the partner page (components/partners/partner-sections.tsx) */
const NETWORK_STATS = [
  { value: "3,500+", label: "Active partners" },
  { value: "100+", label: "Universities" },
  { value: "28+", label: "States & UTs" },
];
const STEPS = [
  { key: "phone", label: "Mobile number", icon: Smartphone },
  { key: "otp", label: "Verify OTP", icon: ShieldCheck },
] as const;

type Step = (typeof STEPS)[number]["key"];

const submitBtn = cn(partnerPrimaryBtn, "h-12 w-full text-[15px]");

function StepProgress({ step }: { step: Step }) {
  const current = STEPS.findIndex(({ key }) => key === step);
  return (
    <ol className="grid grid-cols-2 border-b border-slate-200">
      {STEPS.map(({ key, label, icon: Icon }, index) => {
        const done = index < current;
        const reached = index <= current;
        const StepIcon = done ? Check : Icon;
        return (
          <li
            key={key}
            aria-current={index === current ? "step" : undefined}
            className={cn(
              "relative flex h-[52px] items-center justify-center gap-2 text-[13px] font-semibold",
              reached ? "text-red-700" : "text-slate-500"
            )}
          >
            <StepIcon className="h-4 w-4" /> {label}
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 -bottom-px h-0.5 origin-left bg-red-600 transition-transform duration-500 motion-reduce:transition-none",
                reached ? "scale-x-100" : "scale-x-0"
              )}
            />
          </li>
        );
      })}
    </ol>
  );
}

function BrandPanel() {
  return (
    <aside className="relative hidden overflow-hidden border-l border-slate-200 bg-white lg:flex lg:flex-col lg:justify-center lg:px-12 lg:py-10 xl:px-16">
      <div className="mx-auto w-full max-w-[540px]">
        <Image
          src={TEAM_IMAGE}
          alt="The eCampus team that supports every partner"
          width={1280}
          height={853}
          sizes="(min-width: 1024px) 540px, 1px"
          priority
          className="aspect-[16/10] w-full rounded-2xl object-cover object-[50%_35%] shadow-[0_24px_48px_-24px_rgba(15,23,42,0.35)]"
        />
        <h2 className="mt-8 text-balance text-2xl font-bold leading-tight text-slate-900 xl:text-[28px]">
          Guide students. Grow with eCampus.
        </h2>
        <ul className="mt-5 space-y-3">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3 text-[15px] text-slate-700">
              <Check className="h-4 w-4 flex-shrink-0 text-red-600" strokeWidth={3} />
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default function PartnerLoginPage() {
  const router = useRouter();
  const backHref = usePartnerPath("/");
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const clearMessages = () => {
    setError(null);
    setSuccessMsg(null);
  };

  const sendOtp = async () => {
    clearMessages();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit registered mobile number.");
      return;
    }

    setLoading(true);
    try {
      const data = await partnerRequest<{ message?: string }>("/login/send-otp", {
        method: "POST",
        body: { phone },
        auth: false,
        fallback: "Could not send OTP.",
      });
      setStep("otp");
      setOtp("");
      setResendCooldown(RESEND_SECONDS);
      setSuccessMsg(data.message || `OTP sent to +91-${phone}`);
    } catch (err) {
      setError(errorMessage(err, "Failed to send OTP. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (code = otp) => {
    if (loading) return;
    clearMessages();
    if (code.length !== OTP_LENGTH) {
      setError("Please enter the 6-digit OTP sent to your mobile.");
      return;
    }

    setLoading(true);
    try {
      const data = await partnerRequest<{ token: string; partner: Partner }>("/login/verify-otp", {
        method: "POST",
        body: { phone, otp: code },
        auth: false,
        fallback: "Invalid or expired OTP.",
      });
      savePartnerSession(data.token, data.partner);
      // Stays in the loading state until the dashboard opens
      router.push(getPartnerPath("/dashboard"));
    } catch (err) {
      setError(errorMessage(err, "OTP verification failed."));
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    return step === "phone" ? sendOtp() : verifyOtp();
  };

  // Verifies as soon as the last digit is in, like the main website login
  const handleOtpChange = (code: string) => {
    setOtp(code);
    if (code.length === OTP_LENGTH) verifyOtp(code);
  };

  const changeNumber = () => {
    setStep("phone");
    setOtp("");
    clearMessages();
  };

  return (
    <div className="grid min-h-screen w-full bg-white lg:grid-cols-2">
      <main className="relative flex flex-col overflow-hidden bg-slate-50 px-4 py-5 sm:px-10 lg:px-12 lg:py-8">
        <BrandMotif className="-left-44 top-24 hidden h-[34rem] text-[#edf1f6] sm:block" />
        <BrandMotif className="-bottom-40 -right-24 hidden h-[26rem] rotate-180 text-red-50 sm:block" />

        <div className="relative flex items-center justify-between gap-4">
          <Image src="/image/logo.png" alt="eCampus" width={1020} height={257} priority className="h-8 w-auto sm:h-9" />
          <Link
            href={backHref}
            className="inline-flex h-10 items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-red-700 focus-visible:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Partners
          </Link>
        </div>

        <div className="relative mx-auto flex w-full max-w-[460px] flex-1 flex-col justify-center pb-24 pt-8 lg:pb-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[inset_0_1px_0_#fff,0_32px_64px_-32px_rgba(15,23,42,0.32)]">
            <StepProgress step={step} />
            <div className="p-5 sm:p-8">
              <h1 className="text-2xl font-bold leading-tight text-slate-900 sm:text-[28px]">
                {step === "phone" ? "Partner Login" : "Verify your mobile"}
              </h1>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                {step === "phone"
                  ? "Sign in with your registered mobile number to open your Partner Dashboard."
                  : `Enter the 6-digit OTP sent via SMS to +91-${phone}.`}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" /> {error}
                  </div>
                )}
                {successMsg && (
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded-[10px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" /> {successMsg}
                  </div>
                )}

                {step === "phone" ? (
                  <div>
                    <label htmlFor="login-phone" className="mb-2 block text-sm font-semibold text-slate-800">
                      Registered Mobile Number
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex w-14 items-center justify-center border-r border-slate-300 text-[15px] font-semibold text-slate-600">
                        +91
                      </span>
                      <input
                        id="login-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        autoFocus
                        value={phone}
                        // Keeps the last 10 digits, so a pasted +91 number also works
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(-10))}
                        placeholder="10-digit mobile number"
                        className={cn(partnerField, "h-12 pl-[68px] text-base tabular-nums")}
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <label htmlFor="login-otp" className="text-sm font-semibold text-slate-800">
                        6-Digit OTP
                      </label>
                      <button
                        type="button"
                        onClick={changeNumber}
                        className="text-[13px] font-semibold text-red-700 underline-offset-2 hover:underline focus-visible:underline"
                      >
                        Change number
                      </button>
                    </div>
                    <PartnerOtpInput id="login-otp" length={OTP_LENGTH} value={otp} onChange={handleOtpChange} />
                  </div>
                )}

                <button type="submit" disabled={loading} className={submitBtn}>
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {step === "phone" ? "Sending OTP..." : "Verifying..."}
                    </>
                  ) : (
                    <>
                      {step === "phone" ? "Send OTP" : "Verify & Sign In"} <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                {step === "otp" && (
                  <button
                    type="button"
                    disabled={loading || resendCooldown > 0}
                    onClick={sendOtp}
                    className="mx-auto flex h-10 items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-red-700 focus-visible:underline disabled:text-slate-500"
                  >
                    <RefreshCw className="h-4 w-4" />
                    {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : "Resend OTP"}
                  </button>
                )}
              </form>

              {step === "phone" && (
                <p className="mt-6 text-center text-sm text-slate-600">
                  New to eCampus?{" "}
                  <Link href={backHref} className="font-semibold text-red-700 underline-offset-2 hover:underline">
                    Become a partner
                  </Link>
                </p>
              )}
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-3 divide-x divide-slate-300 text-center">
            {NETWORK_STATS.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse px-2">
                <dt className="mt-0.5 text-xs text-slate-600 sm:text-[13px]">{label}</dt>
                <dd className="font-heading text-lg font-bold text-slate-900 sm:text-xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>

      <BrandPanel />
    </div>
  );
}

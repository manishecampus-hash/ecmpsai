"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { usePartnerPath } from "@/lib/partner-routes";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Check,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  UserPlus,
  Users,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  User,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { indianStates } from "@/data/indian-states";
import FlowingLines from "@/components/about/flowing-lines";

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

const VALUE_PROPS = [
  { icon: Wallet, title: "Zero Investment", desc: "Free onboarding, zero franchise fee" },
  { icon: BadgeCheck, title: "On-Time Monthly Payouts", desc: "Transparent ledger & direct transfers" },
  { icon: Building2, title: "100+ Top Universities", desc: "UGC, NAAC A+ & AICTE approved" },
  { icon: ShieldCheck, title: "Dedicated RM & CRM", desc: "End-to-end sales & tech support" },
];

const PARTNER_INITIALS = [
  { initials: "RS", color: "bg-red-600" },
  { initials: "PN", color: "bg-slate-800" },
  { initials: "AV", color: "bg-red-500" },
  { initials: "SK", color: "bg-slate-600" },
  { initials: "MG", color: "bg-red-700" },
];

/* Who the program is for: cycled in the hero (same groups as the Eligibility section) */
const AUDIENCE_WORDS = [
  "Educators",
  "Coaching Centers",
  "Career Counselors",
  "Content Creators",
  "HR Professionals",
  "Entrepreneurs",
];

function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % AUDIENCE_WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-6 min-w-[150px] overflow-hidden align-bottom">
      <AnimatePresence initial={false}>
        <motion.span
          key={AUDIENCE_WORDS[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-0.5 whitespace-nowrap font-bold text-red-600"
        >
          {AUDIENCE_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* Three-step summary under the CTAs (full steps live in How It Works) */
const QUICK_STEPS = [
  { icon: UserPlus, title: "Register", desc: "Approved in 24h" },
  { icon: Users, title: "Refer Students", desc: "100+ universities" },
  { icon: Wallet, title: "Earn Monthly", desc: "Direct bank payouts" },
];

/* Wide curves that sweep across the hero (1440×640 viewBox, like FlowingLines) */
const HERO_SWEEP_LINES = [
  "M-40 250 C 260 170, 500 350, 780 270 S 1200 150, 1480 210",
  "M-40 330 C 280 260, 540 420, 840 330 S 1240 220, 1480 270",
  "M-40 420 C 320 360, 620 500, 920 400 S 1280 300, 1480 340",
  "M140 700 C 360 540, 600 470, 860 320 S 1180 140, 1340 -40",
];

/* CSS entrance animation: starts at first paint, before hydration, so the hero is never blank */
const ENTER =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-backwards duration-700 ease-out motion-reduce:animate-none";
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/* Shared field chrome: icon + control inside one bordered box that lights up on focus */
const fieldBox =
  "group relative flex h-10 items-center gap-2 rounded-lg border bg-white px-3 transition-colors duration-200 focus-within:ring-2 focus-within:ring-red-100";
const fieldInput =
  "h-full w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:bg-transparent focus:shadow-none focus:ring-0";
const fieldIcon =
  "h-4 w-4 flex-shrink-0 text-slate-400 transition-colors group-focus-within:text-red-500";

function borderFor(hasError: boolean) {
  return hasError
    ? "border-red-300 focus-within:border-red-500"
    : "border-slate-200 hover:border-slate-300 focus-within:border-red-500";
}

function FieldLabel({ children }: { children: ReactNode }) {
  return <label className="mb-1 block text-xs font-semibold text-slate-700">{children}</label>;
}

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1 text-[11px] font-medium text-red-600"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/* Styled replacement for <select>: same string values, keyboard + click-outside support */
function Dropdown({
  value,
  onChange,
  options,
  placeholder,
  icon: Icon,
  hasError,
  searchable = false,
  searchPlaceholder = "Search",
}: {
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder: string;
  icon?: LucideIcon;
  hasError: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const q = query.trim().toLowerCase();
  const filtered = q ? options.filter((o) => o.toLowerCase().includes(q)) : options;

  // Close when clicking anywhere outside
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  // On open: clear search, start on the current value, focus the search box
  useEffect(() => {
    if (!open) return;
    setQuery("");
    const current = options.indexOf(value);
    setActiveIndex(current >= 0 ? current : 0);
    if (searchable) requestAnimationFrame(() => searchRef.current?.focus());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Keep the highlighted option visible while using the arrow keys
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const choose = (option: string) => {
    onChange(option);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[activeIndex]) choose(filtered[activeIndex]);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={`${fieldBox} w-full cursor-pointer text-left ${
          open ? "border-red-500 ring-2 ring-red-100" : borderFor(hasError)
        }`}
      >
        {Icon && <Icon className={`${fieldIcon} ${open ? "text-red-500" : ""}`} />}
        <span className={`flex-1 truncate text-sm ${value ? "text-slate-900" : "text-slate-400"}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-red-500" : "text-slate-400"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 top-full z-40 mt-1.5 w-full min-w-[240px] origin-top overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_18px_40px_-12px_rgba(15,23,42,0.28)]"
          >
            {searchable && (
              <div className="border-b border-slate-100 p-2">
                <div className="flex h-8 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 focus-within:border-red-300 focus-within:bg-white">
                  <Search className="h-3.5 w-3.5 flex-shrink-0 text-slate-400" />
                  <input
                    ref={searchRef}
                    type="text"
                    autoComplete="off"
                    spellCheck={false}
                    aria-label={searchPlaceholder}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setActiveIndex(0);
                    }}
                    placeholder={searchPlaceholder}
                    className="h-full w-full border-0 bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400 focus:bg-transparent focus:shadow-none focus:ring-0"
                  />
                </div>
              </div>
            )}
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              className="max-h-52 overflow-y-auto overscroll-contain p-1"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-2 text-xs text-slate-400">No matches found</li>
              ) : (
                filtered.map((option, i) => {
                  const selected = option === value;
                  const highlighted = i === activeIndex;
                  return (
                    <li
                      key={option}
                      data-index={i}
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setActiveIndex(i)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => choose(option)}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[13px] leading-snug transition-colors ${
                        highlighted ? "bg-red-50 text-red-700" : "text-slate-700"
                      } ${selected ? "font-semibold" : "font-medium"}`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="h-3.5 w-3.5 flex-shrink-0 text-red-600" />}
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PartnerHero() {
  const loginHref = usePartnerPath("/login");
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

  /* Live progress for the six required fields; same rules as validate() */
  const requiredDone = [
    form.fullName.trim().length >= 2,
    /^[6-9]\d{9}$/.test(form.phone.trim()),
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()),
    !!form.state,
    form.city.trim().length >= 2,
    !!form.partnerType,
  ].filter(Boolean).length;
  const progress = Math.round((requiredDone / 6) * 100);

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
    <MotionConfig reducedMotion="user">
      <section className="relative border-b border-slate-100 bg-white pb-8 pt-6 sm:pb-10 sm:pt-8 lg:pb-12 lg:pt-8">
        {/* Background: the site's flowing red lines (same component as the About and Invite & Earn pages) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <FlowingLines
            lines={HERO_SWEEP_LINES}
            duration={13}
            className="opacity-60 [mask-image:linear-gradient(to_right,transparent,black_25%,black_75%,transparent)]"
          />
          <FlowingLines className="[mask-image:linear-gradient(to_right,transparent_20%,black_65%)]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12 lg:px-8">
          {/* Left: Copy & Value Props */}
          <div className="lg:pt-3">
            <span
              style={delay(0)}
              className={`${ENTER} inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-red-50/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              eCampus Partner Program
              <Sparkles className="h-3.5 w-3.5 text-red-500" />
            </span>

            <h1
              style={delay(80)}
              className={`${ENTER} mt-4 text-[26px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[32px] lg:text-[38px] lg:leading-[1.15]`}
            >
              Start Your Own EdTech Business.{" "}
              <span className="text-red-500">
                Empower Students &amp;{" "}
                <span className="relative inline-block whitespace-nowrap">
                  Earn Monthly.
                  <svg
                    aria-hidden
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-2.5 w-full text-red-300"
                  >
                    <motion.path
                      d="M2 9 C 50 2, 120 2, 198 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.1, delay: 0.7, ease: "easeInOut" }}
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p
              style={delay(160)}
              className={`${ENTER} mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7`}
            >
              Join India&apos;s fast-growing higher education partner network with{" "}
              <strong className="font-semibold text-slate-900">zero investment</strong>. Guide
              learners to 100+ UGC-approved online degrees and certifications, backed by
              eCampus&apos;s AI Degree Finder, CRM, and on-time monthly payouts.
            </p>

            <p
              style={delay(220)}
              className={`${ENTER} mt-3 flex items-center gap-2 text-sm font-medium text-slate-600`}
            >
              <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-red-500" />
              Ideal for <RotatingWord />
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {VALUE_PROPS.map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={title}
                  style={delay(240 + i * 70)}
                  className={`${ENTER} group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-[0_6px_16px_rgba(15,23,42,0.08)]`}
                >
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors duration-300 group-hover:bg-red-500 group-hover:text-white sm:h-9 sm:w-9">
                    <Icon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold leading-4 text-slate-900 sm:text-[13px]">{title}</p>
                    <p className="hidden text-[11px] leading-4 text-slate-500 sm:block">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={delay(540)} className={`${ENTER} mt-5 flex flex-wrap items-center gap-2.5`}>
              <a
                href={loginHref}
                className="group inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
              >
                Partner Login
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-red-200 hover:text-red-600"
              >
                See How It Works
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            <div style={delay(620)} className={`${ENTER} mt-5 flex items-center gap-3`}>
              <div className="flex -space-x-2">
                {PARTNER_INITIALS.map(({ initials, color }, i) => (
                  <span
                    key={initials}
                    style={delay(700 + i * 90)}
                    className={`animate-in zoom-in-50 fade-in fill-mode-backwards duration-500 motion-reduce:animate-none transition-transform hover:z-10 hover:-translate-y-1 relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white ${color}`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <p className="text-xs leading-5 text-slate-600">
                Trusted by <strong className="text-slate-900">3,500+</strong> partners across{" "}
                <strong className="text-slate-900">28+</strong> states
              </p>
            </div>

            <div
              style={delay(760)}
              className={`${ENTER} mt-6 hidden items-center gap-2 rounded-xl border border-dashed border-red-200 bg-red-50/40 p-3 lg:flex`}
            >
              {QUICK_STEPS.map(({ icon: Icon, title, desc }, i) => (
                <div key={title} className="flex flex-1 items-center gap-2">
                  <div className="group flex flex-1 items-center gap-2.5">
                    <span className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white text-red-500 shadow-sm ring-1 ring-red-100 transition-colors duration-300 group-hover:bg-red-500 group-hover:text-white">
                      <Icon className="h-4 w-4" />
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white">
                        {i + 1}
                      </span>
                    </span>
                    <div>
                      <p className="text-[13px] font-bold leading-4 text-slate-900">{title}</p>
                      <p className="text-[11px] leading-4 text-slate-500">{desc}</p>
                    </div>
                  </div>
                  {i < QUICK_STEPS.length - 1 && (
                    <ChevronRight className="h-4 w-4 flex-shrink-0 text-red-300" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Partner Registration Form */}
          <div
            id="partner-form"
            style={delay(200)}
            className={`${ENTER} relative mx-auto w-full max-w-[440px] scroll-mt-24 lg:mr-0`}
          >
            <div className="relative rounded-2xl border border-slate-200 bg-white shadow-[0_16px_40px_-16px_rgba(15,23,42,0.18)]">
              {/* Top strip doubles as the progress bar for the six required fields */}
              <div className="h-1.5 w-full overflow-hidden rounded-t-2xl bg-red-100">
                <motion.div
                  className={`h-full ${
                    submittedName || progress === 100 ? "bg-emerald-500" : "bg-red-600"
                  }`}
                  initial={false}
                  animate={{ width: submittedName ? "100%" : `${Math.max(progress, 6)}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </div>

              <div className="px-4 pb-5 pt-4 sm:px-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-[17px] font-bold tracking-tight text-slate-900">
                      Become an eCampus Partner
                    </h2>
                    <p className="mt-0.5 text-[11.5px] leading-4 text-slate-500">
                      Fill in your details — our partner team will onboard you within 24 hours.
                    </p>
                  </div>
                  {!submittedName && (
                    <span
                      className={`inline-flex flex-shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider ring-1 transition-colors ${
                        progress === 100
                          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                          : "bg-red-50 text-red-600 ring-red-100"
                      }`}
                    >
                      {progress === 100 ? (
                        <>
                          <Check className="h-3 w-3" /> Ready
                        </>
                      ) : (
                        `${requiredDone}/6 done`
                      )}
                    </span>
                  )}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {submittedName ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.35 }}
                      className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100"
                      >
                        <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                      </motion.div>
                      <h3 className="mt-3 text-base font-bold text-emerald-900">
                        Application Received, {submittedName}!
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-emerald-800">
                        Thank you for applying to the eCampus Partner Program. Our Partner
                        Relationship Manager will reach out shortly to activate your dashboard.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedName(null)}
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                      >
                        Submit Another Application
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-3.5 space-y-3 border-t border-slate-100 pt-3.5"
                    >
                      <AnimatePresence>
                        {submitError && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                          >
                            {submitError}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <FieldLabel>Full Name *</FieldLabel>
                          <div className={`${fieldBox} ${borderFor(!!errors.fullName)}`}>
                            <User className={fieldIcon} />
                            <input
                              type="text"
                              value={form.fullName}
                              onChange={(e) => setField("fullName", e.target.value)}
                              placeholder="Enter your name"
                              className={fieldInput}
                            />
                          </div>
                          <FieldError message={errors.fullName} />
                        </div>

                        <div>
                          <FieldLabel>Mobile Number *</FieldLabel>
                          <div className={`${fieldBox} ${borderFor(!!errors.phone)}`}>
                            <Phone className={fieldIcon} />
                            <input
                              type="tel"
                              maxLength={10}
                              value={form.phone}
                              onChange={(e) => setField("phone", e.target.value.replace(/\D/g, ""))}
                              placeholder="10-digit mobile"
                              className={fieldInput}
                            />
                          </div>
                          <FieldError message={errors.phone} />
                        </div>
                      </div>

                      <div>
                        <FieldLabel>Email Address *</FieldLabel>
                        <div className={`${fieldBox} ${borderFor(!!errors.email)}`}>
                          <Mail className={fieldIcon} />
                          <input
                            type="email"
                            value={form.email}
                            onChange={(e) => setField("email", e.target.value)}
                            placeholder="you@example.com"
                            className={fieldInput}
                          />
                        </div>
                        <FieldError message={errors.email} />
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <FieldLabel>State *</FieldLabel>
                          <Dropdown
                            value={form.state}
                            onChange={(v) => setField("state", v)}
                            options={indianStates}
                            placeholder="Select state"
                            icon={MapPin}
                            hasError={!!errors.state}
                            searchable
                            searchPlaceholder="Search state"
                          />
                          <FieldError message={errors.state} />
                        </div>

                        <div>
                          <FieldLabel>City *</FieldLabel>
                          <div className={`${fieldBox} ${borderFor(!!errors.city)}`}>
                            <Building2 className={fieldIcon} />
                            <input
                              type="text"
                              value={form.city}
                              onChange={(e) => setField("city", e.target.value)}
                              placeholder="Enter city"
                              className={fieldInput}
                            />
                          </div>
                          <FieldError message={errors.city} />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <FieldLabel>Partner Type / Profession *</FieldLabel>
                          <Dropdown
                            value={form.partnerType}
                            onChange={(v) => setField("partnerType", v)}
                            options={PARTNER_TYPES}
                            placeholder="Select profession"
                            icon={Briefcase}
                            hasError={!!errors.partnerType}
                          />
                          <FieldError message={errors.partnerType} />
                        </div>

                        <div>
                          <FieldLabel>Organization / Channel (Optional)</FieldLabel>
                          <div className={`${fieldBox} ${borderFor(false)}`}>
                            <input
                              type="text"
                              value={form.organization}
                              onChange={(e) => setField("organization", e.target.value)}
                              placeholder="Institute or channel name"
                              className={fieldInput}
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <FieldLabel>Preferred Working Model</FieldLabel>
                        <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
                          {WORKING_MODELS.map((model) => {
                            const active = form.workingModel === model.id;
                            return (
                              <button
                                key={model.id}
                                type="button"
                                onClick={() => setField("workingModel", model.id)}
                                aria-pressed={active}
                                className={`group relative z-0 flex min-h-[64px] items-start gap-2 rounded-lg px-3 py-2.5 text-left transition-colors duration-200 ${
                                  active ? "text-red-700" : "text-slate-700 hover:bg-white/70"
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="partner-working-model"
                                    style={{ borderRadius: 8 }}
                                    className="absolute inset-0 -z-10 rounded-lg border border-red-300 bg-red-50 shadow-[0_4px_12px_-6px_rgba(220,38,38,0.35)]"
                                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                  />
                                )}
                                <span
                                  className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                                    active ? "border-red-600 bg-white" : "border-slate-300 bg-white group-hover:border-red-300"
                                  }`}
                                >
                                  <motion.span
                                    initial={false}
                                    animate={{ scale: active ? 1 : 0 }}
                                    className="h-2 w-2 rounded-full bg-red-600"
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-bold leading-4">{model.title}</span>
                                  <span
                                    className={`mt-1 block text-[11px] leading-[14px] ${
                                      active ? "text-red-600/80" : "text-slate-500"
                                    }`}
                                  >
                                    {model.subtitle}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <motion.button
                        type="submit"
                        disabled={submitting}
                        whileTap={{ scale: 0.98 }}
                        className="group flex h-11 w-full items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-6 text-sm font-bold text-red-600 transition-all duration-300 hover:border-red-700 hover:bg-red-700 hover:text-white hover:shadow-[0_8px_20px_-8px_rgba(185,28,28,0.6)] disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                          </>
                        ) : (
                          <>
                            Become a Partner{" "}
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </motion.button>

                      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-medium text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Lock className="h-3 w-3" /> Your details are secure
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3 text-red-500" /> 100% free to join
                        </span>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

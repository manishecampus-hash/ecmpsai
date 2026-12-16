"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { usePartnerPath } from "@/lib/partner-routes";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe2,
  GraduationCap,
  Headphones,
  Laptop,
  Megaphone,
  Quote,
  Sparkles,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const TEAM_IMAGE = "https://ecampus-admin-ui.b-cdn.net/ecampus-images/partners-image1.jpeg";
const OFFICE_IMAGE = "https://ecampus-admin-ui.b-cdn.net/ecampus-images/partners-image2.png";

/* Why partner: one number from the program terms per card, short labels only */
const WHY_PARTNER: {
  icon: LucideIcon;
  prefix?: string;
  value?: number;
  display?: string;
  suffix?: string;
  title: string;
  note: string;
}[] = [
  { icon: Wallet, prefix: "₹", value: 0, title: "Zero Investment", note: "No franchise or setup fee" },
  { icon: Clock, value: 24, suffix: " hrs", title: "Quick Approval", note: "Account live within a day" },
  { icon: TrendingUp, value: 2, title: "Earning Models", note: "Lead Only or Lead + Admission" },
  { icon: Headphones, display: "1:1", title: "Dedicated RM", note: "Tech & sales support" },
];

const AUDIENCE: { icon: LucideIcon; title: string }[] = [
  { icon: GraduationCap, title: "Educators & Teachers" },
  { icon: BookOpen, title: "Coaching & Tuition Centers" },
  { icon: Briefcase, title: "Career Counselors" },
  { icon: Megaphone, title: "Content Creators" },
  { icon: Users, title: "HR Professionals" },
  { icon: Award, title: "Entrepreneurs & Homemakers" },
];

const STEPS: { number: string; title: string; icon: LucideIcon }[] = [
  { number: "01", title: "Register & Get Approved", icon: UserPlus },
  { number: "02", title: "Promote & Guide Students", icon: Megaphone },
  { number: "03", title: "Boost Revenue Monthly", icon: Wallet },
];

/* How It Works chain (1200×260 viewBox): circle centres for the three steps */
const CHAIN_X = [200, 600, 1000];
/* Mobile: the same idea turned vertical (64×300 viewBox), crossing the centre at each step */
const WAVE_PATH_MOBILE =
  "M32 0 C 56 12, 56 38, 32 50 C 8 62, 8 88, 32 100 C 56 112, 56 138, 32 150 C 8 162, 8 188, 32 200 C 56 212, 56 238, 32 250 C 8 262, 8 288, 32 300";

const MODELS = [
  {
    tag: "Model 01",
    title: "Lead Only Model",
    description:
      "Simply generate and share student leads with eCampus. Our dedicated counselor team takes complete charge of calling, counseling, documentation, and post-admission support while you earn on every confirmed enrolment.",
    points: ["You share the lead", "We counsel & convert", "You earn on enrolment"],
  },
  {
    tag: "Model 02 · Higher Payouts",
    title: "Lead + Admission Model",
    description:
      "Handle the end-to-end journey — from initial lead generation and student counseling to completing university documentation — and submit the admission directly on the partner portal for maximum revenue share.",
    points: ["You counsel the student", "You submit on the portal", "Maximum revenue share"],
  },
];

/* Headline numbers: value is animated up from 0, suffix and separators are kept */
const HEADLINE_STATS = [
  { icon: Building2, value: 100, suffix: "+", label: "Partner Universities" },
  { icon: Users, value: 3500, suffix: "+", label: "Active Partners" },
  { icon: GraduationCap, value: 15000, suffix: "+", label: "Students Guided" },
  { icon: Globe2, value: 28, suffix: "+", label: "States & UTs" },
];

const STATS = [
  { value: 28, suffix: "+", label: "States & UTs Covered" },
  { value: 3500, suffix: "+", label: "Active Partners Across India" },
  { value: 15000, suffix: "+", label: "Students Guided & Enrolled" },
];

const NETWORK_SUPPORT: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: UserCheck, title: "Dedicated Relationship Manager", desc: "One point of contact for every query" },
  { icon: BarChart3, title: "Real-time CRM & payout ledger", desc: "See every lead and payout clearly" },
  { icon: Laptop, title: "Training before your first lead", desc: "Learn the programs before you start" },
  { icon: Megaphone, title: "Marketing kits ready to share", desc: "Creatives and brochures for your channels" },
];

const PROGRAMS = [
  "Online MBA",
  "Online MCA",
  "Online BBA",
  "Online BCA",
  "Online M.Com",
  "Online B.Com",
  "Online MA",
  "Online BA",
  "PG Diploma",
  "Doctorate (DBA)",
  "Executive Programs",
  "Certifications",
];

const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    role: "Coaching Center Owner · Jaipur",
    quote:
      "Partnering with eCampus helped us guide our 12th-pass and graduate students to UGC-approved online degrees without any setup cost.",
  },
  {
    name: "Priya Nair",
    role: "Career Counselor · Kochi",
    quote:
      "The Lead Only model is effortless. My Relationship Manager handles every follow-up call, and monthly payouts always arrive on time.",
  },
  {
    name: "Ankit Verma",
    role: "EdTech Creator · Lucknow",
    quote:
      "Having 100+ universities and transparent fee comparisons in one place makes recommending programs to my audience super easy.",
  },
];

/* ---------- Motion helpers ---------- */

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const VIEWPORT = { once: true, margin: "-60px" } as const;

/* Card look shared with the rest of the site (FAQ, course cards) */
const CARD =
  "rounded-xl border border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition-all duration-300 hover:border-red-200 hover:shadow-[0_8px_20px_rgba(15,23,42,0.08)]";

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* Same badge + heading pattern as the home page sections */
function SectionHeading({
  icon: Icon = Sparkles,
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: {
  icon?: LucideIcon;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/60 bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900">
        <Icon className="h-3.5 w-3.5 text-red-500" />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-[23px] font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-red-500">{highlight}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-[15px]">{description}</p>
      )}
    </Reveal>
  );
}

/* How It Works: steps light up 1 → 2 → 3 as the page scrolls past.
   Desktop draws a horizontal wave; mobile keeps the vertical wave. Both fill with scroll. */
function HowItWorksSteps() {
  const reduce = useReducedMotion();
  const deskRef = useRef<HTMLDivElement>(null);
  const mobRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress: deskProgress } = useScroll({
    target: deskRef,
    offset: ["start 85%", "end 45%"],
  });
  const { scrollYProgress: mobProgress } = useScroll({
    target: mobRef,
    offset: ["start 80%", "end 55%"],
  });

  // Desktop chain: steps light up one after another as the block scrolls through view
  const [deskActive, setDeskActive] = useState(0);
  useMotionValueEvent(deskProgress, "change", (v) =>
    setDeskActive(v >= 0.75 ? 3 : v >= 0.45 ? 2 : v >= 0.1 ? 1 : 0),
  );

  // Mobile wave: the steps sit at 1/6, 3/6 and 5/6 of its length
  const [mobActive, setMobActive] = useState(0);
  useMotionValueEvent(mobProgress, "change", (v) =>
    setMobActive(v >= 0.83 ? 3 : v >= 0.5 ? 2 : v >= 0.12 ? 1 : 0),
  );

  const desk = reduce ? 3 : deskActive;
  const mob = reduce ? 3 : mobActive;

  return (
    <div>
      <div>
        <SectionHeading
          icon={TrendingUp}
          eyebrow="How It Works"
          title="From Registration to Monthly Payouts in"
          highlight="3 Steps"
        />

        {/* Desktop: a chain of linked circles; each step lights up as you scroll */}
        <div ref={deskRef} className="relative mx-auto mt-8 hidden max-w-5xl md:block">
          <div className="relative">
            <svg
              aria-hidden
              viewBox="0 0 1200 260"
              className="block h-auto w-full drop-shadow-[0_18px_28px_rgba(220,38,38,0.16)]"
            >
              <defs>
                <linearGradient id="hiw-chain" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fecaca" />
                  <stop offset="100%" stopColor="#fca5a5" />
                </linearGradient>
                {/* Blur + alpha threshold melts the circles and band into one smooth shape */}
                <filter id="hiw-goo" x="-10%" y="-20%" width="120%" height="140%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
                  <feColorMatrix
                    in="blur"
                    mode="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
                  />
                </filter>
              </defs>
              <g filter="url(#hiw-goo)" fill="url(#hiw-chain)">
                <rect x="200" y="78" width="800" height="104" />
                {CHAIN_X.map((cx) => (
                  <circle key={cx} cx={cx} cy="130" r="118" />
                ))}
              </g>
            </svg>

            {/* Dots and arrow between the circles */}
            {[33.333, 66.667].map((left, i) => {
              const passed = desk > i + 1;
              return (
                <div
                  key={left}
                  style={{ left: `${left}%` }}
                  className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5"
                >
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 rounded-full bg-white/80" />
                  ))}
                  <span
                    className={`mx-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white transition-colors duration-500 ${
                      passed ? "bg-white text-red-500" : "text-white"
                    }`}
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 rounded-full bg-white/80" />
                  ))}
                </div>
              );
            })}

            {/* White discs with the number and icon */}
            {STEPS.map(({ number, icon: Icon }, i) => {
              const reached = i < desk;
              return (
                <div
                  key={number}
                  style={{ left: `${(CHAIN_X[i] / 1200) * 100}%` }}
                  className="absolute top-1/2 aspect-square w-[15%] -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    animate={{ scale: i + 1 === desk ? 1.06 : 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="flex h-full w-full items-center justify-center rounded-full bg-white shadow-[0_14px_30px_-10px_rgba(153,27,27,0.45)]"
                  >
                    <div className="flex h-[84%] w-[84%] flex-col items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-slate-50 to-white shadow-[inset_0_4px_12px_rgba(15,23,42,0.08)]">
                      <span
                        className={`text-2xl font-extrabold leading-none tracking-tight transition-colors duration-500 lg:text-[34px] ${
                          reached ? "text-red-400" : "text-slate-300"
                        }`}
                      >
                        {number}
                      </span>
                      <Icon
                        className={`h-6 w-6 transition-colors duration-500 lg:h-8 lg:w-8 ${
                          reached ? "text-red-500" : "text-slate-300"
                        }`}
                      />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Dashed drop line and heading under each circle */}
          <ol className="grid grid-cols-3">
            {STEPS.map(({ number, title }, i) => {
              const reached = i < desk;
              return (
                <li key={number} className="flex flex-col items-center text-center">
                  <span
                    className={`h-10 border-l-2 border-dashed transition-colors duration-500 ${
                      reached ? "border-red-300" : "border-slate-200"
                    }`}
                  />
                  <h3
                    className={`mt-3 text-lg font-bold leading-snug transition-colors duration-500 ${
                      reached ? "text-slate-900" : "text-slate-400"
                    }`}
                  >
                    {title}
                  </h3>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile: the wave runs down the left and fills as you scroll */}
        <div className="relative mx-auto mt-8 w-full max-w-sm md:hidden">
          <svg
            aria-hidden
            viewBox="0 0 64 300"
            preserveAspectRatio="none"
            fill="none"
            className="absolute left-0 top-0 h-full w-16"
          >
            <path
              d={WAVE_PATH_MOBILE}
              stroke="#fee2e2"
              strokeWidth="8"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d={WAVE_PATH_MOBILE}
              stroke="#dc2626"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: reduce ? 1 : mobProgress }}
            />
          </svg>
          <ol ref={mobRef}>
            {STEPS.map(({ number, title, icon: Icon }, i) => {
              const reached = i < mob;
              return (
                <li key={number} className="relative flex h-24 items-center gap-3">
                  <span className="relative flex w-16 flex-shrink-0 justify-center">
                    <motion.span
                      animate={{ scale: reached ? 1 : 0.85 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className={`relative flex h-12 w-12 items-center justify-center rounded-full ring-4 ring-white transition-colors duration-500 ${
                        reached
                          ? "bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_8px_18px_-8px_rgba(220,38,38,0.7)]"
                          : "bg-white text-red-300 shadow-[0_0_0_1px_#fecaca]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.span>
                  </span>
                  <div
                    className={`flex-1 rounded-2xl border bg-white px-4 py-3 transition-all duration-500 ${
                      reached
                        ? "border-red-200 shadow-[0_10px_24px_-14px_rgba(220,38,38,0.45)]"
                        : "border-slate-200 shadow-[0_2px_8px_rgba(15,23,42,0.05)]"
                    }`}
                  >
                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.18em] transition-colors duration-500 ${
                        reached ? "text-red-500" : "text-slate-400"
                      }`}
                    >
                      Step {number}
                    </p>
                    <h3 className="mt-0.5 text-[15px] font-bold leading-snug text-slate-900">{title}</h3>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page sections ---------- */

export function PartnerSections() {
  const loginHref = usePartnerPath("/login");
  return (
    <MotionConfig reducedMotion="user">
      {/* Headline stats */}
      <section className="bg-white px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.05)] lg:grid-cols-4"
        >
          {HEADLINE_STATS.map(({ icon: Icon, value, suffix, label }, i) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className={`flex items-center justify-center gap-3 px-4 py-4 text-center sm:justify-start sm:px-6 sm:py-5 sm:text-left ${
                i % 2 === 0 ? "border-r border-slate-100" : ""
              } ${i < 2 ? "border-b border-slate-100 lg:border-b-0" : ""} ${
                i === 1 ? "lg:border-r" : ""
              }`}
            >
              <span className="hidden h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 sm:flex">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  <CountUp value={value} suffix={suffix} />
                </p>
                <p className="text-xs font-medium text-slate-500">{label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* What is the Program: team photo + why partner */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Partner With Us"
            title="What is the"
            highlight="eCampus Partner Program?"
            description="Help students find the right online university and earn every month, with zero investment."
          />
        </div>
        <div className="mx-auto mt-6 grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          {/* Team image */}
          <Reveal className="relative">
            <div className="absolute -bottom-3 -left-3 hidden h-full w-full rounded-2xl border-2 border-red-100 sm:block" />
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.25)]">
              <div className="relative aspect-[3/2]">
                <Image
                  src={TEAM_IMAGE}
                  alt="The eCampus team that supports every partner"
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                <span className="inline-block rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Team eCampus
                </span>
                <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                  The people behind every partner&apos;s success
                </p>
              </div>
            </div>
          </Reveal>

          {/* Why partner cards */}
          <div>
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              className="grid gap-2.5 sm:grid-cols-2 sm:gap-3"
            >
              {WHY_PARTNER.map(({ icon: Icon, prefix, value, display, suffix, title, note }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-[0_12px_24px_-14px_rgba(220,38,38,0.4)] sm:gap-3.5 sm:px-4"
                >
                  {/* Red accent on the left that grows on hover */}
                  <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-[0.35] bg-gradient-to-b from-red-500 to-red-700 transition-transform duration-500 group-hover:scale-y-100" />
                  <p className="relative min-w-[76px] text-[24px] font-extrabold leading-none tracking-tight text-red-600 sm:min-w-[72px] sm:text-[28px]">
                    {display ?? (
                      <>
                        {prefix}
                        <CountUp value={value ?? 0} suffix={suffix} />
                      </>
                    )}
                  </p>
                  <span className="h-8 w-px flex-shrink-0 bg-slate-200" />
                  <div className="relative min-w-0 flex-1">
                    <h3 className="text-[13.5px] font-bold leading-4 text-slate-900 sm:text-sm">{title}</h3>
                    <p className="mt-0.5 text-[11.5px] leading-4 text-slate-500 sm:text-xs">{note}</p>
                  </div>
                  <Icon
                    aria-hidden
                    className="absolute -bottom-2 -right-2 h-10 w-10 text-red-50 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Payout highlight: light card with a moving shine */}
            <Reveal delay={0.15} className="mt-3">
              <div className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-red-200 bg-gradient-to-r from-red-50 via-white to-red-50 px-3 py-2.5 sm:px-4">
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-gradient-to-r from-transparent via-white to-transparent motion-safe:animate-[cta-sweep_6s_ease-in-out_infinite]"
                />
                <span className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_6px_14px_-6px_rgba(220,38,38,0.8)]">
                  <Wallet className="h-[18px] w-[18px]" />
                </span>
                <p className="relative flex-1 text-[12.5px] font-semibold leading-5 text-slate-800 sm:text-sm">
                  On-time <span className="text-red-600">monthly payouts</span>, straight to your bank account
                </p>
                <span className="relative hidden flex-shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-red-600 ring-1 ring-red-200 sm:inline-flex">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
                  </span>
                  Every month
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Programs marquee */}
      <section
        aria-label="Programs you can offer"
        className="relative overflow-hidden border-y border-slate-100 bg-slate-50 py-4"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-slate-50 to-transparent" />
        <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
          {[...PROGRAMS, ...PROGRAMS].map((program, i) => (
            <span
              key={`${program}-${i}`}
              aria-hidden={i >= PROGRAMS.length}
              className="mr-2.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              <GraduationCap className="h-3.5 w-3.5 text-red-500" />
              {program}
            </span>
          ))}
        </div>
      </section>

      {/* Who Can Become a Partner */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon={Users}
            eyebrow="Eligibility"
            title="Who Can Become an"
            highlight="eCampus Partner?"
            description="No sales background needed. If you guide students, you can join."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
          >
            {AUDIENCE.map(({ icon: Icon, title }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="group relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-3 py-5 text-center shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_10px_24px_-14px_rgba(15,23,42,0.25)] sm:flex-row sm:gap-4 sm:px-5 sm:py-5 sm:text-left"
              >
                <span className="relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-slate-50 text-red-600 ring-1 ring-slate-200 transition-colors duration-300 group-hover:bg-red-50 group-hover:ring-red-100 sm:h-12 sm:w-12">
                  <Icon className="h-[22px] w-[22px]" />
                </span>
                <h3 className="relative mt-3 text-[13px] font-bold leading-5 text-slate-900 sm:mt-0 sm:text-[15px]">
                  {title}
                </h3>
                <ArrowRight className="relative ml-auto hidden h-4 w-4 flex-shrink-0 -translate-x-1 text-red-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block" />
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={0.1} className="mt-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm sm:text-[13px]">
              <CheckCircle2 className="h-4 w-4 text-red-500" />
              Students, freelancers &amp; anyone with a network can join
            </span>
          </Reveal>
        </div>
      </section>

      {/* How It Works & Working Models */}
      <section id="how-it-works" className="scroll-mt-24 bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HowItWorksSteps />

          {/* Two Working Models */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-6 grid gap-4 md:grid-cols-2"
          >
            {MODELS.map((model) => (
              <motion.div
                key={model.title}
                variants={fadeUp}
                className="relative rounded-xl border-2 border-red-500 bg-white p-5 shadow-[0_8px_24px_-12px_rgba(220,38,38,0.35)] transition-shadow duration-300 hover:shadow-[0_12px_28px_-12px_rgba(220,38,38,0.45)] sm:p-6"
              >
                <span
                  className="inline-block rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                >
                  {model.tag}
                </span>
                <h3 className="mt-2.5 text-lg font-bold text-slate-900">{model.title}</h3>
                <p className="mt-1.5 text-[13px] leading-6 text-slate-600">{model.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {model.points.map((point) => (
                    <li
                      key={point}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-red-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pan-India network with office image */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon={Globe2}
            eyebrow="Pan-India Network"
            title="Our Partners Are"
            highlight="All Over India"
            description="From metro cities to small towns, partners across the country use eCampus to guide students and build a steady monthly income."
          />
          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8">
            {/* Office photo */}
            <Reveal className="group relative min-h-[340px] overflow-hidden rounded-2xl border border-slate-200 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.25)]">
              <Image
                src={OFFICE_IMAGE}
                alt="eCampus office reception"
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover object-center transition-transform duration-[2500ms] ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-900 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                eCampus Office
              </span>
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl bg-white/95 p-3 shadow-md">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                  <Building2 className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">A real office. A real team.</p>
                  <p className="text-xs text-slate-500">Backing every partner, every day</p>
                </div>
              </div>
            </Reveal>

            {/* Network details */}
            <div className="flex flex-col">
              {/* Stats in one red band */}
              <Reveal delay={0.1}>
                <div className="grid grid-cols-3 divide-x divide-white/20 overflow-hidden rounded-xl bg-red-600 text-white shadow-[0_10px_24px_-12px_rgba(220,38,38,0.6)]">
                  {STATS.map(({ value, suffix, label }) => (
                    <div key={label} className="px-3 py-4 text-center sm:px-5 sm:py-5">
                      <p className="text-xl font-bold tracking-tight text-white sm:text-[28px]">
                        <CountUp value={value} suffix={suffix} />
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium leading-4 text-red-100 sm:text-xs">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Support grid */}
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
                className="mt-4 grid flex-1 gap-3 sm:grid-cols-2"
              >
                {NETWORK_SUPPORT.map(({ icon: Icon, title, desc }) => (
                  <motion.div
                    key={title}
                    variants={fadeUp}
                    className={`group flex items-center gap-3 p-3.5 ${CARD}`}
                  >
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors duration-300 group-hover:bg-red-500 group-hover:text-white">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <p className="text-[13px] font-bold text-slate-900">{title}</p>
                      <p className="text-xs leading-5 text-slate-500">{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon={Quote}
            eyebrow="Partner Stories"
            title="What Our"
            highlight="Partners Say"
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-6 grid gap-4 md:grid-cols-3"
          >
            {TESTIMONIALS.map((item) => (
              <motion.figure
                key={item.name}
                variants={fadeUp}
                className={`flex flex-col p-5 ${CARD}`}
              >
                <figcaption className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 ring-1 ring-red-100">
                    <Quote className="h-5 w-5 fill-red-500 text-red-500" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </figcaption>
                <blockquote className="mt-4 text-sm leading-6 text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Closing CTA: centred banner with slowly turning white light rays */}
      <section className="bg-white px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-gradient-to-b from-red-600 to-red-700 px-5 py-8 shadow-[0_24px_48px_-24px_rgba(220,38,38,0.65)] sm:rounded-[36px] sm:px-10 sm:py-9">
          {/* Rays fanning out from below the banner */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-full h-[2200px] w-[2200px] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(circle,transparent_6%,black_22%,black_40%,transparent_62%)]"
          >
            <div
              className="h-full w-full rounded-full motion-safe:animate-[spin_90s_linear_infinite]"
              style={{
                backgroundImage:
                  "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.11) 0deg 3.5deg, transparent 3.5deg 12deg)",
              }}
            />
          </div>
          {/* Soft white glow behind the heading, breathing slowly */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 motion-safe:animate-[glow-breathe_6s_ease-in-out_infinite]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 55% 60% at 50% 45%, rgba(255,255,255,0.20), transparent 70%)",
            }}
          />
          {/* Light sweep that crosses the banner now and then */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-gradient-to-r from-transparent via-white/15 to-transparent motion-safe:animate-[cta-sweep_7s_ease-in-out_infinite]"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" /> Zero Investment · Monthly Payouts
            </span>
            <h2 className="mt-3 text-[24px] font-extrabold leading-tight tracking-tight text-white sm:text-[32px] lg:text-[38px]">
              Ready to Start Your EdTech Business?
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-red-50 sm:text-[15px]">
              Apply in under a minute. Our partner team will onboard you within 24 hours.
            </p>
            <div className="mt-5 flex w-full flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center">
              <a
                href="#partner-form"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-red-600 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)] transition-all hover:-translate-y-0.5 hover:bg-red-50"
              >
                Become a Partner
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={loginHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Partner Login
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </MotionConfig>
  );
}

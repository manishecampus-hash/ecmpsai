"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { usePartnerPath } from "@/lib/partner-routes";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Headphones,
  Laptop,
  Megaphone,
  Quote,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const TEAM_IMAGE = "https://ecampus-admin-ui.b-cdn.net/ecampus-images/partners-image1.jpeg";
const OFFICE_IMAGE = "https://ecampus-admin-ui.b-cdn.net/ecampus-images/partners-image2.png";

const WHY_PARTNER = [
  {
    icon: Wallet,
    title: "Zero Investment & Setup Cost",
    description:
      "Start immediately with zero franchise, registration, or infrastructure fees.",
  },
  {
    icon: TrendingUp,
    title: "High Earning Potential",
    description:
      "Earn attractive per-admission payouts, recurring semester incentives, and milestone bonuses.",
  },
  {
    icon: CheckCircle2,
    title: "On-Time Monthly Payouts",
    description:
      "Predictable monthly settlements handled directly by our finance team — no chasing universities.",
  },
  {
    icon: Headphones,
    title: "Complete Tech & Sales Support",
    description:
      "Access our AI Course Finder, real-time CRM, marketing kits, and a dedicated Relationship Manager.",
  },
];

const BENEFITS = [
  {
    icon: Building2,
    title: "100+ Accredited Universities",
    description:
      "Represent UGC-entitled, NAAC A/A+ accredited online UG, PG, Diploma, and DBA programs from one window.",
  },
  {
    icon: Sparkles,
    title: "AI Course & Fee Finder",
    description:
      "Instantly compare fees, eligibility, scholarships, and EMI plans to recommend the best university to students.",
  },
  {
    icon: UserCheck,
    title: "Dedicated Relationship Manager",
    description:
      "Get 1:1 guidance on university policies, batch deadlines, and admission documentation.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Lead & Payout Tracking",
    description:
      "Track every student application, admission stage, and commission payout transparently.",
  },
  {
    icon: Megaphone,
    title: "Ready-to-Use Marketing Toolkits",
    description:
      "Receive branded creatives, brochures, and campaign templates to convert more student inquiries.",
  },
  {
    icon: Laptop,
    title: "Fast Onboarding & Training",
    description:
      "Get trained on top online degrees and start referring students within 24 hours of approval.",
  },
];

const AUDIENCE = [
  {
    icon: GraduationCap,
    title: "Educators & Teachers",
    description: "Guide your students toward accredited online degrees after 12th or graduation.",
  },
  {
    icon: BookOpen,
    title: "Coaching & Tuition Centers",
    description: "Add high-demand online degree counseling as a new revenue stream for your center.",
  },
  {
    icon: Briefcase,
    title: "Career Counselors",
    description: "Offer unbiased multi-university comparisons powered by eCampus AI tools.",
  },
  {
    icon: Megaphone,
    title: "Content Creators & Influencers",
    description: "Monetize your education/career audience with transparent per-enrolment rewards.",
  },
  {
    icon: Users,
    title: "HR & Corporate Professionals",
    description: "Help working professionals upskill with MBA, MCA, and executive certifications.",
  },
  {
    icon: Award,
    title: "Entrepreneurs & Homemakers",
    description: "Work flexibly from anywhere and build a recurring monthly EdTech income.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Register & Get Approved",
    description:
      "Submit your partner application above. Our team verifies your profile and activates your partner account within 24 hours.",
  },
  {
    number: "02",
    title: "Promote & Guide Students",
    description:
      "Share your referral link or log student inquiries using our smart eligibility and university comparison tools.",
  },
  {
    number: "03",
    title: "Boost Revenue Monthly",
    description:
      "Track verified enrolments in real time and receive guaranteed monthly payouts directly into your bank account.",
  },
];

const MODELS = [
  {
    tag: "Model 01",
    title: "Lead Only Model",
    description:
      "Simply generate and share student leads with eCampus. Our dedicated counselor team takes complete charge of calling, counseling, documentation, and post-admission support while you earn on every confirmed enrolment.",
    points: ["You share the lead", "We counsel & convert", "You earn on enrolment"],
    featured: false,
  },
  {
    tag: "Model 02 · Higher Payouts",
    title: "Lead + Admission Model",
    description:
      "Handle the end-to-end journey — from initial lead generation and student counseling to completing university documentation — and submit the admission directly on the partner portal for maximum revenue share.",
    points: ["You counsel the student", "You submit on the portal", "Maximum revenue share"],
    featured: true,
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

/* ---------- Page sections ---------- */

export function PartnerSections() {
  const loginHref = usePartnerPath("/login");
  return (
    <MotionConfig reducedMotion="user">
      {/* Headline stats */}
      <section className="bg-white px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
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
              className={`flex items-center gap-3 px-4 py-4 sm:px-6 sm:py-5 ${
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
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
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

          {/* Copy + why partner */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why Partner With Us"
              title="What is the"
              highlight="eCampus Partner Program?"
              description="An all-in-one partner ecosystem built for educators, counselors, creators, and entrepreneurs to help students discover the right online university — while earning predictable monthly payouts with zero investment."
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              className="mt-6 grid gap-3 sm:grid-cols-2"
            >
              {WHY_PARTNER.map(({ icon: Icon, title, description }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className={`group flex items-start gap-3 p-3.5 ${CARD}`}
                >
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors duration-300 group-hover:bg-red-500 group-hover:text-white">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                    <p className="mt-0.5 text-xs leading-5 text-slate-600">{description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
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

      {/* Benefits */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon={Award}
            eyebrow="Partner Benefits"
            title="Everything You Need to"
            highlight="Succeed"
            description="Tools, people and payouts built in from day one, so you can focus on guiding students."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {BENEFITS.map(({ icon: Icon, title, description }, i) => (
              <motion.div key={title} variants={fadeUp} className={`group relative p-5 ${CARD}`}>
                <span className="absolute right-4 top-4 text-xs font-bold text-slate-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors duration-300 group-hover:bg-red-500 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-[15px] font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-[13px] leading-6 text-slate-600">{description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who Can Become a Partner */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon={Users}
            eyebrow="Eligibility"
            title="Who Can Become an"
            highlight="eCampus Partner?"
            description="No prior sales background required — anyone passionate about guiding students can join."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {AUDIENCE.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className={`group flex items-start gap-3 p-4 ${CARD}`}
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors duration-300 group-hover:bg-red-500 group-hover:text-white">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                  <p className="mt-0.5 text-xs leading-5 text-slate-600">{description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works & Working Models */}
      <section id="how-it-works" className="scroll-mt-24 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon={TrendingUp}
            eyebrow="How It Works"
            title="From Registration to Monthly Payouts in"
            highlight="3 Steps"
          />

          <div className="relative mt-10">
            {/* Connector line that draws in on scroll (desktop) */}
            <div className="absolute left-[16.66%] right-[16.66%] top-5 hidden h-px bg-slate-200 md:block">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
                className="h-full origin-left bg-red-500"
              />
            </div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              className="grid gap-6 md:grid-cols-3 md:gap-5"
            >
              {STEPS.map((step) => (
                <motion.div key={step.number} variants={fadeUp} className="relative text-center">
                  <span className="relative mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white ring-4 ring-red-50">
                    {step.number}
                  </span>
                  <div className={`mt-4 p-5 ${CARD}`}>
                    <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-slate-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Two Working Models */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-10 grid gap-4 md:grid-cols-2"
          >
            {MODELS.map((model) => (
              <motion.div
                key={model.title}
                variants={fadeUp}
                className={`relative rounded-xl bg-white p-5 transition-shadow duration-300 hover:shadow-[0_8px_20px_rgba(15,23,42,0.08)] sm:p-6 ${
                  model.featured
                    ? "border-2 border-red-500 shadow-[0_8px_24px_-12px_rgba(220,38,38,0.35)]"
                    : "border border-slate-200 shadow-[0_2px_8px_rgba(15,23,42,0.05)]"
                }`}
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    model.featured ? "bg-red-600 text-white" : "bg-red-50 text-red-600"
                  }`}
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
      <section className="border-y border-slate-100 bg-slate-50/70 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8">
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
              <SectionHeading
                align="left"
                icon={Globe2}
                eyebrow="Pan-India Network"
                title="Our Partners Are"
                highlight="All Over India"
                description="From metro cities to small towns, partners across the country use eCampus to guide students and build a steady monthly income."
              />

              {/* Stats in one red band */}
              <Reveal delay={0.1} className="mt-6">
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
      <section className="bg-white py-12 sm:py-16">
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
            className="mt-8 grid gap-4 md:grid-cols-3"
          >
            {TESTIMONIALS.map((item) => (
              <motion.figure
                key={item.name}
                variants={fadeUp}
                className={`flex flex-col justify-between p-5 ${CARD}`}
              >
                <div>
                  <Quote className="h-6 w-6 fill-red-50 text-red-400" />
                  <blockquote className="mt-3 text-sm leading-6 text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Closing CTA: red and white, same as the site's primary buttons */}
      <section className="bg-white px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-red-600 px-6 py-10 sm:px-10 sm:py-12">
          {/* Faint white dot pattern, no colour blends */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />
          <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600">
                <Sparkles className="h-3.5 w-3.5" /> Zero Investment · Monthly Payouts
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to Start Your EdTech Business?
              </h2>
              <p className="mt-1.5 text-sm text-red-50 sm:text-[15px]">
                Apply in under a minute. Our partner team will onboard you within 24 hours.
              </p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap items-center justify-center gap-2.5">
              <a
                href="#partner-form"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-red-600 shadow-sm transition-colors hover:bg-red-50"
              >
                Become a Partner
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={loginHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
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

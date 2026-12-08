import type { Metadata } from "next";
import {
  Award,
  BookOpen,
  CalendarCheck,
  FileText,
  MapPin,
  MessagesSquare,
  PartyPopper,
  Target,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import RevealObserver from "@/components/about/reveal-observer";
import { REVEAL_UP } from "@/components/about/reveal";
import OpeningsList from "@/components/careers/openings-list";
import ApplyForm from "@/components/careers/apply-form";
import { COMPANY_ADDRESS, DEPARTMENTS, openJobs } from "@/data/careers-openings";

const TITLE = "Careers at eCampus | Join Our Team";
const DESCRIPTION =
  "Build your career at eCampus. Explore open roles in academic counselling, sales, marketing, content and technology at our Noida office, and help learners across India find the right online degree.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/careers" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/careers",
    type: "website",
    images: [{ url: "/image/logo.png", alt: "eCampus" }],
  },
};

// Same content width as the About page
const CONTAINER = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:w-[80%] lg:px-0";

const PERKS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Trophy, title: "Performance incentives", text: "Attractive monthly incentives on top of your fixed pay." },
  { icon: BookOpen, title: "Structured training", text: "Onboarding on programs, universities and tools from day one." },
  { icon: Target, title: "Clear career paths", text: "From counselor to team lead and beyond, with defined milestones." },
  { icon: Award, title: "Rewards & recognition", text: "Monthly awards that celebrate top performers and team players." },
  { icon: PartyPopper, title: "Team celebrations", text: "Festivals, offsites and wins celebrated together." },
  { icon: Users, title: "Supportive leaders", text: "Managers who coach, not just track numbers." },
];

const PROCESS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: FileText, title: "Apply online", text: "Pick a role and share your details and resume link. Takes under 3 minutes." },
  { icon: MessagesSquare, title: "Screening call", text: "A short call with our talent team to understand your goals and experience." },
  { icon: Users, title: "Interviews", text: "One or two rounds with the hiring manager — practical, friendly and to the point." },
  { icon: CalendarCheck, title: "Offer & onboarding", text: "Get your offer and a structured onboarding plan to start strong." },
];

function SectionHeading({ eyebrow, title, text, id, align = "center" }: { eyebrow: string; title: string; text?: string; id: string; align?: "center" | "left" }) {
  return (
    <div data-reveal className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${REVEAL_UP}`}>
      <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-red-600 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-px w-6 bg-red-600/60" aria-hidden />
        {eyebrow}
        <span className="h-px w-6 bg-red-600/60" aria-hidden />
      </p>
      <h2 id={id} className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-3 text-base leading-relaxed text-gray-600">{text}</p>}
    </div>
  );
}

export default function CareersPage() {
  const jobs = openJobs();
  return (
    <>
      <article className="overflow-hidden bg-white text-gray-900">
        {/* ───────────── 1. Intro + open roles (no hero) ───────────── */}
        <section id="open-roles" aria-labelledby="careers-heading" className="relative isolate scroll-mt-20 overflow-hidden bg-[#faf8f6] pb-16 pt-6 sm:pb-20 sm:pt-8">
          <div className={CONTAINER}>
            <span className="inline-flex rounded-full border border-gray-900/80 px-3.5 py-1 text-xs font-semibold text-gray-900">We&apos;re hiring!</span>
            <h1 id="careers-heading" className="mt-5 text-[40px] font-bold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl">
              Be part of our mission
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-700 sm:text-lg">
              We&apos;re looking for passionate people to help learners across India find the right online degree. We value
              honest advice, clear communication, and full ownership and responsibility.
            </p>

            <div className="mt-10">
              <OpeningsList jobs={jobs} departments={DEPARTMENTS} />
            </div>
          </div>
        </section>

        {/* ───────────── 2. Perks (light) ───────────── */}
        <section aria-labelledby="perks-heading" className="bg-white py-16 sm:py-20 lg:py-24">
          <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Perks & benefits"
                id="perks-heading"
                title="We take care of the people who take care of learners"
                text="Good work deserves good rewards. Beyond a competitive salary, here's what you can count on."
              />
              <div data-reveal className={`mt-8 flex items-start gap-3 rounded-2xl border border-red-100 bg-white p-4 shadow-sm ${REVEAL_UP}`}>
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Our office</p>
                  <p className="mt-0.5 text-sm text-gray-600">{COMPANY_ADDRESS}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {PERKS.map(({ icon: Icon, title, text }, i) => (
                <div
                  key={title}
                  data-reveal
                  style={{ transitionDelay: `${i * 60}ms` }}
                  className={`group flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-[box-shadow,border-color] duration-300 hover:border-red-200 hover:shadow-[0_20px_40px_-30px_rgba(220,38,38,0.5)] ${REVEAL_UP}`}
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-rose-100 text-red-600 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-gray-900">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── 3. Hiring process ───────────── */}
        <section aria-labelledby="process-heading" className="bg-[#faf8f6] py-16 sm:py-20 lg:py-24">
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Hiring process"
              id="process-heading"
              title="Simple, quick and transparent"
              text="Four clear steps from application to your first day."
            />
            <ol className="relative mt-12 grid gap-6 md:grid-cols-4 md:gap-5">
              <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 bg-[repeating-linear-gradient(to_right,#fca5a5_0_8px,transparent_8px_14px)] md:block" />
              {PROCESS.map(({ icon: Icon, title, text }, i) => (
                <li
                  key={title}
                  data-reveal
                  style={{ transitionDelay: `${i * 90}ms` }}
                  className={`relative flex gap-4 md:flex-col md:items-center md:text-center ${REVEAL_UP}`}
                >
                  <span className="relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-rose-500 text-white shadow-lg shadow-red-600/25">
                    <Icon className="h-6 w-6" aria-hidden />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-bold text-red-600 shadow ring-1 ring-red-100">
                      {i + 1}
                    </span>
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 md:mt-4">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── 4. General application (form only) ───────────── */}
        <section id="general-application" aria-labelledby="general-heading" className="scroll-mt-20 bg-white py-16 sm:py-20">
          <div className={CONTAINER}>
            <div className="mx-auto max-w-3xl rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.35)] sm:p-10">
              <div className="mb-8 border-b border-gray-100 pb-6 text-center">
                <h2 id="general-heading" className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                  Don&apos;t see the right role?
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                  Send us your details and we&apos;ll reach out when a role that fits you opens up.
                </p>
              </div>
              <ApplyForm slug="general" roleTitle="a role at eCampus" />
            </div>
          </div>
        </section>
      </article>

      <RevealObserver />
      <Footer />
    </>
  );
}

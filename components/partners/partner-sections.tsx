import {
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
} from "lucide-react";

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

const STATS = [
  { icon: Globe2, value: "28+", label: "States & UTs Covered" },
  { icon: Users, value: "3,500+", label: "Active Partners Across India" },
  { icon: GraduationCap, value: "15,000+", label: "Students Guided & Enrolled" },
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

export function PartnerSections() {
  return (
    <>
      {/* What is the Program & Why Partner With Us */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600">
              Why Partner With Us
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              What is the eCampus Partner Program?
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              An all-in-one partner ecosystem built for educators, counselors, creators, and
              entrepreneurs to help students discover the right online university — while earning
              predictable monthly payouts with zero investment.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_PARTNER.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-red-200 hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600">
              Partner Benefits
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Everything You Need to Succeed
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-red-200 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Can Become a Partner */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600">
              Eligibility
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Who Can Become an eCampus Partner?
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              No prior sales background required — anyone passionate about guiding students can join.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCE.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works & Working Models */}
      <section id="how-it-works" className="border-y border-slate-100 bg-slate-50/70 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600">
              How It Works
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              From Registration to Monthly Payouts in 3 Steps
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-xs font-extrabold text-white">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Two Working Models */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600">
                Model 01
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-slate-900">Lead Only Model</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Simply generate and share student leads with eCampus. Our dedicated counselor team
                takes complete charge of calling, counseling, documentation, and post-admission
                support while you earn on every confirmed enrolment.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-red-500 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Model 02 · Higher Payouts
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-slate-900">
                Lead + Admission Model
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Handle the end-to-end journey — from initial lead generation and student counseling
                to completing university documentation — and submit the admission directly on the
                partner portal for maximum revenue share.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pan-India Stats & Testimonials */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Our Partners Are All Over India
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-3xl font-extrabold text-slate-900">{value}</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <Quote className="h-6 w-6 text-red-200" />
                  <p className="mt-3 text-sm leading-6 text-slate-600">&ldquo;{item.quote}&rdquo;</p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

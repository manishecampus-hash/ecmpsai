import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  IndianRupee,
  Laptop,
  MapPin,
  Plus,
  Users,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import ApplyForm from "@/components/careers/apply-form";
import { COMPANY_ADDRESS, getJobBySlug, openJobs } from "@/data/careers-openings";

type Props = { params: Promise<{ slug: string }> };

// Each open role gets its own page: /careers/<slug>
export function generateStaticParams() {
  return openJobs().map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return { title: "Role not found | eCampus Careers" };
  const title = `${job.title} – ${job.location} | eCampus Careers`;
  return {
    title,
    description: job.summary,
    alternates: { canonical: `/careers/${job.slug}` },
    openGraph: { title, description: job.summary, url: `/careers/${job.slug}`, type: "website", images: [{ url: "/image/logo.png", alt: "eCampus" }] },
  };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-gray-100 pt-8 first:border-0 first:pt-0">
      <h2 className="text-xl font-bold tracking-tight text-gray-900">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Bullets({ items, icon = "check" }: { items: string[]; icon?: "check" | "plus" }) {
  const Icon = icon === "check" ? CheckCircle2 : Plus;
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
          <Icon className={`mt-0.5 h-5 w-5 flex-shrink-0 ${icon === "check" ? "text-red-600" : "text-gray-400"}`} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function CareerRolePage({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  // Not an opening: an old /careers/<job-role> link (these used to redirect to /jobs), so keep sending it there
  if (!job) permanentRedirect(`/jobs/${slug}`);

  const salary = job.salary ?? "As per industry standards";
  const related = openJobs()
    .filter((j) => j.slug !== job.slug)
    .sort((a, b) => Number(b.department === job.department) - Number(a.department === job.department))
    .slice(0, 3);

  const facts = [
    { icon: MapPin, label: "Location", value: job.location },
    { icon: Laptop, label: "Work mode", value: job.workMode },
    { icon: Clock, label: "Job type", value: job.type },
    { icon: Briefcase, label: "Experience", value: job.experience },
    { icon: IndianRupee, label: "Salary", value: salary },
    ...(job.openings ? [{ icon: Users, label: "Openings", value: String(job.openings) }] : []),
    { icon: CalendarDays, label: "Posted on", value: formatDate(job.postedOn) },
  ];

  // Google for Jobs structured data
  const jobPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [...job.about.map((p) => `<p>${p}</p>`), "<ul>", ...job.responsibilities.map((r) => `<li>${r}</li>`), "</ul>"].join(""),
    datePosted: job.postedOn,
    employmentType: job.type === "Full-time" ? "FULL_TIME" : job.type === "Part-time" ? "PART_TIME" : "INTERN",
    hiringOrganization: { "@type": "Organization", name: "eCampus", sameAs: "https://www.ecampusapp.com/", logo: "https://www.ecampusapp.com/image/logo.png" },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", streetAddress: "B-46, 2nd Floor, Sector 2", addressLocality: "Noida", addressRegion: "Uttar Pradesh", postalCode: "201301", addressCountry: "IN" },
    },
    ...(job.workMode === "Remote" ? { jobLocationType: "TELECOMMUTE" } : {}),
    skills: job.skills.join(", "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }} />

      <article className="bg-white text-gray-900">
        {/* Header */}
        <header className="relative isolate overflow-hidden border-b border-gray-100 bg-gradient-to-b from-red-50/70 via-white to-white">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
          />
          <div className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-10">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[13px] text-gray-500">
              <Link href="/" className="hover:text-gray-900">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <Link href="/careers" className="hover:text-gray-900">Careers</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <span aria-current="page" className="font-medium text-gray-800">{job.title}</span>
            </nav>

            <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 py-1 text-xs font-semibold text-red-700 shadow-sm">
                  <Building2 className="h-3.5 w-3.5" aria-hidden />
                  {job.department}
                </span>
                <h1 className="mt-4 text-[30px] font-extrabold leading-tight tracking-tight text-gray-900 sm:text-[42px]">{job.title}</h1>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">{job.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    { icon: MapPin, text: job.location },
                    { icon: Laptop, text: job.workMode },
                    { icon: Clock, text: job.type },
                    { icon: Briefcase, text: job.experience },
                  ].map(({ icon: Icon, text }) => (
                    <span key={text} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-medium text-gray-700">
                      <Icon className="h-3.5 w-3.5 text-gray-400" aria-hidden />
                      {text}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="#apply"
                className="group inline-flex h-12 flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-7 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700 active:scale-[0.98]"
              >
                Apply for this role
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div className="min-w-0 space-y-8">
            <Section title="About the role">
              <div className="space-y-4">
                {job.about.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[15px] leading-relaxed text-gray-700">{p}</p>
                ))}
              </div>
            </Section>

            <Section title="What you'll do">
              <Bullets items={job.responsibilities} />
            </Section>

            <Section title="What we're looking for">
              <Bullets items={job.requirements} />
            </Section>

            {job.niceToHave && job.niceToHave.length > 0 && (
              <Section title="Nice to have">
                <Bullets items={job.niceToHave} icon="plus" />
              </Section>
            )}

            <Section title="Skills">
              <div className="flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <span key={s} className="rounded-full bg-gray-100 px-3.5 py-1.5 text-[13px] font-medium text-gray-700">{s}</span>
                ))}
              </div>
            </Section>

            {/* Apply */}
            <section id="apply" aria-labelledby="apply-heading" className="scroll-mt-24 rounded-3xl border border-gray-200 bg-gray-50/60 p-5 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-600">Apply now</p>
              <h2 id="apply-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900">Apply for {job.title}</h2>
              <p className="mt-1.5 text-sm text-gray-600">Fill in your details below. It takes less than 3 minutes.</p>
              <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
                <ApplyForm slug={job.slug} roleTitle={job.title} />
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.4)]">
              <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-gray-500">Job overview</h2>
              <dl className="mt-5 space-y-4">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-gray-500">{label}</dt>
                      <dd className="text-sm font-semibold text-gray-900">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <a
                href="#apply"
                className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.98]"
              >
                Apply now
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-gray-500">Where you&apos;ll work</h2>
              <p className="mt-3 text-sm font-semibold text-gray-900">eCampus HQ</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">{COMPANY_ADDRESS}</p>
            </div>

            <Link
              href="/careers#open-roles"
              className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-gray-300 px-4 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-gray-400 hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              See all open roles
            </Link>
          </aside>
        </div>

        {/* Related roles */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="border-t border-gray-100 bg-gray-50/70 py-14 sm:py-16">
            <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
              <div className="flex items-end justify-between gap-4">
                <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight text-gray-900">More open roles</h2>
                <Link href="/careers#open-roles" className="hidden items-center gap-1 text-sm font-semibold text-red-600 hover:underline sm:inline-flex">
                  View all <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/careers/${r.slug}`}
                    className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-[0_18px_40px_-24px_rgba(220,38,38,0.45)]"
                  >
                    <span className="self-start rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">{r.department}</span>
                    <h3 className="mt-3 text-base font-bold text-gray-900 group-hover:text-red-600">{r.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-600">{r.summary}</p>
                    <span className="mt-4 flex items-center gap-3 text-xs text-gray-500">
                      <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden />{r.workMode}</span>
                      <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" aria-hidden />{r.experience}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      <Footer />
    </>
  );
}

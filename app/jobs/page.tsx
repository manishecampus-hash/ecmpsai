import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Clock3, IndianRupee } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { careers } from "@/data/careers-pages-data/software-developer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Career Tracks & Job Roles | eCampus",
  description:
    "Explore high-growth job roles, salary progression, required skills, and accredited university degree tracks on eCampus.",
  alternates: { canonical: "https://www.ecampusapp.com/jobs" },
};

const FRONTEND_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

async function fetchJobRoles() {
  try {
    const res = await fetch(`${FRONTEND_API}/job-roles`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
    }
  } catch (err) {
    console.error("Error fetching job roles:", err);
  }
  return [...careers];
}

export default async function JobsIndexPage() {
  const roles = await fetchJobRoles();

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
            <Briefcase className="h-3.5 w-3.5" /> Career Tracks
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Explore High-Growth Job Roles
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Compare salary ranges, core skills, and accredited university programs tailored for each career path.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role: any) => (
            <Link
              key={role.slug}
              href={`/jobs/${role.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
            >
              <div>
                <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {role.category || "Technology"}
                </span>
                <h2 className="mt-3 text-xl font-bold text-slate-900 group-hover:text-red-600">
                  {role.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                  {role.hero?.description || role.overview?.content}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                  {role.hero?.salary && (
                    <span className="inline-flex items-center gap-1">
                      <IndianRupee className="h-3.5 w-3.5 text-red-500" />
                      {role.hero.salary}
                    </span>
                  )}
                  {role.hero?.duration && (
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="h-3.5 w-3.5 text-red-500" />
                      {role.hero.duration}
                    </span>
                  )}
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600">
                  Explore Career Track
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

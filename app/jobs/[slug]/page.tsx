import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { careersMap } from "@/data/careers-pages-data/software-developer";
import { CareerHero } from "@/components/careers-pages/career-hero";
import { LearnFromSection } from "@/components/careers-pages/learn-from";
import { CareerComparisonSection } from "@/components/careers-pages/career-comparison-section";
import { CareerJourneySection } from "@/components/careers-pages/career-journey-section";
import { CareerOutcomes } from "@/components/careers-pages/career-outcomes";
import { CareerRoles } from "@/components/careers-pages/career-roles";
import { CareerMentor } from "@/components/careers-pages/career-mentor";
import { Footer } from "@/components/layout/footer";
import { LogoCarousel } from "@/components/careers-pages/carousel";
import FAQ from "@/components/home/faq";

export const dynamic = "force-dynamic";

const FRONTEND_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ecampusapp.com";

async function fetchJobRole(slug: string, preview = false) {
  try {
    const qs = preview ? "?preview=true" : "";
    const res = await fetch(`${FRONTEND_API}/job-roles/${encodeURIComponent(slug)}${qs}`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error("Error fetching job role:", err);
  }

  // Fallback to static seed if DB has not been seeded yet
  const fallback = careersMap[slug as keyof typeof careersMap];
  return fallback ?? null;
}

async function fetchHomepageFaqs() {
  try {
    const res = await fetch(`${FRONTEND_API}/homepage`, { next: { revalidate: 60 } });
    if (!res.ok) return undefined;
    const data = await res.json();
    return data?.faqs;
  } catch {
    return undefined;
  }
}

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ preview?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sp = searchParams ? await searchParams : undefined;
  const job = await fetchJobRole(slug, sp?.preview === "true");

  if (!job) {
    return {
      title: "Job Role Not Found | eCampus",
      robots: { index: false, follow: false },
    };
  }

  const seo = job.seo || {};
  const title = seo.metaTitle || `${job.title} | Career Track & Salary Guide | eCampus`;
  const description = seo.metaDescription || job.hero?.description || "";
  const canonical = seo.canonicalUrl || `${SITE_URL}/jobs/${job.slug || slug}`;
  const ogImage = seo.ogImage || job.hero?.image || "/career/sw-hero-image.png";

  return {
    title,
    description,
    keywords: seo.metaKeywords || undefined,
    alternates: { canonical },
    openGraph: {
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      url: canonical,
      type: "website",
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      images: ogImage ? [ogImage] : undefined,
    },
    robots: seo.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export default async function JobRolePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = searchParams ? await searchParams : undefined;
  const job = await fetchJobRole(slug, sp?.preview === "true");

  if (!job) {
    notFound();
  }

  const faqs =
    Array.isArray(job.faqs) && job.faqs.length > 0
      ? job.faqs
      : await fetchHomepageFaqs();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Occupation",
        name: job.title,
        description: job.hero?.description || job.overview?.content || "",
        occupationalCategory: job.category || "Technology",
        url: `${SITE_URL}/jobs/${job.slug || slug}`,
      },
      ...(Array.isArray(faqs) && faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f: any) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CareerHero hero={job.hero} />
      <LearnFromSection
        badge={job.learnFrom?.badge}
        heading={job.learnFrom?.heading}
        subtitle={job.learnFrom?.subtitle}
        courses={job.learnFrom?.courses}
      />
      <CareerRoles
        roles={job.opportunities || []}
        section={job.opportunitiesSection}
      />
      <CareerMentor salary={job.salary} mentor={job.mentor} />
      <CareerComparisonSection
        heading={job.comparison?.heading}
        ecampusHeader={job.comparison?.ecampusHeader}
        otherHeader={job.comparison?.otherHeader}
        rows={job.comparison?.rows}
      />
      <CareerJourneySection
        badge={job.journey?.badge}
        heading={job.journey?.heading}
        headingHighlight={job.journey?.headingHighlight}
        subtitle={job.journey?.subtitle}
        steps={job.journey?.steps}
      />
      <CareerOutcomes
        badge={job.outcomes?.badge}
        heading={job.outcomes?.heading}
        subtitle={job.outcomes?.subtitle}
        stats={job.outcomes?.stats}
      />
      <LogoCarousel
        heading={job.logos?.heading}
        stripImage={job.logos?.stripImage}
        alt={job.logos?.alt}
      />
      <div className="pt-8 sm:pt-12">
        <FAQ
          items={faqs}
          headingClassName="whitespace-nowrap text-[clamp(12px,4.2vw,24px)] font-extrabold leading-tight tracking-tight text-slate-900 sm:whitespace-normal sm:text-3xl md:text-4xl"
        />
      </div>
      <Footer />
    </main>
  );
}

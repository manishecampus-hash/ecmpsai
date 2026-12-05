import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import AboutHero from "@/components/about/about-hero";
import AiAgentSection from "@/components/about/ai-agent-section";
import JourneyTimeline from "@/components/about/journey-timeline";
import NumbersSection from "@/components/about/numbers-section";
import RevealObserver from "@/components/about/reveal-observer";

export const metadata: Metadata = {
  title: "About eCampus | Explore Online Degrees & Certifications",
  description:
    "Discover how eCampus helps students and working professionals explore online degrees, certifications, and higher education programs to support their career goals.",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About eCampus | Explore Online Degrees & Certifications",
    description:
      "Discover how eCampus helps students and working professionals explore online degrees, certifications, and higher education programs to support their career goals.",
    url: "/about-us",
    type: "website",
    images: [{ url: "/image/logo.png", alt: "eCampus" }],
  },
};

// Only details already published elsewhere on the site (legal name from the privacy policy,
// logo, domain and the toll-free helpline from the footer).
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "eCampus",
  legalName: "Ecampus Technologies Private Limited",
  url: "https://www.ecampusapp.com/",
  logo: "https://www.ecampusapp.com/image/logo.png",
  foundingDate: "2017",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-1800-121-6201",
    contactType: "customer support",
    areaServed: "IN",
  },
};

// Shared content width: 80% of the screen on desktop, padded full width on smaller screens
const CONTAINER = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:w-[80%] lg:px-0";

export default function AboutUsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />

      <article className="overflow-hidden bg-white text-gray-900">
        {/* 1. Hero: photo slideshow with the Inside eCampus panel */}
        <AboutHero container={CONTAINER} />

        {/* 2. Our Journey */}
        <section aria-labelledby="our-journey" className="pb-20 pt-8 sm:pt-9 lg:pb-28 lg:pt-10">
          <div className={CONTAINER}>
            {/* Not a scroll reveal: it sits right under the hero, so it must show on first load (no blank gap) */}
            <div className="mx-auto max-w-3xl text-center">
              {/* Eyebrow: solid "OUR" + outlined "JOURNEY" */}
              <p aria-hidden className="text-[24px] font-black uppercase leading-none tracking-[0.12em] sm:text-[32px] sm:tracking-[0.14em] lg:text-[40px]">
                <span className="text-red-600">Our</span>{" "}
                {/* Outline drawn with a text-shadow ring around white letters: no stray inner lines, unlike text-stroke */}
                <span className="text-white [text-shadow:1.5px_0_#dc2626,-1.5px_0_#dc2626,0_1.5px_#dc2626,0_-1.5px_#dc2626,1px_1px_#dc2626,-1px_-1px_#dc2626,1px_-1px_#dc2626,-1px_1px_#dc2626]">Journey</span>
              </p>
              <h2 id="our-journey" className="mt-3 text-[26px] font-extrabold leading-[1.2] tracking-tight text-gray-900 sm:text-[32px] lg:text-[38px]">
                <span className="sr-only">Our journey: </span>
                Built from the ground up,{" "}
                <span className="whitespace-nowrap text-red-600">since 2017</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
                From a <span className="font-semibold text-gray-900">three-person idea</span> to a platform that helps learners{" "}
                <span className="font-semibold text-gray-900">across India</span> find their next step.
              </p>
            </div>
            <JourneyTimeline />
          </div>
        </section>

        {/* 3. eCampus AI Agent */}
        <AiAgentSection />

        {/* 4. The Numbers That Matter */}
        <NumbersSection container={CONTAINER} />
      </article>

      <RevealObserver />
      {/* flush: the numbers section's blush background runs straight into the footer */}
      <Footer flush />
    </>
  );
}

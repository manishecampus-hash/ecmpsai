import React from "react";
import { ApplyFormStyleProvider } from "@/components/form/apply-now-modal";
import SubHeader from "@/components/universities/sub-header";
import { getLpLeadSource } from "@/lib/lead-sources";
import DbaGiftButton from "../dba-gift-button";
import LandingPageCounsellors from "../landing-page-counsellors";
import LandingPageFaq from "../landing-page-faq";
import { MbaAdmissionJourney } from "../landing-page-mba-extras";
import type { LandingPageData } from "../landing-page-template";
import LpDisclaimer from "../lp-disclaimer";
import LpFooter from "../lp-footer";
import LpMbaFeeStructure from "../lp-mba-fee-structure";
import { LP_REVEAL_CSS } from "../lp-ui";
import LpWhyEcampus from "../lp-why-ecampus";
import { UNI_FEE_CARD_TITLES } from "../university-lp-types";
import { AmityAnswers } from "./amity/amity-answers";
import { AmityHeroShortcuts } from "./amity/amity-hero-shortcuts";
import { AmityPrograms } from "./amity/amity-programs";
import { AmityAccreditations, AmityKnowledgeHub, AmitySection } from "./amity/amity-sections";
import { AtlasLearners, AtlasSpotlight } from "./atlas/atlas-carousels";
import { AtlasLeaders } from "./atlas/atlas-leaders";
import { AtlasPrograms } from "./atlas/atlas-programs";
import { AtlasAccreditations, AtlasLimits, AtlasPartners } from "./atlas/atlas-sections";
import { UNIVERSITY_FONT_CLASS } from "./shared/fonts";
import { UniversityHero } from "./shared/university-hero";
import type { UniversityKey, UniversityPageConfig } from "./shared/types";
import { LpuPrograms } from "./lpu/lpu-programs";
import { LpuHallOfFame, LpuHiringPartners, LpuMoreThanDegree, LpuRankings, LpuTeachers } from "./lpu/lpu-sections";

interface PageSection {
  id: string;
  /** Name in the sticky section bar; sections without one are not listed there */
  nav?: string;
  node: React.ReactNode;
}

/** Sections taken from the university's own site, in page order. `middle` comes after the fee section, `bottom` after "Why eCampus". */
const UNIVERSITY_SECTIONS: Record<UniversityKey, { top: PageSection[]; middle: PageSection[]; bottom?: PageSection[] }> = {
  lpu: {
    top: [
      { id: "lp-rankings", nav: "Rankings", node: <LpuRankings /> },
      {
        id: "programs",
        nav: "Programs",
        node: (
          <section className="bg-white">
            <div className="mx-auto w-full max-w-[1200px] px-4 pb-9 pt-2 font-sans sm:px-6 sm:pb-12">
              <LpuPrograms />
            </div>
          </section>
        ),
      },
      { id: "lp-teachers", node: <LpuTeachers /> },
      { id: "lp-beyond-degree", nav: "Benefits", node: <LpuMoreThanDegree /> },
    ],
    middle: [
      { id: "lp-placements", nav: "Hiring Partners", node: <LpuHiringPartners /> },
      { id: "lp-hall-of-fame", nav: "Hall of Fame", node: <LpuHallOfFame /> },
    ],
  },
  amity: {
    top: [
      { id: "programs", nav: "Programs", node: <AmitySection><AmityPrograms /></AmitySection> },
      { id: "lp-rankings", nav: "Accreditations", node: <AmityAccreditations /> },
      { id: "lp-answers", nav: "Your Questions", node: <AmitySection><AmityAnswers /></AmitySection> },
    ],
    middle: [{ id: "lp-knowledge-hub", nav: "Knowledge Hub", node: <AmityKnowledgeHub /> }],
  },
  atlas: {
    top: [
      { id: "lp-rankings", nav: "Accreditations", node: <AtlasAccreditations /> },
      { id: "programs", nav: "Programs", node: <AtlasPrograms /> },
      { id: "lp-leaders", nav: "Leadership", node: <AtlasLeaders /> },
      { id: "lp-placements", nav: "Companies", node: <AtlasPartners /> },
      { id: "lp-limits", node: <AtlasLimits /> },
      { id: "lp-spotlight", nav: "Spotlight", node: <AtlasSpotlight /> },
    ],
    middle: [],
    bottom: [{ id: "lp-learners", nav: "Learners", node: <AtlasLearners /> }],
  },
};

/**
 * Landing page styled after the university's own site (LPU, Amity, ATLAS). Hero text, statistics, counsellors and
 * FAQs come from the admin panel; the other sections are static (see the <university>-data.ts files).
 */
export default function UniversityPage({ university, data, isPreview }: { university: UniversityPageConfig; data: LandingPageData; isPreview?: boolean }) {
  const { key, shortName, disclosure, heroDisclosure, formCourses, heroCourses = formCourses, fees, admission } = university;
  const own = UNIVERSITY_SECTIONS[key];

  const sections: PageSection[] = [...own.top];
  if (fees) {
    sections.push({
      id: "lp-fees",
      nav: "Fees",
      node: (
        <LpMbaFeeStructure
          plans={fees.plans}
          formCourses={formCourses}
          heading={`${shortName} *Fee Structure*`}
          description={fees.description}
          selectTitle="Select Programme"
          selectLabel={`${shortName} fee by programme`}
          cardTitles={UNI_FEE_CARD_TITLES}
          showPlanName={false}
          tone="white"
        />
      ),
    });
  }
  sections.push(...own.middle);
  if (admission) {
    sections.push({
      id: "lp-admission",
      nav: "Admission",
      node: <MbaAdmissionJourney steps={admission.steps} heading={`${shortName} *Admission Process*`} description={admission.description} />,
    });
  }
  sections.push({ id: "lp-why-ecampus", nav: "Why eCampus", node: <LpWhyEcampus program={key} /> });
  sections.push(...(own.bottom ?? []));
  if (data.counsellorsSection?.counsellors?.length) {
    sections.push({
      id: "lp-counsellors",
      nav: "Counsellors",
      node: (
        <LandingPageCounsellors
          counsellorsSection={data.counsellorsSection}
          roleLabel="Programme Counsellor"
          round
          description={`Get one-on-one guidance from experienced advisors to choose the right ${shortName} programme.`}
        />
      ),
    });
  }
  if (data.faqSection?.faqs?.length) {
    sections.push({ id: "lp-faq", nav: "FAQs", node: <LandingPageFaq faqSection={data.faqSection} formCourses={formCourses} wrapHeading /> });
  }

  return (
    <ApplyFormStyleProvider value="lp" courses={formCourses} coursePlaceholder="Select Course" leadSource={getLpLeadSource(data.slug)}>
      <div className={`${university.themeClass} ${UNIVERSITY_FONT_CLASS[key]} lp-polish contents font-sans`}>
        <style>{LP_REVEAL_CSS}</style>
        {isPreview && (
          <p className="sticky top-16 z-50 bg-amber-500 px-4 py-2 text-center text-xs font-bold text-slate-950">
            PREVIEW MODE: Showing unpublished draft for &ldquo;{data.name}&rdquo; ({data.status})
          </p>
        )}
        {data.hero && (
          <UniversityHero university={key} hero={data.hero} statistics={data.statistics} courses={heroCourses} disclosure={heroDisclosure}>
            {key === "amity" && <AmityHeroShortcuts />}
          </UniversityHero>
        )}
        <SubHeader items={sections.flatMap(({ id, nav }) => (nav ? [{ id, label: nav }] : []))} spread hideAfterId="lp-faq" />
        {sections.map(({ id, node }) => (
          <div key={id} id={id} className="scroll-mt-16">
            {node}
          </div>
        ))}
        <LpDisclaimer disclosure={disclosure} />
        <LpFooter />
        <DbaGiftButton courses={formCourses} />
      </div>
    </ApplyFormStyleProvider>
  );
}

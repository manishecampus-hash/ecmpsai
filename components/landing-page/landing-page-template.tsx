import React from "react";
import LpFooter from "./lp-footer";
import LpDisclaimer from "./lp-disclaimer";
import UniversityPrograms from "@/components/online-dba/university-programs";
import LandingPageHero, { LandingPageHeroData } from "./landing-page-hero";
import type { LandingPageStatisticItem } from "./landing-page-stats";
import LandingPageHighlights, { LandingPageHighlightsData } from "./landing-page-highlights";
import LandingPageExperience, { LandingPageExperienceData } from "./landing-page-experience";
import LandingPagePartners, { LandingPageGlobalPartnersData } from "./landing-page-partners";
import LandingPageCounsellors, { LandingPageCounsellorsData } from "./landing-page-counsellors";
import LandingPagePlacementPartners, { LandingPagePlacementPartnersData } from "./landing-page-placement-partners";
import LandingPageFaq, { LandingPageFaqData } from "./landing-page-faq";
import { DBA_SPECIALISATIONS, DbaAudience, DbaFinalCta, DbaJourney } from "./landing-page-dba-extras";
import {
  MbaAboutWhy,
  MbaAdmissionJourney,
  MbaFinalCta,
  MbaKeyInfo,
  MbaOffers,
  MbaSpecializations,
  MbaSyllabus,
  MbaUniversities,
  MBA_SPECIALISATIONS,
  MBA_LP_SEMESTERS,
  type MbaCourseData,
} from "./landing-page-mba-extras";
import { LP_REVEAL_CSS } from "./lp-ui";
import { ApplyFormStyleProvider } from "@/components/form/apply-now-modal";
import { getLpLeadSource } from "@/lib/lead-sources";
import DbaGiftButton from "./dba-gift-button";
import { getFormCourses } from "@/data/form-courses";
import MbaHeroForm from "./mba-hero-form";
import SubHeader from "@/components/universities/sub-header";
import { DBA_UNIVERSITIES } from "@/data/dba-universities";
import { MediaMarquee, type MediaArticle } from "@/components/home/media-marquee";
import LpFeeStructure from "./lp-fee-structure";
import LpWhyEcampus from "./lp-why-ecampus";
import { DBA_FEE_PLANS } from "./lp-fee-data";
import LpMbaFeeStructure from "./lp-mba-fee-structure";
import { MBA_FEE_PLANS } from "./lp-mba-fee-data";
import { GlaAbout, GlaNumbers, GlaPlacements, GlaPrograms, GlaRankings } from "./gla-online-extras";
import { LpAbout } from "./lp-about";
import { GLA_ADMISSION_STEPS, GLA_FEE_CARD_TITLES, GLA_FEE_PLANS, GLA_FORM_COURSES, glaHeroIntro } from "./gla-online-data";
import { courseListText } from "./lp-course-names";
import { getUniLp, UNI_FEE_CARD_TITLES } from "./university-lp-data";
import { UniEligibility, UniPrograms, UniRankings } from "./university-lp-extras";
import { isUniVariant } from "./university-lp-accents";
import { GradCapIcon } from "./lp-brand-icons";
import {
  DypLearnBeyond,
  DypLearners,
  DypReadyToBegin,
  MujLearnerExperience,
  ShooliniPayAfterPlacement,
  ShooliniPrograms,
  ShooliniRankings,
  ShooliniRecruiters,
  SmuHeritage,
  SmuVcMessage,
  UNI_THEME_CLASS,
} from "./university-lp-sections";

export interface LandingPageData {
  id?: string;
  name: string;
  slug: string;
  status: "active" | "inactive";
  hero?: LandingPageHeroData;
  statistics?: LandingPageStatisticItem[];
  highlights?: LandingPageHighlightsData;
  experience?: LandingPageExperienceData;
  globalPartners?: LandingPageGlobalPartnersData;
  counsellorsSection?: LandingPageCounsellorsData;
  placementPartners?: LandingPagePlacementPartnersData;
  faqSection?: LandingPageFaqData;
}

interface LandingPageTemplateProps {
  data: LandingPageData;
  isPreview?: boolean;
  /** Online MBA course content from the CMS — only passed for MBA landing pages */
  mbaCourse?: MbaCourseData | null;
  /** "Media & Press" logos — same CMS list as the home page */
  media?: MediaArticle[];
}

/**
 * GLA Online: page-scoped theme in GLA's official colours (see .lp-theme-gla in app/globals.css).
 * `contents` keeps the wrapper out of the layout; other landing pages get no wrapper at all.
 */
function ThemeScope({ theme, polish, children }: { theme?: string; polish: boolean; children: React.ReactNode }) {
  // lp-polish (GLA / CU / VGU): one-line headings, near-black text, dark section bar, solid buttons — see the `lp:` variant
  const cls = [theme, polish && "lp-polish"].filter(Boolean).join(" ");
  return cls ? <div className={`${cls} contents`}>{children}</div> : <>{children}</>;
}

export function LandingPageTemplate({ data, isPreview, mbaCourse, media }: LandingPageTemplateProps) {
  // Extra DBA-specific sections (who it's for, admission path, closing CTA)
  const isDba = /dba/i.test(data.slug || data.name || "");
  // Extra MBA-specific sections (never rendered on the DBA page)
  const isMba = !isDba && /mba/i.test(data.slug || data.name || "");
  const mba = isMba ? mbaCourse || null : null;
  // GLA University Online page: inline hero form + static programmes, numbers and fee sections
  const isGla = !isDba && !isMba && /gla/i.test(data.slug || data.name || "");
  // Single-university pages: inline hero form, UG & PG programmes, rankings, fees, eligibility,
  // admission and Why eCampus. Their static data is kept in university-specific data modules.
  const uni = !isDba && !isMba && !isGla ? getUniLp(data.slug) ?? getUniLp(data.name) : null;
  // SMU / MUJ / D. Y. Patil / Shoolini: styled after the university's own site (colours, sections, icons)
  const uniStyled = !!uni && isUniVariant(uni.key);
  // DBA / MBA pages: the form dropdowns list the programme's specialisations instead of all courses
  // Any other landing page (e.g. one added from the admin panel) gets the list matching its slug / name
  const formCourses = isDba
    ? DBA_SPECIALISATIONS
    : isMba
      ? MBA_SPECIALISATIONS
      : isGla
        ? GLA_FORM_COURSES // GLA: only the programmes in the fee section (BBA, BCA, BCOM, MBA, MCA)
        : uni
          ? uni.formCourses // CU / VGU: the university's own programmes (CRM names)
          : getFormCourses(data.slug) ?? getFormCourses(data.name);

  // Frontend content overrides for the DBA page (until they're updated in the CMS)
  const hero = data.hero && isDba
    ? {
        ...data.hero,
        mainHeading: data.hero.mainHeading.replace(/\bManoj\b/g, "Rajesh"),
        primaryCtaText: "Start Your Dr. Journey",
        secondaryCtaText: undefined, // no "Explore Universities" button
      }
    : data.hero && isMba
      ? { 
          ...data.hero, 
          credentialLabel: "UGC-Entitled Degree", 
          trustLabel: "UGC-DEB Approved",
          secondaryCtaText: undefined, // no "View Universities" button
        }
      : data.hero && (isGla || uni)
        ? {
            ...data.hero,
            // The hero names exactly the courses in the page's form (built from the same list), not the CMS text
            subHeading: isGla
              ? glaHeroIntro(courseListText(GLA_FORM_COURSES))
              : uni!.heroIntro.replace("{courses}", courseListText(uni!.formCourses)),
            trustLabel: "UGC-Entitled Degrees",
            secondaryCtaText: undefined, // the inline form takes the right-hand side
          }
        : data.hero;
  const experience = data.slug === "online-dba" && data.experience
    ? { ...data.experience, sectionHeading: "Make Your Experience *Worth It*" }
    : isMba && data.experience
      ? {
          ...data.experience,
          // "campus fairs" doesn't apply to an online programme
          cards: data.experience.cards?.map((c) =>
            /campus fair/i.test(c.description || "")
              ? { ...c, description: "Companies that hire through the universities' placement support." }
              : c,
          ),
        }
      : data.experience;
  // DBA counsellors (name, photo and experience); rating & students counselled still come from the CMS
  const DBA_COUNSELLORS = [
    {
      name: "Priya Verma",
      image: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/Priya.png",
      experience: "7+ Yrs. Experience",
    },
    {
      name: "Prithvi Kumar",
      image: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/shivi.png",
      experience: "2+ Yrs. Experience",
    },
  ];
  // Shoolini Online: no eligibility and no "Talk to Your Counsellors" section
  const isShoolini = uni?.key === "shoolini";
  // D. Y. Patil Online: no About / Eligibility; learner stories and "Ready to Begin? Here’s How." from dypatiledu.com
  const isDyp = uni?.key === "dypatil";
  // No eligibility section on the Shoolini, D. Y. Patil, MUJ and SMU pages
  const hideEligibility = !!uni && (["shoolini", "dypatil", "muj", "smu"] as const).some((k) => k === uni.key);
  const counsellorsSection = isShoolini
    ? undefined
    : data.counsellorsSection && isDba
    ? {
        ...data.counsellorsSection,
        counsellors: data.counsellorsSection.counsellors?.map((c, i) => ({
          ...c,
          ...(DBA_COUNSELLORS[i] ?? {}),
        })),
      }
    : data.counsellorsSection;

  // DBA page: the partner strip shows only the universities featured in "Top Online Universities"
  // MBA page: the logos of the universities offering the Online MBA
  // Filter out specific universities that should not be displayed
  const excludedUniversities = ['solini', 'shoolini', 'andra', 'andhra', 'sharda', 'lingayas', 'vignan', 'centurion', 'uttaranchal', 'galgotias', 'jain'];
  const mbaUniversities = (mba?.associatedUniversities || []).filter(
    (u) => u && u.name && !excludedUniversities.some(excluded => 
      u.name.toLowerCase().includes(excluded)
    )
  );
  const globalPartners = isDba
    ? {
        ...(data.globalPartners || {}),
        logos: DBA_UNIVERSITIES.map((u) => ({ id: u.slug, name: u.name, logo: u.logo })),
      }
    : isMba && mbaUniversities.length > 0
      ? {
          ...(data.globalPartners || {}),
          sectionHeading: "Top School & *University Partners*",
          sectionDescription: "Leading UGC-entitled universities that offer the Online MBA programme.",
          logos: mbaUniversities
            .filter((u) => u.logoUrl)
            .map((u) => ({ id: u.id || u.name, name: u.name.trim(), logo: u.logoUrl as string })),
        }
      : data.globalPartners;

  // Fee structure — DBA page only (static, same data as dba.ecampusapp.com)
  const feePlans = isDba ? DBA_FEE_PLANS : [];
  // MBA fee structure — only the universities listed in "Top Online MBA Universities", in the same order, with their CMS logos
  const uniSlug = (s?: string) => (s || "").replace(/^\/?(university|universities)\//i, "").replace(/^\/+|\/+$/g, "");
  const mbaFeePlans = mbaUniversities.flatMap((u) => {
    const plan = MBA_FEE_PLANS.find((p) => p.slug === uniSlug(u.slug));
    return plan ? [{ ...plan, logo: u.logoUrl || plan.logo }] : [];
  });
  const hasMedia = (isDba || isMba || isGla) && (media?.length ?? 0) > 0;

  // MBA page: CMS FAQs first, then the course FAQs (no duplicates)
  const faqSection = isMba && mba?.details?.supportDesk?.faqs?.length
    ? (() => {
        const base = data.faqSection?.faqs || [];
        const seen = new Set(base.map((f) => f.question.trim().toLowerCase()));
        const extra = mba.details!.supportDesk!.faqs!
          .filter((f) => f?.question && !seen.has(f.question.trim().toLowerCase()))
          .map((f, i) => ({ id: `course-faq-${i}`, question: f.question, answer: f.answer }));
        return { ...(data.faqSection || {}), faqs: [...base, ...extra] };
      })()
    : data.faqSection;

  // Page-specific wording for shared sections
  const highlightsCopy = isMba
    ? {
        leadSubtitle: "Live, interactive & flexible",
        otherSubtitle: "Self-paced study material",
        otherShort: "Self-paced",
        promptText: "Not sure which MBA fits your goals?",
        promptCta: "Talk to an MBA Counsellor",
      }
    : isGla
      ? {
          leadSubtitle: "Programme length",
          otherSubtitle: "Fee overview",
          otherShort: "Tuition",
          promptText: "Not sure which GLA Online programme fits your goals?",
          promptCta: "Talk to a Counsellor",
        }
      : uni
        ? uni.highlightsCopy
        : undefined;

  // In-page navigation — same sticky sub-header as the university pages.
  // Only sections that actually render on this page are listed.
  const hasCounsellors = Boolean(counsellorsSection && (counsellorsSection.counsellors?.length ?? 0) > 0);
  const hasFaq = Boolean(faqSection && (faqSection.faqs?.length ?? 0) > 0);
  const hasPartners = Boolean(globalPartners?.logos && globalPartners.logos.length > 0);
  const subHeaderItems = (
    isGla
      ? [
          { id: "lp-about", label: "About" },
          { id: "programs", label: "Programs" },
          { id: "lp-rankings", label: "Rankings" },
          { id: "lp-fees", label: "Fees" },
          { id: "lp-admission", label: "Admission" },
          { id: "lp-why-ecampus", label: "Why eCampus" },
          hasCounsellors && { id: "lp-counsellors", label: "Counsellors" },
          (data.placementPartners?.logos?.length ?? 0) > 0 && { id: "lp-placements", label: "Placements" },
          hasMedia && { id: "lp-media", label: "Media" },
          hasFaq && { id: "lp-faq", label: "FAQs" },
        ]
      : uni
      ? [
          !isShoolini && !isDyp && { id: "lp-about", label: "About" },
          isShoolini && { id: "lp-rankings", label: "Rankings" },
          { id: "programs", label: "Programs" },
          !isShoolini && { id: "lp-rankings", label: "Rankings" },
          { id: "lp-fees", label: "Fees" },
          !hideEligibility && { id: "lp-eligibility", label: "Eligibility" },
          isDyp && { id: "lp-learners", label: "Learners" },
          { id: "lp-admission", label: "Admission" },
          { id: "lp-why-ecampus", label: "Why eCampus" },
          hasCounsellors && { id: "lp-counsellors", label: "Counsellors" },
          (data.placementPartners?.logos?.length ?? 0) > 0 && { id: "lp-placements", label: "Placements" },
          hasFaq && { id: "lp-faq", label: "FAQs" },
        ]
      : isMba
      ? [
          hasPartners && { id: "lp-partners", label: "Partners" },
          mba && { id: "lp-overview", label: "Overview" },
          mba?.details?.specializations?.items?.length && { id: "lp-specialisations", label: "Specialisations" },
          { id: "programs", label: "Universities" },
          mbaFeePlans.length > 0 && { id: "lp-fees", label: "Fees" },
          mba && { id: "lp-syllabus", label: "Syllabus" },
          data.highlights && { id: "lp-compare", label: "Online vs Distance" },
          mba?.details?.processFlow?.steps?.length && { id: "lp-admission", label: "Admission" },
          { id: "lp-why-ecampus", label: "Why eCampus" },
          hasCounsellors && { id: "lp-counsellors", label: "Counsellors" },
          hasMedia && { id: "lp-media", label: "Media" },
          hasFaq && { id: "lp-faq", label: "FAQs" },
        ]
      : [
          data.highlights && { id: "lp-compare", label: "Key Highlights" },
          { id: "programs", label: "Universities" },
          isDba && { id: "lp-fees", label: "Fees" },
          isDba && { id: "lp-audience", label: "Who Can Apply" },
          experience && { id: "lp-why", label: isDba ? "Why DBA" : "Why Us" },
          isDba && { id: "lp-journey", label: "Your Path" },
          hasPartners && { id: "lp-partners", label: "Partners" },
          { id: "lp-why-ecampus", label: "Why eCampus" },
          hasCounsellors && { id: "lp-counsellors", label: "Counsellors" },
          hasMedia && { id: "lp-media", label: "Media" },
          hasFaq && { id: "lp-faq", label: "FAQs" },
        ]
  ).filter(Boolean) as { id: string; label: string }[];

  return (
    // MBA & DBA pages: every popup (Apply, Download Brochure) uses the same look as the hero form; other pages keep the default
    <ApplyFormStyleProvider
      value={isDba || isMba || isGla || uni ? "lp" : "default"}
      courses={formCourses}
      // University LPs: the list holds whole programmes, not specialisations
      coursePlaceholder={isGla || uni ? "Select Course" : undefined}
      // LPs with a configured source send it; other pages keep the default.
      leadSource={getLpLeadSource(data.slug)}
    >
      <ThemeScope theme={isGla ? "lp-theme-gla" : uni ? UNI_THEME_CLASS[uni.key] : undefined} polish={isGla || !!uni}>
      <style>{LP_REVEAL_CSS}</style>

      {/* Preview Bar Banner if in preview mode */}
      {isPreview && (
        <div className="sticky top-16 z-50 flex items-center justify-between bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-md">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-red-600 animate-ping" />
            <span>PREVIEW MODE: Showing unpublished draft for &ldquo;{data.name}&rdquo;</span>
          </div>
          <span className="rounded bg-black/20 px-2 py-0.5 text-[10px] uppercase tracking-wider">
            Status: {data.status}
          </span>
        </div>
      )}

      {/* 1. Hero Section */}
      {hero && (
        <LandingPageHero
          hero={hero}
          formCourses={formCourses}
          aside={isMba || isDba || isGla || uni ? <MbaHeroForm courses={formCourses} compact={isDba || isMba || isGla || !!uni} /> : undefined}
          compact={isDba || isMba || isGla || !!uni}
          // University LPs: tighter space between the navbar and the heading
          // (SMU / MUJ / D. Y. Patil / Shoolini keep the "Accelerate Your Career" pill and the usual spacing)
          badgeTight={isGla || (!!uni && !uniStyled)}
          // University LPs: the university logo is already in the navbar
          hideTag={isGla || (!!uni && !uniStyled)}
          tagIcon={uniStyled ? <GradCapIcon className="relative h-3.5 w-4" /> : undefined}
        />
      )}

      {/* Sticky in-page navigation (same component & look as the university pages) */}
      <SubHeader items={subHeaderItems} spread hideAfterId="lp-faq" />

      {/* MBA: partners strip, key programme info, about + recognitions — right after the hero */}
      {isMba && globalPartners?.logos && globalPartners.logos.length > 0 && (
        <div id="lp-partners" className="scroll-mt-28">
          <LandingPagePartners partners={globalPartners} footnote="UGC-Entitled University Network" />
        </div>
      )}
      {mba && (
        <div id="lp-overview" className="scroll-mt-28">
          <MbaKeyInfo course={mba} tone="muted" />
        </div>
      )}
      {mba && (
        <MbaAboutWhy
          course={mba}
          universityCount={mbaUniversities.length}
          specializationCount={mba.details?.specializations?.items?.length || 0}
          tone="white"
        />
      )}
      {/* MBA: specialisations & careers right after "Recognised & Trusted" */}
      {mba?.details?.specializations?.items && (
        <div id="lp-specialisations" className="scroll-mt-28">
          <MbaSpecializations items={mba.details.specializations.items} tone="muted" />
        </div>
      )}

      {/* 2. Trust / Statistics — hidden for now */}

      {/* GLA: "About GLA Online" (as on gla.ecampusapp.com) in place of the comparison table */}
      {isGla && (
        <div id="lp-about" className="scroll-mt-28">
          <GlaAbout />
        </div>
      )}

      {/* Shoolini: "JEETO CAREER KI RACE" (pay-after-placement, as on shoolini.online), right after the hero */}
      {uni?.key === "shoolini" && (
        <div id="lp-pay-after-placement" className="scroll-mt-28">
          <ShooliniPayAfterPlacement />
        </div>
      )}
      {/* Shoolini: "THINK RANKINGS & ACCREDITATIONS" right after "JEETO CAREER KI RACE" */}
      {isShoolini && (
        <div id="lp-rankings" className="scroll-mt-28">
          <ShooliniRankings />
        </div>
      )}

      {/* CU / VGU: "About <University> Online" (as on cu / vgu.ecampusapp.com), right after the hero like GLA's */}
      {uni && !isShoolini && !isDyp && (
        <div id="lp-about" className="scroll-mt-28">
          <LpAbout data={uni.about} />
        </div>
      )}

      {/* 3. Key Highlights / Comparison (admin panel content) — shown lower down on the MBA page;
          hidden on GLA / CU / VGU, which show only their static "About" section */}
      {!isMba && !isGla && !uni && data.highlights && (
        <div id="lp-compare" className="scroll-mt-28">
          <LandingPageHighlights highlights={data.highlights} formCourses={formCourses} copy={highlightsCopy} tight={isDba} />
        </div>
      )}

      {/* 4. Universities — MBA page lists the Online MBA universities; others keep the DBA list */}
      <div id="programs" className="scroll-mt-28">
        {isGla ? (
          <GlaPrograms />
        ) : isShoolini ? (
          <ShooliniPrograms uni={uni!} />
        ) : uni ? (
          <UniPrograms uni={uni} />
        ) : isMba && mbaUniversities.length > 0 ? (
          <MbaUniversities universities={mbaUniversities} />
        ) : (
          <UniversityPrograms formCourses={formCourses} />
        )}
      </div>

      {/* SMU / D. Y. Patil / Shoolini: sections from the university's own site, after the programmes */}
      {uni?.key === "smu" && (
        <>
          <div id="lp-heritage" className="scroll-mt-28">
            <SmuHeritage />
          </div>
          <div id="lp-vc-message" className="scroll-mt-28">
            <SmuVcMessage />
          </div>
        </>
      )}
      {uni?.key === "dypatil" && (
        <div id="lp-beyond-degree" className="scroll-mt-28">
          <DypLearnBeyond />
        </div>
      )}
      {uni?.key === "shoolini" && (
        <div id="lp-recruiters" className="scroll-mt-28">
          <ShooliniRecruiters />
        </div>
      )}

      {/* CU / VGU: rankings, programme-wise fee structure, eligibility and admission steps */}
      {uni && (
        <>
          {!isShoolini && (
            <div id="lp-rankings" className="scroll-mt-28">
              <UniRankings uni={uni} />
            </div>
          )}
          <div id="lp-fees" className="scroll-mt-28">
            <LpMbaFeeStructure
              plans={uni.feePlans}
              formCourses={formCourses}
              heading={uni.feeHeading}
              description={uni.feeDescription}
              selectTitle="Select Programme"
              selectLabel={`${uni.shortName} fee by programme`}
              cardTitles={UNI_FEE_CARD_TITLES}
              showPlanName={false}
              tone="white"
            />
          </div>
          {!hideEligibility && (
            <div id="lp-eligibility" className="scroll-mt-28">
              <UniEligibility uni={uni} />
            </div>
          )}
          {isDyp && (
            <div id="lp-learners" className="scroll-mt-28">
              <DypLearners />
            </div>
          )}
          <div id="lp-admission" className="scroll-mt-28">
            {/* D. Y. Patil: "Ready to Begin? Here’s How." (who should enroll + admission steps) in place of the shared steps */}
            {isDyp ? (
              <DypReadyToBegin />
            ) : (
              <MbaAdmissionJourney
                steps={uni.admissionSteps}
                heading={`${uni.shortName} *Admission Process*`}
                description={uni.admissionDescription}
              />
            )}
          </div>
        </>
      )}

      {/* GLA: numbers that matter + programme-wise fee structure */}
      {isGla && (
        <>
          <div id="lp-numbers" className="scroll-mt-28">
            <GlaNumbers />
          </div>
          <div id="lp-rankings" className="scroll-mt-28">
            <GlaRankings />
          </div>
          <div id="lp-fees" className="scroll-mt-28">
            <LpMbaFeeStructure
              plans={GLA_FEE_PLANS}
              formCourses={formCourses}
              heading="GLA Online *Fee Structure*"
              description="Choose a programme to see its total, yearly and semester-wise fee."
              selectTitle="Select Programme"
              selectLabel="GLA Online fee by programme"
              cardTitles={GLA_FEE_CARD_TITLES}
              showPlanName={false}
              tone="muted"
            />
          </div>
          <div id="lp-admission" className="scroll-mt-28">
            <MbaAdmissionJourney
              steps={GLA_ADMISSION_STEPS}
              heading="GLA Online *Admission Process*"
              description="Begin your journey in 5 simple steps."
              stepLabels={false}
            />
          </div>
        </>
      )}

      {/* DBA: fee structure (with / without immersion) right after the universities */}
      {feePlans.length > 0 && (
        <div id="lp-fees" className="scroll-mt-28">
          <LpFeeStructure
            programLabel="DBA"
            plans={feePlans}
            formCourses={formCourses}
            heading="Online DBA *Fee Structure*"
            description="Secure Your DBA Seat Today at Special Scholarship Rates"
            tone="muted"
          />
        </div>
      )}

      {/* MBA: fee structure (one-time / annual / semester) for the universities listed above */}
      {isMba && mbaFeePlans.length > 0 && (
        <div id="lp-fees" className="scroll-mt-28">
          <LpMbaFeeStructure plans={mbaFeePlans} formCourses={formCourses} tone="white" />
        </div>
      )}

      {/* MBA: 2-Year MBA Journey right after universities */}
      {/* MBA: semesters are the static landing-page syllabus (heading / badge text still from the CMS) */}
      {mba && (
        <div id="lp-syllabus" className="scroll-mt-28">
          <MbaSyllabus syllabus={{ ...(mba.details?.syllabus || {}), semesters: MBA_LP_SEMESTERS }} tone="muted" />
        </div>
      )}

      {isDba && (
        <div id="lp-audience" className="scroll-mt-28">
          <DbaAudience />
        </div>
      )}

      {/* MBA: "Built for Graduates & Professionals" section removed as requested */}

      {/* MBA: "Why MBA" section removed as requested */}

      {/* MBA: Online vs Distance comparison sits lower on this page */}
      {isMba && data.highlights && (
        <div id="lp-compare" className="scroll-mt-28">
          <LandingPageHighlights highlights={data.highlights} formCourses={formCourses} copy={highlightsCopy} />
        </div>
      )}

      {isDba && (
        <div id="lp-journey" className="scroll-mt-28">
          <DbaJourney />
        </div>
      )}

      {/* MBA: Remove "Why Choose an Online MBA" section - MbaOffers removed */}
      
      {mba?.details?.processFlow?.steps && (
        <div id="lp-admission" className="scroll-mt-28">
          <MbaAdmissionJourney
            steps={mba.details.processFlow.steps}
            description={mba.details.processFlow.subHeading}
            tone="white"
          />
        </div>
      )}

      {/* 6. Global University Partners */}
      {!isMba && globalPartners?.logos && globalPartners.logos.length > 0 && (
        <div id="lp-partners" className="scroll-mt-28">
          <LandingPagePartners partners={globalPartners} />
        </div>
      )}

      {/* MUJ: "Learner Experience" (learner stories from muj.onlinemanipal.com), before Why eCampus */}
      {uni?.key === "muj" && (
        <div id="lp-learners" className="scroll-mt-28">
          <MujLearnerExperience />
        </div>
      )}

      {/* MBA & DBA: Why eCampus — benefits of applying through eCampus (programme-specific copy) */}
      {(isDba || isMba || isGla || uni) && (
        <div id="lp-why-ecampus" className="scroll-mt-28">
          <LpWhyEcampus program={isDba ? "dba" : isGla ? "gla" : uni ? uni.key : "mba"} />
        </div>
      )}

      {/* 7. Counsellors Section */}
      {counsellorsSection && (counsellorsSection.counsellors?.length ?? 0) > 0 && (
        <div id="lp-counsellors" className="scroll-mt-28">
        <LandingPageCounsellors
          counsellorsSection={counsellorsSection}
          {...(isMba
            ? {
                roleLabel: "MBA Counsellor",
                description: "Get one-on-one guidance from experienced mentors to choose the right university and specialisation.",
              }
            : isGla
              ? {
                  roleLabel: "",
                  round: true,
                  description: "Get one-on-one guidance from experienced advisors to choose the right GLA Online programme.",
                }
            : uni
              ? {
                  roleLabel: "Programme Counsellor",
                  round: true, // circular photos, same as the GLA page
                  description: `Get one-on-one guidance from experienced advisors to choose the right ${uni.shortName} programme.`,
                }
              : {})}
        />
        </div>
      )}

      {/* 8. Top Placement Partners (Dynamic from Admin) — not shown on the DBA page */}
      {/* GLA: own layout with the GLA placement figures; same CMS recruiter logos */}
      {isGla && data.placementPartners?.logos && data.placementPartners.logos.length > 0 && (
        <div id="lp-placements" className="scroll-mt-28">
          <GlaPlacements
            logos={data.placementPartners.logos}
            heading={data.placementPartners.sectionHeading}
            description={data.placementPartners.sectionDescription}
          />
        </div>
      )}
      {/* CU / VGU: same CMS section, with an anchor for the in-page navigation */}
      {uni && data.placementPartners?.logos && data.placementPartners.logos.length > 0 && (
        <div id="lp-placements" className="scroll-mt-28">
          <LandingPagePlacementPartners placementPartners={data.placementPartners} />
        </div>
      )}
      {!isDba && !isGla && !uni && data.placementPartners?.logos && data.placementPartners.logos.length > 0 && (
        <LandingPagePlacementPartners placementPartners={data.placementPartners} />
      )}

      {/* Media & Press — same strip as the home page */}
      {hasMedia && (
        <div id="lp-media" className="scroll-mt-28 bg-white pb-8 pt-2 sm:pb-11">
          <MediaMarquee articles={media} className="" />
        </div>
      )}

      {/* 9. FAQ Section */}
      {faqSection && (faqSection.faqs?.length ?? 0) > 0 && (
        <div id="lp-faq" className="scroll-mt-28">
          <LandingPageFaq faqSection={faqSection} formCourses={formCourses} />
        </div>
      )}

      {isDba && <DbaFinalCta />}
      {isMba && <MbaFinalCta />}

      {/* Disclaimer (every landing page), between the FAQ / final CTA and the footer */}
      <LpDisclaimer />

      {/* 10. Slim landing-page footer (no menu columns) */}
      <LpFooter />

      {/* Every landing page: floating gift button (bottom-left) opens the Apply form */}
      <DbaGiftButton courses={formCourses} />
      </ThemeScope>
    </ApplyFormStyleProvider>
  );
}

export default LandingPageTemplate;

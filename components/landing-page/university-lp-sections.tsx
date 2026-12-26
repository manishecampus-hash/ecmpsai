import React from "react";
import Image, { getImageProps } from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { MujQuoteClose, MujQuoteOpen, ShooliniPlacedIcon, SmuQuoteMark } from "./lp-brand-icons";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import { LogoMarquee, LpHeading, LpReveal, LpSection } from "./lp-ui";
import { CardCarousel } from "./university-lp-variants";
import { DypLearnersCarousel } from "./dyp-learners-carousel";
import { dypGoogleSans, dypPoppins } from "./dyp-fonts";
import { ACCENT } from "./university-lp-accents";
import type { UniLpConfig, UniProgram } from "./university-lp-types";
import { SHOOLINI_IMG } from "./shoolini-online-data";

// Extra sections for /lp/smu-online, /lp/muj-online, /lp/dypatil-online and /lp/shoolini-online, taken from
// each university's own site (text as published there). Server components: no client JS of their own; the
// carousel and Apply buttons are the same client components the programme section already loads.
// Images: our CDN (LP_IMG). The Manipal sites refuse server-side image fetches, so their images are not hotlinked.

/** Page theme per university (colour variables in app/globals.css) */
export const UNI_THEME_CLASS: Partial<Record<UniLpConfig["key"], string>> = {
  smu: "lp-theme-manipal",
  muj: "lp-theme-manipal",
  dypatil: "lp-theme-dypatil",
  shoolini: "lp-theme-shoolini",
};

const NAVY = "#074a76";

/** Section images on the Bunny CDN: one folder per university (LPs/smu, LPs/muj, LPs/dypatil, LPs/shoolini) */
const LP_IMG = "https://ecampus-admin-ui.b-cdn.net/LPs";

/* ═════════════════ SMU: "Heritage of SMU, now online" ═════════════════ */

const SMU_HERITAGE: { title: string; text: string; image: string }[] = [
  { title: "Quality education", text: "Access UGC-entitled online degrees from a NAAC A+ accredited university.", image: "quality-education" },
  { title: "27 years of academic legacy", text: "Online degree programs from a reputed university with a distinguished academic legacy spanning almost three decades.", image: "27-years-of-academic-legacy" },
  { title: "Vast alumni network", text: "Interact with peers, professionals and domain experts to build valuable industry connections. Become a part of Sikkim Manipal University’s alumni network.", image: "vast-alumni-network" },
  { title: "Experienced faculty", text: "Opportunity to interact with industry experts and seasoned faculty with wide range of experiences and receive their invaluable mentorship.", image: "experienced-faculty" },
  { title: "Comprehensive curriculum", text: "Learn from a structured and comprehensive curriculum that will take you through the key subjects and facets of your chosen domain.", image: "comprehensive-curriculum" },
  { title: "Attractive scholarships", text: "Get access to exclusive scholarships for defense personnel, differently abled people & learners from Sikkim & other North-eastern regions of India.", image: "attractive-scholarships" },
];

/** Slider of cards as on smu.onlinemanipal.com: photo, navy title bar, centred text; arrows & dots below */
export function SmuHeritage() {
  return (
    <LpSection tone="muted">
      <LpHeading
        heading="Heritage of SMU, *now online*"
        description="Almost three decades of academic legacy, now in flexible UGC-entitled online degrees."
        descriptionClassName="text-[clamp(13px,3.2vw,15px)]"
      />
      <LpReveal>
        <CardCarousel label="Heritage of SMU" accent={ACCENT.smu} arrowsBelow>
          {SMU_HERITAGE.map((h) => (
            <article
              key={h.title}
              className="group flex w-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_3px_13px_rgba(0,0,0,0.16)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-16px_rgba(7,74,118,0.5)]"
            >
              <div className="relative aspect-[2/1] overflow-hidden bg-slate-100">
                <Image
                  src={`${LP_IMG}/smu/${h.image}.webp`}
                  alt={h.title}
                  fill
                  sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 370px"
                  quality={75}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="relative px-5 py-[18px] text-center" style={{ backgroundColor: NAVY }}>
                <h3 className="text-[19px] font-bold leading-[1.25] text-white sm:text-[21px]">{h.title}</h3>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#f78d2d] transition-transform duration-500 group-hover:scale-x-100" />
              </div>
              <p className="flex-1 px-6 pb-7 pt-5 text-center text-[15px] leading-[1.45] text-black sm:text-[16px]">{h.text}</p>
            </article>
          ))}
        </CardCarousel>
      </LpReveal>
    </LpSection>
  );
}

/* ═════════════════ SMU: "Message from the Vice Chancellor" ═════════════════ */

/**
 * As on smu.onlinemanipal.com: white background, message on the left over a faint navy quote mark,
 * name and designation in navy; the photo on the right in a white card with a soft shadow.
 * Phones: photo on top, text centred.
 */
export function SmuVcMessage() {
  return (
    <LpSection>
      <LpHeading heading="Message from the *Vice Chancellor*" mobileHeading="*Vice Chancellor’s* Message" className="sm:mb-6" />
      <LpReveal>
        <div className="mx-auto flex max-w-[960px] flex-col-reverse items-center lg:flex-row lg:items-stretch">
          <div className="relative w-full px-2 pb-2 pt-5 text-center sm:px-6 lg:basis-[70%] lg:py-[46px] lg:pl-[65px] lg:pr-9 lg:text-left">
            <SmuQuoteMark className="absolute left-[3%] top-3 w-[64px] text-[#074a76] opacity-[0.09] sm:w-[90px] lg:left-0 lg:top-5 lg:w-[137px]" />
            <p className="relative text-[15px] leading-[24px] text-black sm:text-[16px]">
              Sikkim Manipal University, we see online education as an opportunity to make quality higher education more accessible, relevant,
              and impactful. Our commitment is to deliver academically robust, industry-aligned programs that empower learners to build
              meaningful careers and adapt to an evolving professional landscape. By combining academic excellence with the flexibility of
              online learning, we aim to create an educational experience that enables every learner to realize their potential and contribute
              confidently to the future.
            </p>
            <p className="relative mt-5 text-[16px] font-bold lg:mt-[41px]" style={{ color: NAVY }}>Dr. Muralidhar V. Pai</p>
            <p className="relative text-[15px]" style={{ color: NAVY }}>Vice Chancellor, Sikkim Manipal University</p>
          </div>
          {/* Transparent cut-out photo, no box: it stands on a soft arch with a thin orange outline */}
          <div className="w-full max-w-[230px] sm:max-w-[260px] lg:max-w-[290px] lg:basis-[31%] lg:self-end">
            <div className="group relative isolate">
              <span aria-hidden className="absolute inset-x-[4%] bottom-0 top-[14%] -z-10 rounded-t-full bg-gradient-to-b from-[#e3eef7] via-[#eef5fa] to-[#f8fbfd]" />
              <span
                aria-hidden
                className="absolute inset-x-[4%] bottom-0 top-[14%] -z-10 translate-x-3 -translate-y-3 rounded-t-full border-2 border-[#f78d2d]/50 transition-transform duration-500 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] group-hover:translate-x-2 group-hover:-translate-y-2"
              />
              <Image
                src={`${LP_IMG}/smu/vc.webp`}
                alt="Dr. Muralidhar V. Pai, Vice Chancellor, Sikkim Manipal University"
                width={560}
                height={624}
                sizes="(max-width: 640px) 230px, (max-width: 1024px) 260px, 290px"
                quality={75}
                className="relative h-auto w-full drop-shadow-[0_14px_18px_rgba(7,74,118,0.18)]"
              />
              <span aria-hidden className="absolute inset-x-[4%] bottom-0 h-[3px] rounded-full bg-gradient-to-r from-[#074a76] to-[#f78d2d]" />
            </div>
          </div>
        </div>
      </LpReveal>
    </LpSection>
  );
}

/* ═════════════════ MUJ: "Learner Experience" ═════════════════ */

const MUJ_LEARNERS: { name: string; course: string; image: string; text: string }[] = [
  { name: "Revathi Murugan", course: "Online MBA", image: "revathi-murugan", text: "After taking a career break for over a year, I wanted to upskill myself to get a better job. I’m glad I chose to pursue my online MBA through Online Manipal, as the degree is equivalent to a regular on-campus degree. Flexible classes have allowed me to manage my work and academics." },
  { name: "Vishnu J", course: "Online BCA", image: "vishnu", text: "I couldn’t complete my degree in the on-campus mode, so I chose MUJ to pursue my online BCA degree due to flexible learning. With close to 10 years of work experience, I hope to build my professional network through this program." },
  { name: "Menka Sharma", course: "Online MCA", image: "menka-sharma", text: "I always wanted to pursue my higher education dream without quitting my job, and MUJ has made it possible for me through their online degrees. My online MCA degree has given me wings to fly and chase my career aspirations." },
  { name: "Rohan Kaywal", course: "Online BBA", image: "rohan", text: "I wanted to specialize in marketing, which is why I decided to start by pursuing an online BBA. As a working professional, an online degree was the best choice for me. The faculty at MUJ are experienced & guide us well and the student portal is user-friendly." },
  { name: "Madona Khanna", course: "Online BCA", image: "madona", text: "I was able to pursue my dream online BCA degree through Manipal University Jaipur’s scholarship. With the online degree program from MUJ, attending online classes and lectures on weekends has made it easier to manage my work and other household responsibilities along with my studies." },
  { name: "Sabin Lamichchane", course: "Online MBA", image: "sabin-lamichchane", text: "As a working professional, I wanted to enhance my domain knowledge and move to managerial roles. I found Manipal University Jaipur’s online MBA program as the right opportunity to climb up my career ladder. The program has helped me build new skills required to thrive in the industry." },
  { name: "Vishal Purty", course: "Online BBA", image: "vishal-purti", text: "Working as a business associate in a bank and with 10 years of work experience, I want to improve my skills in marketing and sales. An online BBA degree was the best choice considering the flexible learning opportunities that Online Manipal offers. The curriculum of the online BBA program is very good and the mentorship we receive from course coordinators is excellent." },
  { name: "Botsa Anitha", course: "Online MBA", image: "botsa-anitha", text: "After being married off, I couldn’t fulfill my dream of continuing my studies. With a bachelor’s degree in hand and one and a half years of experience in accounts, I chose to pursue an online MBA degree from the comfort of my home. With Online Manipal, I’m able to study at my own pace and convenience. So, I’m easily able to balance my academics and personal commitments." },
];

export function MujLearnerExperience() {
  return (
    <LpSection tone="muted">
      <LpHeading
        heading="Learner *Experience*"
        description="Hear from learners pursuing their online degrees from Manipal University Jaipur."
        descriptionClassName="text-[clamp(13px,3.2vw,15px)]"
      />
      <LpReveal>
        <CardCarousel label="MUJ Online learner stories" accent={ACCENT.muj} arrowsBelow>
          {MUJ_LEARNERS.map((l) => (
            // mt: room for the photo that sits over the card's top edge (inside the scroll track, so it isn't clipped)
            <article
              key={l.name}
              className="relative mt-14 flex w-full flex-col items-center rounded-2xl border border-slate-300/80 bg-white px-6 pb-7 pt-16 text-center shadow-[0_6px_0_0_rgba(148,148,148,0.19)] transition duration-300 hover:-translate-y-1 hover:border-[#074a76]/40"
            >
              <div className="absolute -top-12 left-1/2 h-[104px] w-[110px] -translate-x-1/2 overflow-hidden rounded-xl bg-slate-100 shadow-[0_10px_22px_-12px_rgba(7,74,118,0.6)] ring-4 ring-white">
                <Image src={`${LP_IMG}/muj/${l.image}.webp`} alt={l.name} fill sizes="110px" quality={75} className="object-cover" />
              </div>
              <p className="text-[16px] font-bold text-slate-900">{l.name}</p>
              <p className="mt-1 inline-flex rounded-full bg-amber-50 px-3 py-0.5 text-[12.5px] font-bold text-amber-800 ring-1 ring-inset ring-amber-200">{l.course}</p>
              <div className="relative mt-4 w-full px-7">
                {/* yellow opening and navy closing quote, as on muj.onlinemanipal.com */}
                <MujQuoteOpen className="absolute -left-1 top-0 h-[18px] w-[26px] text-[#f4ae2a]" />
                <p className="text-[14px] leading-relaxed text-slate-700">{l.text}</p>
                <MujQuoteClose className="absolute -bottom-2 -right-1 h-[18px] w-[26px] text-[#c9cef5]" />
              </div>
            </article>
          ))}
        </CardCarousel>
      </LpReveal>
    </LpSection>
  );
}

/* ═════════════════ D. Y. Patil: "Learn Beyond the Degree" ═════════════════ */

const DYP_BEYOND: { title: string; text: string; points: string[]; image: string }[] = [
  {
    title: "Build Skills That Matter",
    text: "Gain practical, career-relevant skills designed for today’s workplace.",
    points: ["Gain digital and AI-enabled learning", "Build digital, analytical & business skills", "Industry-relevant curriculum", "Projects, case studies & capstones"],
    image: "skills",
  },
  {
    title: "Learn From Industry Experts",
    text: "Gain hands-on skills from professionals solving real-world challenges.",
    points: ["Attend live industry masterclasses", "Learn through real business challenges", "Gain practical insights from domain experts", "Build career readiness alongside your degree"],
    image: "experts",
  },
];

/** Wide photo on phones / tablets, tall one beside the text on desktop (only the one shown is downloaded) */
function DypPicture({ name, alt }: { name: string; alt: string }) {
  const common = { alt, quality: 75 };
  const { props: { srcSet: desktop } } = getImageProps({ ...common, src: `${LP_IMG}/dypatil/${name}-desktop.webp`, width: 341, height: 495, sizes: "240px" });
  const { props: mobile } = getImageProps({ ...common, src: `${LP_IMG}/dypatil/${name}-mobile.webp`, width: 709, height: 341, sizes: "(max-width: 640px) 92vw, 600px" });
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktop} sizes="240px" />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- art-directed <picture>; alt is in the spread props */}
      <img {...mobile} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
    </picture>
  );
}

export function DypLearnBeyond() {
  return (
    <LpSection>
      <LpHeading
        heading="Learn Beyond *the Degree*"
        description="Career-ready skills and industry exposure alongside your online degree."
        descriptionClassName="text-[clamp(13px,3.2vw,15px)]"
      />
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2 lg:gap-8">
        {DYP_BEYOND.map((b, i) => (
          <LpReveal key={b.title} delay={i * 0.08} className="flex">
            <article className="group flex w-full flex-col overflow-hidden rounded-2xl bg-[#fff3f6] ring-1 ring-inset ring-[#f2e0e3] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_38px_-24px_rgba(159,28,52,0.55)] lg:flex-row lg:rounded-3xl">
              <div className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-2xl shadow-[0_2px_14px_rgba(0,0,0,0.2)] sm:h-[230px] lg:h-auto lg:min-h-[300px] lg:w-[210px] lg:rounded-3xl xl:w-[240px]">
                <DypPicture name={b.image} alt={b.title} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3 p-5 sm:p-6">
                <div>
                  <h3 className="text-[18px] font-bold leading-snug text-[#9f1c34] sm:text-[21px]">{b.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-black/80 sm:text-[15px]">{b.text}</p>
                </div>
                <span aria-hidden className="h-px w-full bg-black/10" />
                <ul className="flex flex-col gap-2.5">
                  {b.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[14px] font-medium text-slate-900 sm:text-[15px]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9f1c34] text-white">
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </LpReveal>
        ))}
      </div>
      <div className="mt-7 flex justify-center sm:mt-9">
        <ApplyNowButton className="group inline-flex h-12 items-center gap-2 rounded-xl bg-[#9f1c34] px-8 text-[15px] font-bold text-white shadow-[0_12px_26px_-12px_rgba(159,28,52,0.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#84172b]">
          Apply Now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </ApplyNowButton>
      </div>
    </LpSection>
  );
}

/* ═════════════════ Shoolini: "JEETO CAREER KI RACE" & recruiters ═════════════════ */

/** shoolini.online heading style: heavy uppercase type in its red → pink gradient */
const SHOOLINI_GRADIENT_TEXT = "bg-gradient-to-r from-[#fd1d1d] to-[#ff50fb] bg-clip-text text-transparent";

export function ShooliniPayAfterPlacement() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-white">
      <span aria-hidden className="absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#ff50fb]/10 blur-3xl" />
      <span aria-hidden className="absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-[#fd1d1d]/10 blur-3xl" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 py-8 font-sans sm:px-6 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-8">
        <LpReveal className="order-last lg:order-first">
          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[400px] lg:max-w-[460px]">
            <span aria-hidden className="absolute inset-x-[8%] bottom-[4%] top-[14%] -z-10 rounded-[40%] bg-gradient-to-br from-[#fd1d1d]/15 to-[#ff50fb]/20" />
            <Image
              src={`${LP_IMG}/shoolini/shoolini.webp`}
              alt="Shoolini University online learners"
              width={594}
              height={664}
              sizes="(max-width: 640px) 260px, (max-width: 1024px) 400px, 460px"
              quality={75}
              className="h-auto w-full"
            />
          </div>
        </LpReveal>

        <LpReveal delay={0.06} className="min-w-0">
          <h2 className={`text-[clamp(30px,8vw,40px)] font-black uppercase leading-[0.95] tracking-tight sm:text-[52px] ${SHOOLINI_GRADIENT_TEXT}`}>
            Jeeto Career Ki Race
          </h2>
          <p className="mt-3 text-[17px] font-bold leading-snug text-[#111111] sm:mt-4 sm:text-[21px]">
            with India’s 1<sup>st</sup> Pay-After-Placement Options For Online Degrees
          </p>
          <p className="mt-4 text-[14.5px] leading-relaxed text-slate-700 sm:text-[16px]">
            Shoolini University is a leader in outcome based higher education. Our online degree programs are designed to secure your
            future, first, and give your career a winning edge, be it through a{" "}
            <strong className="font-bold text-[#111111]">great placement or selection in a leading international university.</strong> You pay
            balance amount once the outcome is achieved.
          </p>

          {/* "Here's how it works": 85 / 15 split */}
          <div className="mt-6 rounded-2xl border border-[#111111] bg-white p-5 shadow-[6px_6px_0_0_#111111] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[17px] font-extrabold text-[#111111] sm:text-[19px]">Here’s how it works</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#fd1d1d] to-[#ff50fb] px-3 py-1 text-[12px] font-bold text-white shadow-[0_6px_14px_-6px_rgba(253,29,29,0.7)]">
                <ShooliniPlacedIcon className="h-4 w-4" /> Pay-After-Placement
              </span>
            </div>
            <p className="mt-2 text-[14.5px] text-slate-700 sm:text-[15px]">Pay 85% upfront and remaining 15% after placement.</p>
            <div className="mt-4 flex h-11 overflow-hidden rounded-xl text-[12.5px] font-extrabold sm:text-[13.5px]" aria-hidden>
              <span className="flex w-[85%] items-center justify-center bg-[#111111] text-white">85% Upfront</span>
              <span className="flex w-[15%] min-w-[104px] items-center justify-center bg-gradient-to-r from-[#fd1d1d] to-[#ff50fb] px-1.5 text-center leading-tight text-white">
                15% After Placement
              </span>
            </div>
          </div>

          <ApplyNowButton className="group mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-[#fd1d1d] to-[#ff50fb] px-8 text-[15px] font-bold text-white shadow-[0_14px_28px_-12px_rgba(253,29,29,0.75)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105">
            Apply Now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </ApplyNowButton>
        </LpReveal>
      </div>
    </section>
  );
}

const SHOOLINI_RECRUITERS: { name: string; file: string }[] = [
  { name: "Biocon", file: "bio.webp" },
  { name: "cure.fit", file: "cure.png" },
  { name: "Decathlon", file: "decathlon.png" },
  { name: "Ericsson", file: "ericsson.png" },
  { name: "Hindustan Unilever", file: "hind.webp" },
  { name: "ICICI Bank", file: "ici.png" },
  { name: "Nestlé", file: "l1.webp" },
  { name: "LG", file: "lg.png" },
  { name: "L&T", file: "lt.png" },
  { name: "OneScore", file: "one.png" },
  { name: "Orange Business Services", file: "orange.png" },
  { name: "Zydus", file: "zydu.png" },
];

export function ShooliniRecruiters() {
  return (
    <LpSection>
      <LpReveal className="mx-auto mb-6 max-w-4xl text-center sm:mb-9">
        <h2 className={`text-balance text-[clamp(22px,5.6vw,28px)] font-black uppercase leading-[1.05] tracking-tight sm:text-[38px] ${SHOOLINI_GRADIENT_TEXT}`}>
          Shoolini Graduates Are Placed in India’s Top Companies
        </h2>
      </LpReveal>
      <LogoMarquee logos={SHOOLINI_RECRUITERS.map((r) => ({ name: r.name, logo: `${LP_IMG}/shoolini/${r.file}` }))} speed={36} uniform />
    </LpSection>
  );
}

/* ═════════════ Shoolini: "THINK LEARNING" + Master's / Bachelor's grids, as on shoolini.online ═════════════ */
// Server-rendered: only the Apply buttons hydrate. Every image is served from /public/lp/shoolini.

/** shoolini.online's red → pink gradient */
const SHOOLINI_GRADIENT = "bg-gradient-to-r from-[#fd1d1d] to-[#ff50fb]";
/** shoolini.online's section background: blush on the left fading to white by the middle */
const SHOOLINI_SECTION_BG = "bg-[linear-gradient(90deg,#fbefef_0%,#ffffff_50%)]";
/** "THINK LEARNING" / "THINK RANKINGS" heading */
const SHOOLINI_THINK_HEADING = `text-[28px] font-black uppercase leading-[1.05] tracking-tight sm:text-[36px] lg:text-[42px] ${SHOOLINI_GRADIENT_TEXT}`;
/** Highlighted words in the rankings copy */
const SHOOLINI_RED = "text-[#fb2029]";

/** "Here's what you can expect from our online programs" (icons from shoolini.online) */
const SHOOLINI_EXPECT: { label: string; icon: string; w: number; h: number }[] = [
  { label: "Career Focused Learning", icon: "icon-6.png", w: 33, h: 49 },
  { label: "Top Faculty & Mentors", icon: "icon-5.png", w: 51, h: 45 },
  { label: "Best Learning Platform", icon: "icon-4.png", w: 44, h: 33 },
  { label: "Global Opportunities", icon: "icon-7.png", w: 39, h: 41 },
];

/** "MASTER'S DEGREE" / "BACHELOR'S DEGREE" bar: white type on the gradient, with the site's drop shadow */
function ShooliniDegreeBar({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className={`mb-6 px-4 py-1.5 text-center text-[18px] font-extrabold uppercase tracking-wide text-white shadow-[2px_7px_5px_rgba(0,0,0,0.3),0_-4px_10px_rgba(255,255,255,0.3)] sm:mb-8 sm:text-[26px] ${SHOOLINI_GRADIENT}`}
    >
      {children}
    </h3>
  );
}

/** One course card: banner, title, duration and description. The whole card opens the Apply form. */
function ShooliniCourseCard({ p, index, universityName }: { p: UniProgram; index: number; universityName: string }) {
  const title = p.siteTitle ?? `${p.code} (${p.degreeName ?? `${p.degreeOf} ${p.title}`})`;
  return (
    <LpReveal delay={(index % 3) * 0.07} distance={10} className="h-full">
      <ApplyNowButton className="group flex h-full w-full flex-col overflow-hidden bg-white text-left shadow-[0_0_20px_#ddd] outline-none transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_-14px_rgba(253,29,29,0.4)] focus-visible:ring-2 focus-visible:ring-[#fd1d1d]/60">
        <span className="relative block aspect-[1183/424] w-full overflow-hidden bg-[#e8574a]">
          <Image
            src={p.cardImage ?? p.image}
            alt={`${title}, ${universityName}`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
            quality={75}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          {p.tag && (
            <span className={`absolute right-0 top-3 rounded-l-md py-1 pl-2.5 pr-3 text-[10.5px] font-black uppercase tracking-wide text-white shadow-md ${SHOOLINI_GRADIENT}`}>
              {p.tag}
            </span>
          )}
        </span>
        <span className="flex flex-1 flex-col p-4">
          <span className="block text-[16px] font-bold leading-snug text-[#333] transition-colors duration-200 group-hover:text-[#e03a3c]">{title}</span>
          <span className="my-2.5 flex items-center gap-1.5 text-[13px] text-[#262250]">
            <Image src={`${SHOOLINI_IMG}/timecount.png`} alt="" width={16} height={23} unoptimized className="h-4 w-auto" />
            {p.duration}
          </span>
          {p.blurb && <span className="block text-[14.5px] leading-relaxed text-[#212529]">{p.blurb}</span>}
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13.5px] font-bold text-[#e03a3c]">
            Apply Now <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </span>
      </ApplyNowButton>
    </LpReveal>
  );
}

/**
 * Laid out as on shoolini.online (no carousel): the "THINK LEARNING / CHOOSE YOUR ONLINE DEGREE PROGRAM" intro with its
 * four promises and the learner photo on the right, then a "MASTER'S DEGREE" bar over a three-column grid and a
 * "BACHELOR'S DEGREE" bar over another.
 */
export function ShooliniPrograms({ uni }: { uni: UniLpConfig }) {
  const groups = [
    { label: "Master’s Degree", list: uni.programs.filter((p) => p.level === "pg") },
    { label: "Bachelor’s Degree", list: uni.programs.filter((p) => p.level === "ug") },
  ].filter((g) => g.list.length > 0);

  return (
    <section className={`relative w-full ${SHOOLINI_SECTION_BG}`}>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 font-sans sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 grid items-center gap-6 sm:mb-10 md:grid-cols-[1.1fr_0.9fr]">
          <LpReveal>
            <h2 className={SHOOLINI_THINK_HEADING}>Think Learning</h2>
            <p className="mt-2 text-[16px] font-extrabold uppercase tracking-wide text-[#111111] sm:text-[20px]">Choose Your Online Degree Program</p>
            <p className="mt-4 text-[14.5px] text-[#212529] sm:mt-6 sm:text-[15.5px]">Here’s what you can expect from our online programs</p>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
              {SHOOLINI_EXPECT.map((item) => (
                <li key={item.label} className="flex items-center gap-2.5 py-2 text-[14px] font-bold uppercase text-black sm:py-3 sm:text-[15.5px]">
                  <span className="flex w-8 shrink-0 justify-center">
                    <Image src={`${SHOOLINI_IMG}/${item.icon}`} alt="" width={item.w} height={item.h} unoptimized className="h-auto max-h-8 w-auto max-w-8" />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </LpReveal>
          {/* Learner photo, as on the right of shoolini.online's section (tablets & up; not downloaded on phones) */}
          <LpReveal delay={0.08} className="hidden md:block">
            <Image
              src={`${SHOOLINI_IMG}/learning-girl.webp`}
              alt="Student attending an online class on her laptop"
              width={748}
              height={501}
              sizes="(max-width: 1024px) 40vw, 480px"
              quality={75}
              className="ml-auto h-auto w-full max-w-[480px]"
            />
          </LpReveal>
        </div>

        {groups.map((g, gi) => (
          <div key={g.label} className={gi > 0 ? "mt-10 sm:mt-12" : undefined}>
            <LpReveal>
              <ShooliniDegreeBar>{g.label}</ShooliniDegreeBar>
            </LpReveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {g.list.map((p, i) => (
                <ShooliniCourseCard key={p.id} p={p} index={i} universityName={uni.fullName} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═════════════ Shoolini: "THINK RANKINGS & ACCREDITATIONS", as on shoolini.online ═════════════ */

/** Left column: badge above its caption */
const SHOOLINI_RANK_STACK: { src: string; alt: string; w: number; h: number; width: string; caption: React.ReactNode }[] = [
  {
    src: "naac.jpg", alt: "NAAC Grade A+", w: 300, h: 100, width: "w-[150px]",
    caption: (<><span className={SHOOLINI_RED}>NAAC 2024</span><br />Accredited A+</>),
  },
  {
    src: "the-impact.png", alt: "THE Impact Rankings", w: 190, h: 57, width: "w-[132px]",
    caption: (<><span className={SHOOLINI_RED}>TOP 200</span> UNIVERSITIES<br />IN THE WORLD</>),
  },
  {
    src: "qs-world.webp", alt: "QS World University Rankings", w: 233, h: 65, width: "w-[132px]",
    caption: (<><span className={SHOOLINI_RED}>#1</span> IN INDIA <span className={SHOOLINI_RED}>#6</span> IN ASIA<br /><small className="text-[12px] text-[#575757]">IN CITATIONS PER PAPER</small></>),
  },
  {
    src: "qs-igauge.webp", alt: "QS I-GAUGE Indian Education Ratings", w: 751, h: 332, width: "w-[126px]",
    caption: (<><span className={SHOOLINI_RED}>DIAMOND</span> RATED<br />UNIVERSITY</>),
  },
];

/** Right column: badge beside its caption */
const SHOOLINI_RANK_ROWS: typeof SHOOLINI_RANK_STACK = [
  {
    src: "the-world.png", alt: "THE World University Rankings", w: 482, h: 209, width: "w-[112px]",
    caption: (<><span className={SHOOLINI_RED}>#2</span> IN INDIA<br /><small className="text-[12px] text-[#575757]">IN ENGINEERING</small></>),
  },
  {
    src: "india-today.png", alt: "India Today", w: 300, h: 136, width: "w-[120px]",
    caption: (<><span className={SHOOLINI_RED}>#3</span> IN INDIA<br /><small className="text-[12px] text-[#575757]">PATENTS FILED</small></>),
  },
  {
    src: "ugc.webp", alt: "University Grants Commission", w: 339, h: 371, width: "w-[120px]",
    caption: (<><span className={SHOOLINI_RED}>UGC</span><br />ENTITLED<br />DEGREE</>),
  },
];

const SHOOLINI_RANK_TEXT = "text-[16px] font-bold leading-[1.25] text-[#333] sm:text-[18px]";

export function ShooliniRankings() {
  return (
    <section className={`relative w-full ${SHOOLINI_SECTION_BG}`}>
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-10 font-sans sm:px-6 sm:py-14 md:grid-cols-2 md:gap-10 lg:px-8">
        <LpReveal className="text-center md:text-left">
          <h2 className={SHOOLINI_THINK_HEADING}>
            Think Rankings
            <br />
            &amp; Accreditations
          </h2>
          <p className="mt-4 text-[15px] font-extrabold uppercase tracking-wide text-[#111111] sm:text-[19px]">Choose a Top-Ranked University</p>
        </LpReveal>

        <LpReveal delay={0.08} className="mx-auto grid w-full max-w-md grid-cols-1 gap-8 min-[420px]:grid-cols-2 md:max-w-none">
          <ul className="space-y-5">
            {SHOOLINI_RANK_STACK.map((r) => (
              <li key={r.src} className="text-center md:text-left">
                <Image src={`${SHOOLINI_IMG}/${r.src}`} alt={r.alt} width={r.w} height={r.h} sizes="150px" quality={75} className={`mx-auto h-auto md:mx-0 ${r.width}`} />
                <p className={`mt-2 ${SHOOLINI_RANK_TEXT}`}>{r.caption}</p>
              </li>
            ))}
          </ul>
          <ul className="space-y-6">
            {SHOOLINI_RANK_ROWS.map((r) => (
              // Phones & tablets: badge above its caption, centred; desktop: badge beside it, as on shoolini.online
              <li key={r.src} className="flex flex-col items-center gap-2 text-center md:flex-row md:gap-4 md:text-left">
                <span className="flex w-[120px] shrink-0 justify-center">
                  <Image src={`${SHOOLINI_IMG}/${r.src}`} alt={r.alt} width={r.w} height={r.h} sizes="120px" quality={75} className={`h-auto ${r.width}`} />
                </span>
                <p className={SHOOLINI_RANK_TEXT}>{r.caption}</p>
              </li>
            ))}
          </ul>
        </LpReveal>
      </div>
    </section>
  );
}

/* ═════════════ D. Y. Patil: "See What Our Learners Say" & "Ready to Begin? Here’s How." (dypatiledu.com/home-lp) ═════════════ */

/** Images for these two sections (Bunny CDN, LPs/dypatil), resized to the size they're shown at and re-encoded as WebP */
const DYP_IMG = `${LP_IMG}/dypatil`;

/** dypatiledu.com's card tint: maroon → near-black at 10% over white */
const DYP_TINT = "bg-[linear-gradient(180deg,rgba(131,1,20,0.1)_0%,rgba(29,0,4,0.1)_100%)]";

const DYP_LEARNERS: { name: string; image: string; quote: string }[] = [
  { name: "Aniruddha Pawar", image: "aniruddha", quote: "The flexibility of weekend classes allows me to upskill for managerial opportunities without affecting my work." },
  { name: "Muskan", image: "muskan", quote: "For anyone balancing work or other commitments, the flexible learning experience at DY Patil has been a huge advantage." },
  { name: "Swapnil", image: "swapnil", quote: "The seamless online learning experience and affordable fee structure made it possible for me to return to academics after 13 years" },
];

/** Opening quote mark (inline: no extra request) */
function DypQuoteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path transform="rotate(180 12 12)" d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
    </svg>
  );
}

/** Wide crop on phones (photo above the quote), tall portrait beside the quote from 640px: only the one shown is downloaded */
function DypLearnerPhoto({ image, name }: { image: string; name: string }) {
  const common = { alt: `${name}, D. Y. Patil University Online learner`, quality: 75 };
  const { props: { srcSet: desktop } } = getImageProps({ ...common, src: `${DYP_IMG}/learner-${image}-desktop.webp`, width: 560, height: 816, sizes: "(min-width: 1024px) 280px, 240px" });
  const { props: mobile } = getImageProps({ ...common, src: `${DYP_IMG}/learner-${image}-mobile.webp`, width: 560, height: 380, sizes: "280px" });
  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={desktop} sizes="(min-width: 1024px) 280px, 240px" />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- art-directed <picture>; alt is in the spread props */}
      <img {...mobile} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full select-none object-cover" />
    </picture>
  );
}

export function DypLearners() {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 font-sans sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <LpReveal>
          <h2 className={`mb-6 text-center text-[28px] font-semibold tracking-[-0.015em] text-black antialiased sm:mb-10 sm:text-[36px] lg:mb-14 ${dypPoppins.className}`}>See What Our Learners Say</h2>
        </LpReveal>
        <LpReveal>
          <DypLearnersCarousel label="D. Y. Patil University Online learner stories">
            {DYP_LEARNERS.map((l) => (
              // Phones: photo on top, quote below (280 × 400). From 640px: quote panel with the portrait overlapping its right edge.
              <article key={l.name} className="flex h-[400px] w-[280px] shrink-0 snap-start flex-col-reverse sm:h-auto sm:w-auto sm:flex-row sm:items-start">
                <div
                  className={`relative z-[1] flex min-h-0 flex-1 flex-col items-start gap-3.5 rounded-b-[20px] p-3.5 sm:h-[340px] sm:w-[240px] sm:flex-none sm:gap-5 sm:rounded-[20px] sm:py-5 sm:pl-5 sm:pr-[50px] sm:-mr-10 lg:h-[408px] lg:w-[300px] lg:pl-[30px] ${DYP_TINT}`}
                >
                  <DypQuoteMark className="h-[26px] w-[26px] shrink-0 text-[#6b7a99] sm:h-[30px] sm:w-[30px] lg:h-10 lg:w-10" />
                  <p className="min-h-0 flex-1 text-[14px] font-semibold leading-[1.49] text-black/80 sm:text-[15px] sm:font-medium sm:leading-normal lg:text-[17px]">{l.quote}</p>
                  <p className="mt-auto w-full text-[15.6px] font-bold tracking-[0.16px] text-[#101112] sm:text-[18px] lg:text-[24px] lg:tracking-[0.24px]">{l.name}</p>
                </div>
                <div className="relative z-[2] h-[190px] w-full shrink-0 overflow-hidden rounded-t-[20px] bg-[#efe7e8] sm:h-[340px] sm:w-[232px] sm:rounded-[25px] sm:border-[0.5px] sm:border-white/40 lg:h-[408px] lg:w-[280px] lg:rounded-[30px]">
                  <DypLearnerPhoto image={l.image} name={l.name} />
                </div>
              </article>
            ))}
          </DypLearnersCarousel>
        </LpReveal>
        <div className="mt-8 flex justify-center sm:mt-12">
          <ApplyNowButton className="group inline-flex h-12 items-center gap-2.5 rounded-lg bg-[#9f1c34] px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(159,28,52,0.55)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#84172b]">
            Apply Now
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] border-white/90">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" strokeWidth={2.5} />
            </span>
          </ApplyNowButton>
        </div>
      </div>
    </section>
  );
}

const DYP_WHO_SHOULD_ENROLL: { title: string; text: string }[] = [
  { title: "Working Professionals", text: "Earn a recognised degree while continuing your career and gaining skills for your next opportunity." },
  { title: "Fresh Graduates", text: "Build specialised knowledge and industry-ready skills to start your career with confidence." },
  { title: "Career Switchers", text: "Gain relevant business or technology skills to transition into a new career path." },
  { title: "Entrepreneurs & Business Owners", text: "Strengthen your business knowledge and decision-making skills while managing your venture." },
];

const DYP_ADMISSION_STEPS: { title: string; text: string }[] = [
  { title: "Submit Application", text: "Complete the online application with your academic and personal details." },
  { title: "Confirm Your Admission", text: "Receive admission confirmation and complete the enrollment process." },
  { title: "Begin Your Journey", text: "Join your cohort and start learning through live and flexible online sessions." },
];

/**
 * "Ready to Begin? Here’s How.": "Who Should Enroll?" on a maroon → black panel, the 3-step admission process beside it,
 * and the photo standing between them on the section's bottom edge (desktop). Phones & tablets: admission first, then the panel.
 * As on dypatiledu.com: Poppins heading, Google Sans text, and no entrance animation (the section is static there).
 */
export function DypReadyToBegin() {
  return (
    <section className={`relative w-full overflow-hidden bg-white antialiased ${dypGoogleSans.className}`}>
      <div className="relative mx-auto w-full max-w-6xl px-6 py-10 sm:py-12 lg:px-8 lg:pb-0 xl:pt-16">
        {/* w-fit: the maroon → black gradient spans the words themselves, not the full row */}
        <h2
          className={`mx-auto mb-6 w-fit max-w-full bg-gradient-to-r from-[#9f1c34] to-black bg-clip-text text-center text-[28px] font-semibold tracking-[-0.015em] text-transparent sm:mb-7 sm:text-[32px] lg:text-[36px] ${dypPoppins.className}`}
        >
          Ready to Begin? Here’s How.
        </h2>

        <div className="relative flex flex-col-reverse gap-6 lg:flex-row lg:gap-0">
          {/* Who Should Enroll? */}
          <div className="relative z-10 flex flex-col gap-8 rounded-[20px] bg-[linear-gradient(135deg,#9f1c34,#000000)] p-4 sm:rounded-[36px] sm:p-7 lg:mb-[23px] lg:w-[460px] lg:shrink-0 lg:gap-[30px] lg:rounded-[44px] lg:p-[30px] xl:w-[538px] xl:gap-9 xl:rounded-[52px] xl:p-[34px]">
            <span className="inline-flex w-fit items-center rounded-[20px] bg-white px-4 py-2 text-[14px] font-semibold leading-[1.4] tracking-[0.14px] text-[#9f1c34] sm:rounded-[30px] sm:px-5 sm:py-2.5 sm:text-[16px]">
              Who Should Enroll?
            </span>
            <ul className="flex flex-col gap-8 sm:gap-6 xl:gap-9">
              {DYP_WHO_SHOULD_ENROLL.map((w, i) => (
                // Desktop: lines below the first stay narrower, clear of the photo that overlaps the panel's right edge
                <li key={w.title} className={`flex flex-col gap-1.5 ${i === 0 ? "lg:max-w-[400px] xl:max-w-[470px]" : "lg:max-w-[317px] xl:max-w-[370px]"}`}>
                  <span className="text-[16px] font-semibold leading-[1.4] tracking-[0.16px] text-white lg:text-[15px] xl:text-[16px]">{w.title}</span>
                  <span className="text-[14px] font-semibold leading-[1.4] tracking-[0.14px] text-white/70 lg:text-[13px] xl:text-[15px]">{w.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Admission Process */}
          <div className="relative z-10 flex min-w-0 flex-col lg:ml-auto">
            <span className="mb-4 inline-flex w-fit items-center rounded-[14px] bg-[#9f1c34] px-4 py-2 text-[14px] font-semibold leading-[1.4] tracking-[0.14px] text-white sm:mb-6 sm:rounded-[30px] sm:px-5 sm:py-2.5 sm:text-[16px]">
              Admission Process
            </span>
            <ol className="flex flex-col">
              {DYP_ADMISSION_STEPS.map((step, i) => {
                const last = i === DYP_ADMISSION_STEPS.length - 1;
                return (
                  <li key={step.title} className="flex items-stretch">
                    <div className="flex shrink-0 flex-col items-center">
                      <span className="flex h-[60px] w-[60px] items-center justify-center bg-[linear-gradient(90deg,#9f1c34,#000000)] text-[22px] font-semibold text-white sm:text-[25px] xl:h-[68px] xl:w-[69px] xl:text-[28px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {!last && <span aria-hidden className="min-h-[50px] w-[1.5px] flex-1 bg-[#c5c5c5] sm:min-h-[66px] xl:min-h-[73px]" />}
                    </div>
                    <div className={`ml-4 flex min-w-0 flex-col gap-2 pt-1 sm:ml-5 sm:gap-[5px] lg:w-[280px] xl:w-[320px] xl:gap-1.5 ${last ? "" : "pb-2"}`}>
                      <span className={`text-[16px] font-semibold leading-[1.4] tracking-[0.16px] lg:text-[14px] xl:text-[16px] ${i === 0 ? "text-[#222222]" : "text-black"}`}>{step.title}</span>
                      <span className="text-[14px] font-semibold leading-[1.4] tracking-[0.14px] text-black/70 lg:text-[13px] xl:text-[15px]">{step.text}</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Photo standing on the section's bottom edge, overlapping the panel (desktop only; not downloaded below 1024px) */}
        <div aria-hidden className="pointer-events-none absolute bottom-0 z-[11] hidden lg:left-[331px] lg:block lg:h-[392px] lg:w-[294px] xl:left-[380px] xl:h-[449px] xl:w-[336px]">
          <Image src={`${DYP_IMG}/ready-to-begin.webp`} alt="" fill sizes="(min-width: 1280px) 336px, 294px" quality={75} className="object-cover object-bottom" />
        </div>
      </div>
    </section>
  );
}

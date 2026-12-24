import React from "react";
import Image, { getImageProps } from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { MujQuoteClose, MujQuoteOpen, ShooliniPlacedIcon, SmuQuoteMark } from "./lp-brand-icons";
import { ApplyNowButton } from "@/components/form/apply-now-modal";
import { LogoMarquee, LpHeading, LpReveal, LpSection } from "./lp-ui";
import { CardCarousel } from "./university-lp-variants";
import { ACCENT } from "./university-lp-accents";
import type { UniLpConfig } from "./university-lp-types";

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
              src="https://ecampus-admin-ui.b-cdn.net/LPs/shoolini.webp"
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

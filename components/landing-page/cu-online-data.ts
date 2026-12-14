import { toFeePlans, type UniFeeRow, type UniLpConfig, type UniProgram } from "./university-lp-types";
import { CU_BADGE_LOGO } from "./uni-lp-logos";

// /lp/cu-online — Chandigarh University Online.
// Programmes, fees, eligibility and admission steps: cu.ecampusapp.com.
// Rankings, programme images and accreditation logos: onlinecu.in (official site).

const PROG_IMG = "https://cdn-websites.onlinecu.in/ONLINECU/public_html/assets/webpImages/programs";
const LOGO = "https://cdn-websites.onlinecu.in/ONLINECU/public_html/new-assets/images";

const PROGRAMS: UniProgram[] = [
  // Postgraduate
  { id: "mba", level: "pg", code: "MBA", degreeOf: "Master of", title: "Business Administration", image: `${PROG_IMG}/post-graduate/online-mba.webp`, duration: "2 Years", totalFee: 175125, feeFrom: true, tag: "Most Popular" },
  { id: "mca", level: "pg", code: "MCA", degreeOf: "Master of", title: "Computer Applications", image: `${PROG_IMG}/post-graduate/online-mca.webp`, duration: "2 Years", totalFee: 131250 },
  { id: "msc-ds", level: "pg", code: "M.Sc", degreeOf: "Master of Science in", title: "Data Science", image: `${PROG_IMG}/post-graduate/online-msc-data-science.webp`, duration: "2 Years", totalFee: 110001 },
  { id: "ma-jmc", level: "pg", code: "MA (JMC)", degreeOf: "Master of Arts in", title: "Journalism & Mass Communication", image: `${PROG_IMG}/post-graduate/online-ma-jmc.webp`, duration: "2 Years", totalFee: 108750 },
  { id: "msc-maths", level: "pg", code: "M.Sc", degreeOf: "Master of Science in", title: "Mathematics", image: `${PROG_IMG}/post-graduate/online-msc-mathematics.webp`, duration: "2 Years", totalFee: 79500 },
  { id: "ma-english", level: "pg", code: "MA", degreeOf: "Master of Arts in", title: "English", image: `${PROG_IMG}/post-graduate/online-ma-english.webp`, duration: "2 Years", totalFee: 78750 },
  { id: "ma-economics", level: "pg", code: "MA", degreeOf: "Master of Arts in", title: "Economics", image: `${PROG_IMG}/post-graduate/online-ma-economics.webp`, duration: "2 Years", totalFee: 75000 },
  // Undergraduate
  { id: "bba", level: "ug", code: "BBA", degreeOf: "Bachelor of", title: "Business Administration", image: `${PROG_IMG}/graduate/online-bba.webp`, duration: "3 Years", totalFee: 138749, feeFrom: true },
  { id: "bca", level: "ug", code: "BCA", degreeOf: "Bachelor of", title: "Computer Applications", image: `${PROG_IMG}/graduate/online-bca.webp`, duration: "3 Years", totalFee: 139500, feeFrom: true },
  { id: "ba-jmc", level: "ug", code: "BA (JMC)", degreeOf: "Bachelor of Arts in", title: "Journalism & Mass Communication", image: `${PROG_IMG}/graduate/online-ba-jmc.webp`, duration: "3 Years", totalFee: 131250 },
];

/** "Chandigarh University Online Fees Structure" table on cu.ecampusapp.com (total / per semester, EMI on all) */
const FEES: UniFeeRow[] = [
  { id: "ba-jmc", level: "ug", code: "BA JMC", label: "BA · Journalism & Mass Communication", total: 131250, perSemester: 21875 },
  { id: "bba-harvard", level: "ug", code: "BBA", label: "BBA · With Harvard certification", total: 138749, perSemester: 23125 },
  { id: "bca-harvard", level: "ug", code: "BCA", label: "BCA · With Harvard certification", total: 139500, perSemester: 23250 },
  { id: "bca-3cert", level: "ug", code: "BCA", label: "BCA · With 3 certifications", total: 149999, perSemester: 25000 },
  { id: "bba-2cert", level: "ug", code: "BBA", label: "BBA · With 2 certifications", total: 157500, perSemester: 26250 },
  { id: "bba-ba", level: "ug", code: "BBA", label: "BBA · Business Analytics", total: 165300, perSemester: 27550 },
  { id: "bba-fintech", level: "ug", code: "BBA", label: "BBA · FinTech (Grant Thornton Bharat)", total: 172000, perSemester: 28666 },
  { id: "ma-economics", level: "pg", code: "MA", label: "MA · Economics", total: 75000, perSemester: 18750 },
  { id: "ma-english", level: "pg", code: "MA", label: "MA · English", total: 78750, perSemester: 19688 },
  { id: "msc-maths", level: "pg", code: "M.Sc", label: "M.Sc · Mathematics", total: 79500, perSemester: 19875 },
  { id: "ma-jmc", level: "pg", code: "MA JMC", label: "MA · Journalism & Mass Communication", total: 108750, perSemester: 27188 },
  { id: "msc-ds", level: "pg", code: "M.Sc", label: "M.Sc · Data Science", total: 110001, perSemester: 27500 },
  { id: "mca", level: "pg", code: "MCA", label: "MCA · All specialisations", total: 131250, perSemester: 32813 },
  { id: "mba-harvard", level: "pg", code: "MBA", label: "MBA · With Harvard certification", total: 175125, perSemester: 43781 },
  { id: "mba-fintech", level: "pg", code: "MBA", label: "MBA · FinTech (Grant Thornton Bharat)", total: 185600, perSemester: 46400 },
  { id: "mba-3cert", level: "pg", code: "MBA", label: "MBA · With 3 certifications", total: 190400, perSemester: 47600 },
];

export const CU_LP: UniLpConfig = {
  key: "cu",
  shortName: "CU Online",
  fullName: "Chandigarh University Online",
  location: "Chandigarh University, Mohali",
  // Same logo as the /universities/chandigarh-university-online page (CMS logoUrl)
  badgeLogo: CU_BADGE_LOGO,
  // As on cu.ecampusapp.com
  // Same "points" layout as the GLA / VGU pages; the points use facts shown elsewhere on this page
  about: {
    layout: "points",
    centerIntro: true,
    title: "CU Online",
    paragraphs: [
      "Chandigarh University \u2013 CU Online is a leading Indian institution offering UGC entitled online degree programs designed for working professionals and students seeking flexible, industry-relevant education. The University has been accredited with the prestigious A+ grade by the National Assessment and Accreditation Council (NAAC), reflecting its commitment to academic and professional excellence.",
    ],
    points: [
      "UGC-entitled online degrees from Chandigarh University, a NAAC A+ accredited university.",
      "Youngest and only private university in India to secure an A+ grade in its first NAAC cycle.",
      "Ranked #19 in India by NIRF 2025 and #1 private university in India in QS World 2025.",
      "AI-powered learning with guidance from industry expert mentors.",
      "Placement support including resume building, mock interviews and access to 400+ hiring partners.",
    ],
    image: "https://cu.ecampusapp.com/wp-content/uploads/2026/07/chandigarh-university-page.webp",
    imageAlt: "Chandigarh University campus",
  },
  programs: PROGRAMS,
  programsHeading: "CU Online *UG & PG Programs*",
  programsDescription: "UGC-entitled online degrees from a NAAC A+ accredited university.",
  accreditations: [
    { name: "NAAC A+ Accredited", logo: `${LOGO}/naac-logo-dark.webp` },
    { name: "UGC-DEB Approved", logo: `${LOGO}/ugc-deb-logo-new.webp` },
    { name: "UGC Entitled", logo: `${LOGO}/ugc-entitled-logo.webp` },
    { name: "NIRF 2025: #19 in India", logo: `${LOGO}/nirf-logo.webp` },
    { name: "QS World 2025: #1 Private in India", logo: `${LOGO}/qs-world-logo.webp` },
    { name: "WES Recognised", logo: `${LOGO}/wes-logo.webp` },
    { name: "E-LEAD Certified", logo: `${LOGO}/e-lead-logo.webp` },
    { name: "Harvard Business Publishing", logo: `${LOGO}/harvard-bp-logo.webp` },
  ],
  rankingsDescription: "Ranked by NIRF and QS, and recognised by India's regulators and global education bodies.",
  rankingsFootnote: "UGC-Entitled · NAAC A+ Accredited · WES Recognised",
  feePlans: toFeePlans(FEES, "Chandigarh University, Mohali", "https://cu.ecampusapp.com/"),
  feeHeading: "CU Online *Fee Structure*",
  feeDescription: "Choose a programme to see its total, yearly and semester-wise fee. EMI is available on every programme.",
  eligibility: [
    { programme: "Online BBA", criteria: "10+2 or equivalent in any stream from a recognised Central / State Board." },
    { programme: "Online BCA", criteria: "10+2 or equivalent in any stream from a recognised board, with a minimum of 50% marks in aggregate." },
    { programme: "Online BA (JMC)", criteria: "10+2 or equivalent qualification from a recognised board." },
    { programme: "Online MBA", criteria: "Bachelor's degree in any discipline with a minimum of 50% marks in aggregate (45% for reserved categories)." },
    { programme: "Online MCA", criteria: "BCA / B.Sc (CS/IT) / B.Tech / BE (CS/IT), or any graduate with Mathematics, Business Mathematics, Programming or Statistics at 10+2 or graduation, with 50% aggregate (45% reserved)." },
    { programme: "Online MA (English / JMC)", criteria: "Bachelor's degree in any discipline with a minimum of 50% marks in aggregate (45% for reserved categories)." },
  ],
  eligibilityNote: "Eligibility criteria are subject to change as per university guidelines.",
  admissionSteps: [
    { title: "Register Online", description: "Complete the online registration by providing your basic details." },
    { title: "Submit Documents", description: "Upload the required documents for eligibility verification." },
    { title: "Confirm Your Admission", description: "Complete the fee payment to secure your admission." },
    { title: "Access LMS & Begin Learning", description: "Receive your login credentials and start your online classes." },
  ],
  admissionDescription: "Begin your journey in 4 simple steps. No entrance exam or campus visit required.",
  // Values as on the cu.ecampusapp.com form (CRM naming)
  heroIntro:
    "Explore UGC-entitled online {courses} programmes from NAAC A+ accredited Chandigarh University. Compare courses, fees and eligibility, with free guidance to help you take the next step.",
  formCourses: [
    "BBA",
    "BCA",
    "BA_(Journalism_&_Mass_Communication)",
    "MBA",
    "MCA",
    "MSC_(Data_Science)",
    "MSC_(Mathematics)",
    "MA_(Journalism_&_Mass_Communication)",
    "MA_(English)",
    "MA_(Economics)",
  ],
  highlightsCopy: {
    leadSubtitle: "Programme length",
    otherSubtitle: "Fee overview",
    otherShort: "Tuition",
    promptText: "Not sure which CU Online programme fits your goals?",
    promptCta: "Talk to a Counsellor",
  },
};

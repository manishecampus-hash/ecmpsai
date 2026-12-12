import { toFeePlans, type UniFeeRow, type UniLpConfig, type UniProgram } from "./university-lp-types";
import { VGU_BADGE_LOGO } from "./uni-lp-logos";

// /lp/vgu-online — Vivekananda Global University Online, Jaipur.
// Programmes, fees, eligibility and admission steps: vgu.ecampusapp.com.
// Programme banners and accreditation logos: onlinevgu.com (official site).

const IMG = "https://onlinevgu.com/uploads/cms-media";
const LOGO = "https://onlinevgu.com/logos";

/** VGU's programme images are banners that already carry the programme name */
const PROGRAMS: UniProgram[] = [
  // Postgraduate
  { id: "mba", level: "pg", code: "MBA", degreeOf: "Master of", title: "Business Administration", image: `${IMG}/af39ec56-cb23-43c7-85ea-752d80a60616.png`, duration: "2 Years", totalFee: 150000, imageHasTitle: true, tag: "Most Popular" },
  { id: "mba-if", level: "pg", code: "MBA-IF", degreeOf: "MBA in", title: "International Finance", image: `${IMG}/36b84ea0-ff1d-4502-9fe5-a9fef1815f7b.png`, duration: "2 Years", totalFee: 240000, imageHasTitle: true },
  { id: "mca", level: "pg", code: "MCA", degreeOf: "Master of", title: "Computer Applications", image: `${IMG}/e56849ed-8f52-43d9-bb7d-7da0740fdb37.png`, duration: "2 Years", totalFee: 150000, imageHasTitle: true },
  { id: "ma-english", level: "pg", code: "MA", degreeOf: "Master of Arts in", title: "English", image: `${IMG}/646db9de-90cf-4050-a054-4983044373c8.png`, duration: "2 Years", totalFee: 72000, imageHasTitle: true },
  { id: "msc", level: "pg", code: "M.Sc", degreeOf: "Master of Science in", title: "Mathematics", image: `${IMG}/9f24c8e9-7de4-475e-a6be-9c6a76c24b53.png`, duration: "2 Years", totalFee: 72000, imageHasTitle: true },
  { id: "majmc", level: "pg", code: "MAJMC", degreeOf: "Master of Arts in", title: "Journalism & Mass Communication", image: `${IMG}/22ea22c5-b9d6-4bb6-955c-5fc308af31bc.png`, duration: "2 Years", totalFee: 72000, imageHasTitle: true },
  // Undergraduate
  { id: "bba", level: "ug", code: "BBA", degreeOf: "Bachelor of", title: "Business Administration", image: `${IMG}/3ed8d594-e4b8-48bf-b81a-58e921050e37.png`, duration: "3 Years", totalFee: 132000, imageHasTitle: true },
  { id: "bca", level: "ug", code: "BCA", degreeOf: "Bachelor of", title: "Computer Applications", image: `${IMG}/0f6aaa2b-a468-4355-87e7-7d8cd2ba2326.png`, duration: "3 Years", totalFee: 132000, imageHasTitle: true, tag: "High Demand" },
  { id: "ba", level: "ug", code: "BA", degreeOf: "Bachelor of", title: "Arts", image: `${IMG}/19bcd0ca-d4ba-414c-be2d-211258288e62.png`, duration: "3 Years", totalFee: 72000, imageHasTitle: true },
];

/** "Vivekananda Global University Online Fees Structure" table on vgu.ecampusapp.com */
const FEES: UniFeeRow[] = [
  { id: "ba", level: "ug", code: "BA", label: "BA · Choose any 3 of 7 discipline streams", total: 72000, perSemester: 12000 },
  { id: "bba", level: "ug", code: "BBA", label: "BBA · All specialisations", total: 132000, perSemester: 22000 },
  { id: "bca", level: "ug", code: "BCA", label: "BCA · All specialisations", total: 132000, perSemester: 22000 },
  { id: "bba-aaft", level: "ug", code: "BBA", label: "BBA-AAFT · Accounting Analytics & FinTech", total: 192000, perSemester: 32000 },
  { id: "ma-english", level: "pg", code: "MA", label: "MA · English", total: 72000, perSemester: 18000 },
  { id: "msc", level: "pg", code: "M.Sc", label: "M.Sc · Mathematics", total: 72000, perSemester: 18000 },
  { id: "majmc", level: "pg", code: "MAJMC", label: "MA · Journalism & Mass Communication", total: 72000, perSemester: 18000 },
  { id: "mba", level: "pg", code: "MBA", label: "MBA · All specialisations", total: 150000, perSemester: 37500 },
  { id: "mca", level: "pg", code: "MCA", label: "MCA · All specialisations", total: 150000, perSemester: 37500 },
  { id: "mba-if", level: "pg", code: "MBA", label: "MBA International Finance · ACCA, CMA & FM tracks", total: 240000, perSemester: 60000 },
  { id: "mba-dfaa", level: "pg", code: "MBA", label: "MBA-DFAA · Digital Finance & Accounting Analytics", total: 240000, perSemester: 60000 },
];

export const VGU_LP: UniLpConfig = {
  key: "vgu",
  shortName: "VGU Online",
  fullName: "Vivekananda Global University Online",
  location: "Vivekananda Global University, Jaipur",
  badgeLogo: VGU_BADGE_LOGO,
  // As on vgu.ecampusapp.com
  about: {
    layout: "points",
    centerIntro: true,
    title: "VGU Online",
    paragraphs: [
      "VGU Online offers flexible, UGC-entitled online degree programs designed for the needs of today\u2019s ambitious learners. Backed by Vivekananda Global University\u2019s legacy of holistic education, VGU Online delivers industry-relevant curriculum, experienced faculty, and a seamless digital learning experience \u2014 empowering students and working professionals to upskill, earn nationally recognized qualifications, and accelerate their careers from anywhere in India.",
    ],
    points: [
      "UGC-recognized Courses from Vivekananda Global University, a NAAC A+ accredited university.",
      "Offers equal credibility and career prospects as on-campus programs.",
      "Scholarships available for meritorious students, defense personnel, government employees, and differently-abled learners.",
      "Extensive placement support including resume building, interview coaching, and job drives.",
      "Access to a global alumni network for professional growth and networking.",
    ],
    image: "https://vgu.ecampusapp.com/wp-content/uploads/2026/03/7_20230309122609_0-1024x576.jpg",
    imageAlt: "Vivekananda Global University campus, Jaipur",
  },
  programs: PROGRAMS,
  programsHeading: "VGU Online *UG & PG Programs*",
  programsDescription: "Choose your path. Build the career you want.",
  // Logo files have wide transparent margins: `scale` enlarges the artwork to fill its tile
  accreditations: [
    { name: "NAAC A+ Accredited", logo: `${LOGO}/naac-grade-a-plus.png`, scale: 2.2 },
    { name: "UGC Entitled", logo: `${LOGO}/ugc-entitled.png`, scale: 2 },
    { name: "AICTE Approved", logo: `${LOGO}/aicte-approved.png`, scale: 1.3 },
    { name: "QS Asia 2024 Ranked", logo: `${LOGO}/qs-ranking.png`, scale: 2.6 },
    { name: "Coursera Partner", logo: `${LOGO}/coursera-logo.png` },
  ],
  rankingsDescription: "A NAAC A+ accredited, UGC-entitled university, ranked in the QS Asia rankings.",
  rankingsFootnote: "UGC-Entitled · NAAC A+ Accredited · AICTE Approved",
  feePlans: toFeePlans(FEES, "Vivekananda Global University, Jaipur", "https://vgu.ecampusapp.com/"),
  feeHeading: "VGU Online *Fee Structure*",
  feeDescription: "Choose a programme to see its total, yearly and semester-wise fee. EMI is available on every programme.",
  eligibility: [
    { programme: "Undergraduate (BBA, BCA, BA)", criteria: "10+2 from a recognised board, with a minimum of 45–50% marks." },
    { programme: "Postgraduate (MBA, MBA-IF, MCA, MA, M.Sc, MAJMC)", criteria: "Bachelor's degree in a relevant discipline, with a minimum of 45–50% marks." },
  ],
  eligibilityNote: "Scholarships are available for meritorious students, defence personnel, government employees and differently-abled learners.",
  admissionSteps: [
    { title: "Application Form", description: "Fill out the online application form with the required information." },
    { title: "Registration Fee", description: "Pay the ₹1,000 registration fee to begin the admission process." },
    { title: "Academic Fee", description: "Pay the academic fee for the first semester, the year or the full course." },
    { title: "Document Verification", description: "Upload all mandatory documents and submit your application." },
    { title: "Admission Confirmation", description: "The university verifies your documents and confirms your admission." },
  ],
  admissionDescription: "Begin your journey in 5 simple steps. No entrance exam or campus visit required.",
  // Values as on the vgu.ecampusapp.com form (CRM naming)
  heroIntro:
    "Explore UGC-entitled online {courses} programmes from NAAC A+ accredited Vivekananda Global University, Jaipur. Compare courses, fees and eligibility, with free guidance for your next step.",
  formCourses: ["BBA", "BCA", "BA", "MBA", "MBA-IF", "MCA", "MSc", "MA_English", "MA_(Journalism_&_Mass_Communication)"],
  highlightsCopy: {
    leadSubtitle: "Programme length",
    otherSubtitle: "Fee overview",
    otherShort: "Tuition",
    promptText: "Not sure which VGU Online programme fits your goals?",
    promptCta: "Talk to a Counsellor",
  },
};

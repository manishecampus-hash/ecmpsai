import { toFeePlans, type UniFeeRow, type UniLpConfig, type UniProgram } from "./university-lp-types";
import { MUJ_BADGE_LOGO } from "./uni-lp-logos";

const DEGREE = "/degrees";
const PROGRAMS: UniProgram[] = [
  { id: "mba", level: "pg", code: "MBA", degreeOf: "Master of", title: "Business Administration", image: `${DEGREE}/mba.webp`, duration: "2 Years", totalFee: 184000, tag: "Most Popular", highlights: ["Finance", "Marketing", "HR", "Analytics"] },
  { id: "mca", level: "pg", code: "MCA", degreeOf: "Master of", title: "Computer Applications", image: `${DEGREE}/mca.webp`, duration: "2 Years", totalFee: 164000, highlights: ["AI & Machine Learning", "Cloud Computing", "Data Science"] },
  { id: "mcom", level: "pg", code: "M.Com", degreeOf: "Master of", title: "Commerce", image: `${DEGREE}/mcom.webp`, duration: "2 Years", totalFee: 108000, highlights: ["Accounting", "Finance", "Business"] },
  { id: "ma-economics", level: "pg", code: "MA", degreeOf: "Master of Arts in", title: "Economics", image: `${DEGREE}/ma.webp`, duration: "2 Years", totalFee: 80000, highlights: ["Economic Policy", "Data Analysis", "Financial Economics"] },
  { id: "ma-jmc", level: "pg", code: "MA JMC", degreeOf: "Master of Arts in", title: "Journalism & Mass Communication", image: `${DEGREE}/ma.webp`, duration: "2 Years", totalFee: 80000, highlights: ["Digital Media", "Journalism", "Communication"] },
  { id: "msc-mathematics", level: "pg", code: "M.Sc", degreeOf: "Master of Science in", title: "Mathematics", image: `${DEGREE}/ma.webp`, duration: "2 Years", totalFee: 80000, highlights: ["Applied Mathematics", "Statistics", "Econometrics"] },
  { id: "bba", level: "ug", code: "BBA", degreeOf: "Bachelor of", title: "Business Administration", image: `${DEGREE}/bba.webp`, duration: "3 Years", totalFee: 144000, highlights: ["Marketing", "Finance", "Human Resources"] },
  { id: "bca", level: "ug", code: "BCA", degreeOf: "Bachelor of", title: "Computer Applications", image: `${DEGREE}/bca.webp`, duration: "3 Years", totalFee: 144000, highlights: ["AI & Machine Learning", "Cloud Computing", "Data Science"] },
  { id: "bcom", level: "ug", code: "B.Com", degreeOf: "Bachelor of Commerce", title: "(General)", image: "/courses/bcom.png", duration: "3 Years", totalFee: 105000, highlights: ["Accounting", "Taxation", "Business Law"] },
];

const FEES: UniFeeRow[] = [
  { id: "mba", level: "pg", code: "MBA", label: "MBA · Dual specialisation", total: 184000, perSemester: 46000 },
  { id: "mca", level: "pg", code: "MCA", label: "MCA · All specialisations", total: 164000, perSemester: 41000 },
  { id: "mcom", level: "pg", code: "M.Com", label: "M.Com · General", total: 108000, perSemester: 27000 },
  { id: "ma-economics", level: "pg", code: "MA", label: "MA · Economics", total: 80000, perSemester: 20000 },
  { id: "ma-jmc", level: "pg", code: "MA JMC", label: "MA · Journalism & Mass Communication", total: 80000, perSemester: 20000 },
  { id: "msc-mathematics", level: "pg", code: "M.Sc", label: "M.Sc · Mathematics", total: 80000, perSemester: 20000 },
  { id: "bba", level: "ug", code: "BBA", label: "BBA · General", total: 144000, perSemester: 24000 },
  { id: "bca", level: "ug", code: "BCA", label: "BCA · All specialisations", total: 144000, perSemester: 24000 },
  { id: "bcom", level: "ug", code: "B.Com", label: "B.Com · General", total: 105000, perSemester: 17500 },
];

export const MUJ_LP: UniLpConfig = {
  key: "muj",
  shortName: "MUJ Online",
  fullName: "Manipal University Jaipur Online",
  location: "Manipal University Jaipur, Rajasthan",
  badgeLogo: MUJ_BADGE_LOGO,
  about: {
    layout: "points",
    centerIntro: true,
    title: "MUJ Online",
    paragraphs: ["Manipal University Jaipur combines its university legacy with a flexible online learning experience. Its online programmes pair structured curricula with live and recorded classes, faculty interaction, digital resources and career-focused support for learners balancing study with other commitments."],
    points: [
      "UGC-entitled online degrees from a NAAC A+ accredited university.",
      "Study through live and recorded sessions, digital resources and online assessments.",
      "Choose from management, technology, commerce, economics, journalism and mathematics.",
      "Scholarships and fee concessions are available for eligible learner categories.",
      "Join a university with a broad alumni network and career support resources.",
    ],
    image: "https://cdn.hercampus.com/SH6M70M3/as/vmr57jmms95q73ctv7hzp77c/muj_admin_block_imagejpg_by_Somya_Khera?auto=webp&dpr=4&fit=crop&height=854&width=1280",
    imageAlt: "Manipal University Jaipur administrative block and campus grounds",
  },
  programs: PROGRAMS,
  studyHours: "15-20 Hours/Week",
  programsHeading: "MUJ Online *UG & PG Programs*",
  programsDescription: "Build career-ready knowledge with online degrees from Manipal University Jaipur.",
  // As listed under "Rankings & accreditations" on muj.onlinemanipal.com
  accreditations: [
    { stat: "#58", name: "NIRF 2025: #58 in India", detail: "Ranked 58 amongst India's top universities, and 81st in Management", logo: "/approvals/NIRF-2.jpg.webp", scale: 1.3 },
    { stat: "A+", name: "NAAC A+ Accredited", detail: "Rajasthan's first NAAC A+ accredited university", logo: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/naac-a-plus.jpg" },
    { stat: "201–300", name: "World's Top 300 (2026)", detail: "Ranked 201–300 amongst the world's top universities (2026)" },
    { stat: "5★", name: "QS 5-Star: Online Learning", detail: "Five-star rating for online learning by QS Stars" },
    { stat: "UGC", name: "UGC-Entitled Degrees", detail: "Online degrees equivalent to campus degrees, AICTE norms compliant", logo: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/ugc-emblem.webp" },
  ],
  rankingsDescription: "Ranked 58th among India's universities in NIRF 2025 and Rajasthan's first NAAC A+ accredited university, with UGC-entitled online degrees.",
  rankingsFootnote: "NIRF 2025: #58 University · NAAC A+ · World's Top 300 (2026) · QS 5-Star Online Learning · UGC Entitled",
  feePlans: toFeePlans(FEES, "Manipal University Jaipur, Rajasthan", "https://muj.onlinemanipal.com/"),
  feeHeading: "MUJ Online *Fee Structure*",
  feeDescription: "View the total programme fee and semester-wise amount listed on the university website.",
  eligibility: [
    { programme: "Undergraduate (BBA, BCA, B.Com)", criteria: "10+2 or an equivalent qualification from a recognised board; minimum marks vary by programme." },
    { programme: "Postgraduate (MBA, MCA, M.Com, MA, M.Sc)", criteria: "A recognised bachelor’s degree. Programme-specific minimum marks and subject requirements may apply." },
  ],
  eligibilityNote: "Some programmes have subject or minimum-mark requirements. Confirm the latest criteria and scholarship terms with MUJ before applying.",
  admissionSteps: [
    { title: "Select Your Degree", description: "Choose an online programme and create your application." },
    { title: "Complete Registration", description: "Provide your personal and academic details in the online form." },
    { title: "Submit Documents", description: "Upload the documents required for eligibility verification." },
    { title: "Pay the Programme Fee", description: "Select the available semester, annual or full-programme payment option." },
    { title: "Begin Online Learning", description: "After verification and enrolment, access your learning platform and course resources." },
  ],
  admissionDescription: "Complete the online application, document review and fee payment to start your programme.",
  formCourses: ["B.Com", "BBA", "BCA", "M.Com", "MA in Economics", "MA.JMC", "MBA", "MCA", "MSc in Mathematics"],
  heroIntro: "Explore UGC-entitled online {courses} from Manipal University Jaipur, with flexible classes, expert faculty and support through admission.",
  highlightsCopy: { leadSubtitle: "Programme duration", otherSubtitle: "Fee overview", otherShort: "Fees", promptText: "Compare a programme with other online degrees", promptCta: "Get free guidance" },
};

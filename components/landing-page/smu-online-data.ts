import { toFeePlans, type UniFeeRow, type UniLpConfig, type UniProgram } from "./university-lp-types";
import { SMU_BADGE_LOGO } from "./uni-lp-logos";

const DEGREE = "/degrees";
const PROGRAMS: UniProgram[] = [
  { id: "mba", level: "pg", code: "MBA", degreeOf: "Master of", title: "Business Administration", image: `${DEGREE}/mba.webp`, duration: "2 Years", totalFee: 120000, tag: "Most Popular", highlights: ["Finance", "Marketing", "HR", "Operations"] },
  { id: "mca", level: "pg", code: "MCA", degreeOf: "Master of", title: "Computer Applications", image: `${DEGREE}/mca.webp`, duration: "2 Years", totalFee: 110000, highlights: ["AI & Machine Learning", "Data Science", "Cloud Computing"] },
  { id: "mcom", level: "pg", code: "M.Com", degreeOf: "Master of", title: "Commerce", image: `${DEGREE}/mcom.webp`, duration: "2 Years", totalFee: 75000, highlights: ["Accounting", "Finance", "Business"] },
  { id: "ma-english", level: "pg", code: "MA", degreeOf: "Master of Arts in", title: "English", image: `${DEGREE}/ma.webp`, duration: "2 Years", totalFee: 75000, highlights: ["Literature", "Language", "Research"] },
  { id: "ma-sociology", level: "pg", code: "MA", degreeOf: "Master of Arts in", title: "Sociology", image: `${DEGREE}/ma.webp`, duration: "2 Years", totalFee: 75000, highlights: ["Social Theory", "Indian Society", "Research"] },
  { id: "ma-political-science", level: "pg", code: "MA", degreeOf: "Master of Arts in", title: "Political Science", image: `${DEGREE}/ma.webp`, duration: "2 Years", totalFee: 75000, highlights: ["Political Theory", "Public Policy", "International Relations"] },
  { id: "bba", level: "ug", code: "BBA", degreeOf: "Bachelor of", title: "Business Administration", image: `${DEGREE}/bba.webp`, duration: "3 Years", totalFee: 90000, highlights: ["Management", "Marketing", "Entrepreneurship"] },
  { id: "bcom", level: "ug", code: "B.Com", degreeOf: "Bachelor of Commerce", title: "(General)", image: "/courses/bcom.png", duration: "3 Years", totalFee: 75000, highlights: ["Accounting", "Taxation", "Business Law"] },
  { id: "ba", level: "ug", code: "BA", degreeOf: "Bachelor of", title: "Arts", image: `${DEGREE}/ma.webp`, duration: "3 Years", totalFee: 75000, highlights: ["English", "Sociology", "Political Science"] },
];

const FEES: UniFeeRow[] = [
  { id: "mba", level: "pg", code: "MBA", label: "MBA · Dual Specialisation", total: 120000, perSemester: 30000 },
  { id: "mca", level: "pg", code: "MCA", label: "MCA · All specialisations", total: 110000, perSemester: 27500 },
  { id: "mcom", level: "pg", code: "M.Com", label: "M.Com · General", total: 75000, perSemester: 18750 },
  { id: "ma-english", level: "pg", code: "MA", label: "MA · English", total: 75000, perSemester: 18750 },
  { id: "ma-sociology", level: "pg", code: "MA", label: "MA · Sociology", total: 75000, perSemester: 18750 },
  { id: "ma-political-science", level: "pg", code: "MA", label: "MA · Political Science", total: 75000, perSemester: 18750 },
  { id: "bba", level: "ug", code: "BBA", label: "BBA · General", total: 90000, perSemester: 15000 },
  { id: "bcom", level: "ug", code: "B.Com", label: "B.Com · General", total: 75000, perSemester: 12500 },
  { id: "ba", level: "ug", code: "BA", label: "BA · English, Sociology or Political Science", total: 75000, perSemester: 12500 },
];

export const SMU_LP: UniLpConfig = {
  key: "smu",
  shortName: "SMU Online",
  fullName: "Sikkim Manipal University Online",
  location: "Sikkim Manipal University, Sikkim",
  badgeLogo: SMU_BADGE_LOGO,
  about: {
    layout: "points",
    centerIntro: true,
    title: "SMU Online",
    paragraphs: ["Sikkim Manipal University brings its academic legacy to flexible online learning. Study UGC-entitled degree programmes through live and recorded classes, expert faculty support and an AI-enabled learning platform, while building skills around your work and life."],
    points: [
      "UGC-entitled online degrees from a NAAC A+ accredited Manipal institution, equivalent to on-campus degrees.",
      "Flexible access to live and recorded classes, e-libraries, discussion forums and online assessments.",
      "A choice of programmes across management, commerce, humanities and computer applications.",
      "Scholarships for eligible defence personnel, Divyaang learners, SMU alumni and students from Sikkim and the Northeast.",
      "Learn from experienced faculty and join the Sikkim Manipal University alumni network.",
    ],
    image: "https://image-static.collegedunia.com/public/college_data/images/campusimage/1474093257original%20%2816%29.jpg",
    imageAlt: "Sikkim Manipal University academic campus in East Sikkim",
  },
  programs: PROGRAMS,
  programsHeading: "SMU Online *UG & PG Programs*",
  programsDescription: "Explore online degrees across business, commerce, humanities and technology.",
  // As listed under "Rankings & accreditations" on smu.onlinemanipal.com
  accreditations: [
    { stat: "A+", name: "NAAC A+ Accredited", detail: "Sikkim Manipal University is accredited with an A+ grade by NAAC", logo: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/naac-a-plus.jpg" },
    { stat: "UGC", name: "UGC-Entitled Degrees", detail: "Online degrees equivalent to the university's on-campus degrees", logo: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/ugc-emblem.webp" },
    { stat: "151–200", name: "NIRF: 151–200 Band", detail: "Placed in the 151–200 band among Indian universities", logo: "/approvals/NIRF-2.jpg.webp", scale: 1.3 },
    { stat: "801+", name: "Asia University Rankings 2026", detail: "Ranked in the 801+ band among Asia's universities" },
  ],
  rankingsDescription: "A NAAC A+ accredited Manipal institution, ranked in India and Asia, whose UGC-entitled online degrees are equivalent to on-campus degrees.",
  rankingsFootnote: "NAAC A+ · UGC-entitled online degrees · NIRF 151–200 · Asia University Rankings 2026: 801+",
  feePlans: toFeePlans(FEES, "Sikkim Manipal University", "https://smu.onlinemanipal.com/"),
  feeHeading: "SMU Online *Fee Structure*",
  feeDescription: "Compare the official total programme fee and semester payments for each online degree.",
  eligibility: [
    { programme: "Undergraduate (BBA, B.Com, BA)", criteria: "10+2 or an equivalent qualification from a recognised board." },
    { programme: "Postgraduate (MBA, MCA, M.Com, MA)", criteria: "A recognised bachelor’s degree. Programme-specific minimum marks and subject requirements may apply." },
  ],
  eligibilityNote: "Eligibility and scholarship rules can vary by programme and learner category; confirm them with the university before applying.",
  admissionSteps: [
    { title: "Choose a Programme", description: "Select the online degree and register with your basic details." },
    { title: "Share Education Details", description: "Complete the academic and personal information requested in the application." },
    { title: "Pay the Application Fee", description: "Pay the application fee shown by the university to proceed." },
    { title: "Upload Documents", description: "Submit your identity, address and academic documents for verification." },
    { title: "Pay the Programme Fee", description: "Choose the available semester, annual or full-programme payment option." },
  ],
  admissionDescription: "Apply online, submit your documents and complete the selected fee payment to begin enrolment.",
  formCourses: ["B.Com", "BA", "BBA", "M.Com", "MA in English", "MA in Political Science", "MA in Sociology", "MBA", "MCA"],
  heroIntro: "Explore UGC-entitled online {courses} from Sikkim Manipal University, with flexible learning, expert faculty and guidance on fees and eligibility.",
  highlightsCopy: { leadSubtitle: "Programme duration", otherSubtitle: "Fee overview", otherShort: "Fees", promptText: "Compare a programme with other online degrees", promptCta: "Get free guidance" },
};

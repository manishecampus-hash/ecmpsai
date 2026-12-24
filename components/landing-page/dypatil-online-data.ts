import { toFeePlans, type UniFeeRow, type UniLpConfig, type UniProgram } from "./university-lp-types";
import { DYPATIL_BADGE_LOGO } from "./uni-lp-logos";

const DEGREE = "/degrees";
/** Artwork host of dypatiledu.com: ranking badges and programme card thumbnails */
const BADGE = "https://pages.dypatiledu.com";

// Programmes, fees and specialisations as listed on https://www.dypatiledu.com/home-lp and its programme pages.
// Same order, thumbnails and label chips as its "Explore Online Programs" cards.
const PROGRAMS: UniProgram[] = [
  { id: "mba", level: "pg", code: "MBA", degreeOf: "Master of", title: "Business Administration", image: `${DEGREE}/mba.webp`, cardImage: `${BADGE}/mba_card_1782976896917_b4dac09fb3cfdb77.webp`, cardChip: "In-demand", duration: "2 Years", totalFee: 175000, tag: "Most Popular", highlights: ["Finance", "Marketing & Sales", "Data Science & Business Analytics", "HRM & People Analytics", "Digital Marketing & AI", "Operations & Supply Chain", "Product Management", "Hospital & Healthcare", "E-commerce & Retail", "Fintech & Digital Banking", "Entrepreneurship & Venture Strategy"] },
  { id: "bba", level: "ug", code: "BBA", degreeOf: "Bachelor of", title: "Business Administration", image: `${DEGREE}/bba.webp`, cardImage: `${BADGE}/BBA__1__1773224338007_5794743958022fd1.webp`, cardChip: "Future-First", duration: "3 Years", totalFee: 130000, highlights: ["General Management", "Marketing Management", "Human Resources", "Logistics & Supply Chain", "Investment Banking", "Hospital Management", "Retail Operations", "Event Management"] },
  { id: "mca", level: "pg", code: "MCA", degreeOf: "Master of", title: "Computer Applications", image: `${DEGREE}/mca.webp`, cardImage: `${BADGE}/MCA__2__1773224399513_9458cb3a47c2dd4b.webp`, cardChip: "AI-Empowered", duration: "2 Years", totalFee: 140000, highlights: ["AI & Machine Learning", "Cloud Computing", "Full Stack Development", "Cyber Security", "Data Analytics", "Applied AI & Modern Computing"] },
  { id: "bca", level: "ug", code: "BCA", degreeOf: "Bachelor of", title: "Computer Applications", image: `${DEGREE}/bca.webp`, cardImage: `${BADGE}/BCA__1__1773224448608_65813001f166aa10.webp`, cardChip: "500+ Enrolled", duration: "3 Years", totalFee: 132000, highlights: ["Programming", "Application development", "Data & systems"] },
  { id: "mba-plus", level: "pg", code: "MBA Plus", degreeOf: "Master of Business Administration", title: "MBA Plus", degreeName: "Master of Business Administration", image: `${DEGREE}/mba.webp`, cardImage: `${BADGE}/MBA_Plus__1__1773224412912_8e20e5a94887254b.webp`, cardChip: "Industry-led", duration: "2 Years", totalFee: 215000, tag: "Industry Plus", highlights: ["PwC Academy immersion", "MBA specialisation of choice", "Limited cohort of 50"] },
  { id: "bba-plus", level: "ug", code: "BBA Plus", degreeOf: "Bachelor of Business Administration", title: "BBA Plus", degreeName: "Bachelor of Business Administration", image: `${DEGREE}/bba.webp`, cardImage: `${BADGE}/BBA_Plus__1__1773224251855_63b968c43b537001.webp`, cardChip: "Industry-led", duration: "3 Years", totalFee: 160000, tag: "Industry Plus", highlights: ["PwC Academy immersion", "BBA specialisation of choice", "Limited cohort of 50"] },
];

// Semester / annual / total as in the fee tables on dypatiledu.com (Indian students)
const FEES: UniFeeRow[] = [
  { id: "mba", level: "pg", code: "MBA", label: "Online MBA · All specialisations", total: 175000, perSemester: 45000, perYear: 87500 },
  { id: "mba-plus", level: "pg", code: "MBA Plus", label: "Online MBA Plus", total: 215000, perSemester: 55000, perYear: 107500 },
  { id: "mca", level: "pg", code: "MCA", label: "Online MCA · All specialisations", total: 140000, perSemester: 35000, perYear: 70000 },
  { id: "bba", level: "ug", code: "BBA", label: "Online BBA · All specialisations", total: 130000, perSemester: 22000, perYear: 45000 },
  { id: "bba-plus", level: "ug", code: "BBA Plus", label: "Online BBA Plus", total: 160000, perSemester: 27000, perYear: 55000 },
  { id: "bca", level: "ug", code: "BCA", label: "Online BCA", total: 132000, perSemester: 22000, perYear: 44000 },
];

export const DYPATIL_LP: UniLpConfig = {
  key: "dypatil",
  shortName: "D. Y. Patil Online",
  fullName: "D. Y. Patil Deemed to be University Online, Navi Mumbai",
  location: "Navi Mumbai, Maharashtra",
  badgeLogo: DYPATIL_BADGE_LOGO,
  about: {
    layout: "points",
    centerIntro: true,
    title: "D. Y. Patil Online",
    paragraphs: ["D. Y. Patil Deemed to be University, Navi Mumbai brings 40+ years of academic legacy to online learning. Its UGC-entitled online MBA, MCA, BBA and BCA programmes combine live and flexible online sessions with industry-aligned specialisations, and the Plus programmes add a PwC Academy learning experience."],
    points: [
      "UGC-entitled online degrees from a NAAC A++ accredited, AICTE-approved university.",
      "Ranked among India's top 100 universities by NIRF, with 20,000+ learners and a 10,000+ alumni network.",
      "Choose from 11 MBA, 8 BBA and 6 MCA specialisations in management and technology.",
      "Eight free Grant Thornton Bharat certificates with every programme.",
      "No-cost EMI on programme fees, with live and flexible online sessions.",
    ],
    image: "https://media.collegesathi.com/universities/1767367661961-image.webp",
    imageAlt: "D. Y. Patil University campus entrance in Navi Mumbai",
  },
  programs: PROGRAMS,
  programsHeading: "D. Y. Patil Online *UG & PG Programs*",
  programsDescription: "Six UGC-entitled online degrees in management and computer applications, including the industry-integrated MBA Plus and BBA Plus.",
  accreditations: [
    { name: "Entitled by UGC", detail: "Online degrees entitled by the University Grants Commission", logo: `${BADGE}/UGC_India_Logo__3__1774870407384_2c0ab09511d956a1.webp`, scale: 1.5 },
    { name: "Approved by AICTE", detail: "All India Council for Technical Education", logo: `${BADGE}/AICTE__3__1774870412294_da2970707d08b046.webp`, scale: 1.5 },
    { name: "NAAC A++ Accredited", detail: "Highest NAAC grade for the university", logo: `${BADGE}/naac-logo-568x272__2__1796645822641_03ad1f11429672b4.webp`, scale: 1.5 },
    { name: "Among Top 100", detail: "Ranked in India's top 100 universities by NIRF", logo: `${BADGE}/NIRF__4__1774870426133_879ad84f0599befa.webp`, scale: 1.5 },
  ],
  rankingsDescription: "A university trusted by ranking bodies, accreditation agencies, and learners.",
  rankingsFootnote: "Entitled by UGC · Approved by AICTE · NAAC A++ Accredited · NIRF: Among Top 100",
  feePlans: toFeePlans(FEES, "D. Y. Patil Deemed to be University, Navi Mumbai", "https://www.dypatiledu.com/home-lp"),
  feeHeading: "D. Y. Patil Online *Fee Structure*",
  feeDescription: "Compare the official programme total with the annual and semester payment options.",
  eligibility: [
    { programme: "Undergraduate (BBA, BBA Plus, BCA)", criteria: "At least 40% in Class 10, and either 40% in Class 12 or 50% overall in a 3-year polytechnic diploma." },
    { programme: "Online MBA & MBA Plus", criteria: "A bachelor’s degree from a recognised university, with at least 40% in Class 10 and either 40% in Class 12 or 50% in a 3-year polytechnic diploma." },
    { programme: "Online MCA", criteria: "A bachelor’s degree in computer science or equivalent, or a B.Sc / B.Com / BA with Mathematics at 10+2 or graduation level. No entrance exam." },
  ],
  eligibilityNote: "A non-refundable admission processing fee applies (₹1,100 for UG, ₹1,500 for PG). Applicants with foreign qualifications need an AIU equivalence certificate.",
  admissionSteps: [
    { title: "Submit Application", description: "Complete the online application with your academic and personal details, and pay the admission processing fee." },
    { title: "Upload Documents", description: "Submit your academic and identity documents. Admission is confirmed only after verification." },
    { title: "Pay the Programme Fee", description: "Pay by debit card, credit card, UPI or net banking. No-cost EMI is available." },
    { title: "Begin Your Journey", description: "Receive your admission confirmation and LMS access, join your cohort and start learning." },
  ],
  admissionDescription: "Apply online, confirm your admission and join your cohort for live and flexible online sessions.",
  formCourses: ["BBA", "BBA (BBA)", "BCA", "BCA Plus", "MBA", "MBA Plus", "MBA_BA_PwC", "MCA", "MCA Plus", "1Y MBA"],
  heroIntro: "Explore UGC-entitled online {courses} from D. Y. Patil Deemed to be University, with flexible study and guided admissions.",
  highlightsCopy: { leadSubtitle: "Programme duration", otherSubtitle: "Fee overview", otherShort: "Fees", promptText: "Compare a programme with other online degrees", promptCta: "Get free guidance" },
};

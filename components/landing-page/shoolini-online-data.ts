import { toFeePlans, type UniFeeRow, type UniLpConfig, type UniProgram } from "./university-lp-types";
import { SHOOLINI_BADGE_LOGO } from "./uni-lp-logos";

const DEGREE = "/degrees";
/**
 * Course banners, ranking badges and section icons from shoolini.online, on our Bunny CDN (LPs/shoolini, the same
 * folder as the recruiter logos) so pages never wait on the university's servers (the hotlinked files timed out in
 * the image optimizer). Heavy PNG / SVG banners were re-encoded as WebP (the B.Com SVG alone was 6.9 MB).
 */
export const SHOOLINI_IMG = "https://ecampus-admin-ui.b-cdn.net/LPs/shoolini";
const IMG = SHOOLINI_IMG;

// Programmes in the order of shoolini.online's "Choose your online degree program" grid (titles, images & descriptions from there)
const PROGRAMS: UniProgram[] = [
  { id: "mba", siteTitle: "MBA (Master of Business Administration)", level: "pg", code: "MBA", degreeOf: "Master of", title: "Business Administration", image: `${DEGREE}/mba.webp`, cardImage: `${IMG}/mba.webp`, blurb: "A two-year online MBA with a choice of two specialisations from sixteen.", duration: "2 Years", totalFee: 130000, tag: "Most Popular", highlights: ["Pick any two of 16", "Financial Management", "Marketing Management", "Data Science & Business Analytics", "Digital Marketing", "Human Resource Management"] },
  { id: "ma-english", siteTitle: "MA (English Literature)", level: "pg", code: "MA", degreeOf: "Master of Arts in", title: "English Literature", image: `${DEGREE}/ma.webp`, cardImage: `${IMG}/ma-english.webp`, blurb: "Enhance your future with some of the finest teachers in the country.", duration: "2 Years", totalFee: 60000, highlights: ["British Literature", "Indian Writing in English", "World Literature", "Linguistics", "Literary Theory"] },
  { id: "mba-premium", siteTitle: "MBA Premium (Master of Business Administration)", level: "pg", code: "MBA Premium", degreeOf: "Master of Business Administration", title: "MBA Premium", degreeName: "Master of Business Administration", image: `${DEGREE}/mba.webp`, cardImage: `${IMG}/mba-premium.webp`, blurb: "A two-year MBA Premium programme with a choice of two specialisations from fifteen.", duration: "2 Years", totalFee: 180000, tag: "Premium", highlights: ["Pick any two of 15", "Financial Management", "Marketing Management", "Data Science & Business Analytics"] },
  { id: "mca", siteTitle: "MCA (Master of Computer Applications)", level: "pg", code: "MCA", degreeOf: "Master of", title: "Computer Applications", image: `${DEGREE}/mca.webp`, cardImage: `${IMG}/mca.webp`, blurb: "MCA with subject areas in Artificial Intelligence and Machine Learning and Data Science.", duration: "2 Years", totalFee: 125000, highlights: ["AI & Machine Learning", "Data Science", "Full-Stack Development"] },
  { id: "msc-data-science", siteTitle: "M.Sc in Data Science", level: "pg", code: "M.Sc", degreeOf: "Master of Science in", title: "Data Science", image: `${DEGREE}/mca.webp`, cardImage: `${IMG}/msc.webp`, blurb: "Master AI, machine learning and big data with a UGC-recognised degree.", duration: "2 Years", totalFee: 120000, highlights: ["Generative AI", "Data Science", "Coursera certifications", "Project work"] },
  { id: "ma-jmc", siteTitle: "MA in Journalism & Mass Communication", level: "pg", code: "MA JMC", degreeOf: "Master of Arts in", title: "Journalism & Mass Communication", image: `${DEGREE}/ma.webp`, cardImage: `${IMG}/ma-jmc.webp`, blurb: "Learn digital storytelling, media strategy and content creation.", duration: "2 Years", totalFee: 80000, highlights: ["Journalism", "Advertising & PR", "Media Laws", "Dissertation"] },
  { id: "bba", siteTitle: "Bachelor of Business Administration", level: "ug", code: "BBA", degreeOf: "Bachelor of", title: "Business Administration", image: `${DEGREE}/bba.webp`, cardImage: `${IMG}/bba.webp`, blurb: "BBA with subject areas in Marketing, Finance, HR, Digital Marketing, Computer Science and Direct Selling.", duration: "3 Years", totalFee: 96000, highlights: ["Marketing Management", "Financial Management", "Human Resource Management", "Digital Marketing", "Direct Selling", "Computer Science"] },
  { id: "bca", siteTitle: "Bachelor of Computer Applications", level: "ug", code: "BCA", degreeOf: "Bachelor of", title: "Computer Applications", image: `${DEGREE}/bca.webp`, cardImage: `${IMG}/bca.webp`, blurb: "BCA with subject areas in Artificial Intelligence and Machine Learning, Cyber Security and Data Science.", duration: "3 Years", totalFee: 96000, highlights: ["AI & Machine Learning", "Cyber Security", "Full-Stack Development", "Data Science"] },
  { id: "bcom-hons", siteTitle: "Bachelor of Commerce (Honours)", level: "ug", code: "B.Com (Hons.)", degreeOf: "Bachelor of Commerce", title: "(Honours)", degreeName: "Bachelor of Commerce, Honours", image: "/courses/bcom.png", cardImage: `${IMG}/bcom.webp`, blurb: "B.Com (Hons.) with subject areas in Accounting, Finance and Taxation.", duration: "3 Years", totalFee: 90000, highlights: ["Accounting", "Finance", "Taxation"] },
];

const FEES: UniFeeRow[] = [
  { id: "mba", level: "pg", code: "MBA", label: "Online MBA · Effective fee after scholarship", total: 130000, perSemester: 32500 },
  { id: "mba-premium", level: "pg", code: "MBA Premium", label: "Online MBA Premium · Scholarship fee plan", total: 180000, perSemester: 45000 },
  { id: "mca", level: "pg", code: "MCA", label: "Online MCA · Effective fee after scholarship", total: 125000, perSemester: 31250 },
  { id: "msc-data-science", level: "pg", code: "M.Sc", label: "Online M.Sc Data Science · Effective fee after scholarship", total: 120000, perSemester: 30000 },
  { id: "ma-jmc", level: "pg", code: "MA JMC", label: "Online MA JMC · Effective fee after scholarship", total: 80000, perSemester: 20000 },
  { id: "ma-english", level: "pg", code: "MA", label: "Online MA English Literature · Effective fee after scholarship", total: 60000, perSemester: 15000 },
  { id: "bba", level: "ug", code: "BBA", label: "Online BBA · Effective fee after scholarship", total: 96000, perSemester: 16000 },
  { id: "bca", level: "ug", code: "BCA", label: "Online BCA · Effective fee after scholarship", total: 96000, perSemester: 16000 },
  { id: "bcom-hons", level: "ug", code: "B.Com (Hons.)", label: "Online B.Com (Honours) · Scholarship fee plan", total: 90000, perSemester: 15000 },
];

const FEE_SOURCE: Record<string, string> = {
  mba: "https://shoolini.online/mba.php",
  "mba-premium": "https://shoolini.online/mbapower.php",
  mca: "https://shoolini.online/mca.php",
  "msc-data-science": "https://shoolini.online/msc.php",
  "ma-jmc": "https://shoolini.online/majmc.php",
  "ma-english": "https://counsellor.shoolini.online/ma_eng.php",
  bba: "https://shoolini.online/bba.php",
  bca: "https://shoolini.online/bca.php",
  "bcom-hons": "https://shoolini.online/bcom.php",
};

const FEE_NOTES: Record<string, string> = {
  mba: "Regular fee ₹2,00,000, less a ₹70,000 scholarship = ₹1,30,000 (₹32,500 × 4 semesters). Pay After Placement plan: ₹1,58,000, of which ₹23,700 is paid after placement.",
  "mba-premium": "Regular fee ₹2,00,000, less a ₹20,000 scholarship = ₹1,80,000 (₹45,000 × 4 semesters).",
  mca: "Regular fee ₹2,00,000, less a ₹75,000 scholarship = ₹1,25,000 (₹31,250 × 4 semesters). Pay After Placement plan: ₹1,50,000, of which ₹22,500 is paid after placement.",
  "msc-data-science": "Regular fee ₹1,60,000, less a ₹40,000 scholarship = ₹1,20,000 (₹30,000 × 4 semesters).",
  "ma-jmc": "Regular fee ₹1,33,333, less a ₹53,333 scholarship = ₹80,000 (₹20,000 × 4 semesters).",
  "ma-english": "Regular fee ₹84,000, less a ₹24,000 scholarship = ₹60,000 (₹15,000 × 4 semesters).",
  bba: "Regular fee ₹1,35,000, less a ₹39,000 scholarship = ₹96,000 (₹16,000 × 6 semesters). Pay After Placement plan: ₹1,15,000, of which ₹17,250 is paid after placement.",
  bca: "Regular fee ₹1,35,000, less a ₹39,000 scholarship = ₹96,000 (₹16,000 × 6 semesters). Pay After Placement plan: ₹1,15,000, of which ₹17,250 is paid after placement.",
  "bcom-hons": "Regular fee ₹1,20,000, less a ₹30,000 scholarship = ₹90,000 (₹15,000 × 6 semesters).",
};

const SCHOLARSHIP_FEES = new Set(["mba", "mba-premium", "mca", "msc-data-science", "ma-jmc", "ma-english", "bba", "bca", "bcom-hons"]);
const FEE_PLANS = toFeePlans(FEES, "Shoolini University, Himachal Pradesh", "https://shoolini.online/").map((plan) => {
  const scholarshipFee = SCHOLARSHIP_FEES.has(plan.id);
  return {
    ...plan,
    source: FEE_SOURCE[plan.id] ?? plan.source,
    oneTime: {
      ...plan.oneTime,
      note: scholarshipFee ? "Effective fee after the published scholarship" : "Published programme fee",
      effectiveLabel: scholarshipFee ? "Effective programme fee of" : "Total programme fee of",
    },
    extras: FEE_NOTES[plan.id],
  };
});

export const SHOOLINI_LP: UniLpConfig = {
  key: "shoolini",
  shortName: "Shoolini Online",
  fullName: "Shoolini University Online",
  location: "Shoolini University, Himachal Pradesh",
  badgeLogo: SHOOLINI_BADGE_LOGO,
  about: {
    layout: "points",
    centerIntro: true,
    title: "Shoolini Online",
    paragraphs: ["Shoolini University, ranked India's No. 1 private university by QS and THE, offers UGC-entitled online degrees in management, computer applications, data science, media, English and commerce. Its online programmes pair a strong learning platform with masterclasses from industry leaders, published scholarships and a Pay After Placement option on selected degrees."],
    points: [
      "UGC-entitled online degrees from a NAAC A+ (2024) accredited university.",
      "No. 1 private university in India in the QS World University Rankings 2026 and THE World University Rankings 2025.",
      "Masterclasses with top industry leaders and 250+ hiring partners for MBA, MCA, BBA and BCA learners.",
      "Published scholarships on every programme, plus a Pay After Placement plan for MBA, MCA, BBA and BCA.",
      "One free value add-on with every online degree, such as two years of Career Tigers access.",
    ],
    // Local copy of the campus photo from shooliniuniversity.com (the old shiksha.com link refused hotlinking: 403)
    image: "https://ecampus-admin-ui.b-cdn.net/ecampus-images/shoolini-campus.webp",
    imageAlt: "Shoolini University campus on the Himachal hillside",
  },
  programs: PROGRAMS,
  programsHeading: "Shoolini Online *UG & PG Programs*",
  programsDescription: "Nine UGC-entitled online degrees across business, computing, data science, media, English and commerce, with scholarship-adjusted fees.",
  // As in "Think Rankings & Accreditations" on shoolini.online
  accreditations: [
    { stat: "A+", name: "NAAC A+ (2024)", detail: "NAAC 2024 accredited A+", logo: `${IMG}/naac.jpg` },
    { stat: "Top 200", name: "THE: Top 200 in the World", detail: "Times Higher Education Impact Rankings 2022", logo: `${IMG}/the-impact.png` },
    { stat: "#1 in India", name: "QS: #1 in India for Citations", detail: "#6 in Asia · QS World University Rankings", logo: `${IMG}/qs-world.webp` },
    { stat: "Diamond", name: "QS I-GAUGE Diamond Rated", detail: "QS I-GAUGE Indian Education Ratings", logo: `${IMG}/qs-igauge.webp` },
    { stat: "#2 in India", name: "#2 in India in Engineering", detail: "Times Higher Education ranking", logo: `${IMG}/the-world.png` },
    { stat: "#3 in India", name: "#3 in India for Patents", detail: "Among Indian universities", logo: `${IMG}/india-today.png` },
    { stat: "UGC", name: "UGC Entitled Degree", detail: "Entitled by UGC to award degrees in online mode", logo: `${IMG}/ugc.webp` },
  ],
  rankingsDescription: "NAAC A+ accredited, ranked among the world's top 200 universities, and entitled by UGC to award online degrees.",
  rankingsFootnote: "NAAC A+ (2024) · THE Impact Rankings 2022: Global Top 200 · QS: #1 in India for citations per paper · QS I-GAUGE Diamond · UGC Entitled",
  feePlans: FEE_PLANS,
  feeHeading: "Shoolini Online *Fee Structure*",
  feeDescription: "Fees shown are after the published scholarship. MBA, MCA, BBA and BCA also have a Pay After Placement plan, explained under each fee.",
  eligibility: [
    { programme: "Undergraduate (BBA, BCA, B.Com Hons.)", criteria: "10+2 in any discipline with at least 40% marks in the last qualifying examination (60% for international students)." },
    { programme: "Online MBA & MBA Premium", criteria: "A bachelor’s degree of at least three years with 50% marks (45% for reserved categories, 60% for international students)." },
    { programme: "Online MCA & M.Sc Data Science", criteria: "MCA: a bachelor’s degree in any discipline with 50% marks; a bridge course applies without Mathematics at 10+2 or graduation. M.Sc: a science, technology, engineering or CSE degree with 50% marks." },
    { programme: "MA JMC & MA English", criteria: "A bachelor’s degree in any discipline with at least 40% marks (60% for international students)." },
  ],
  eligibilityNote: "A further 10% merit scholarship applies for more than 90% in Class 12 (UG) or the UG degree (PG). Scholarship and Pay After Placement terms can change by intake.",
  admissionSteps: [
    { title: "Choose Your Programme", description: "Pick your degree and fee plan: the scholarship fee or, where offered, Pay After Placement." },
    { title: "Apply Online", description: "Fill in the application on the admissions portal and pay the ₹500 application fee." },
    { title: "Upload Documents", description: "Upload colour scans of your Class 10 and 12 grade sheets, degree documents (for PG) and Aadhaar or passport." },
    { title: "Pay the Semester Fee", description: "Pay the first semester fee to confirm your seat once your documents are verified." },
    { title: "Start Learning", description: "Get access to the learning platform, live classes and masterclasses." },
  ],
  admissionDescription: "Apply online, upload your documents and pay the first semester fee to confirm your admission.",
  formCourses: ["MBA", "MBA Premium", "MCA", "M.Sc Data Science", "MA Journalism & Mass Communication", "MA English Literature", "BBA", "BCA", "B.Com (Hons.)"],
  heroIntro: "Explore UGC-entitled online {courses} from Shoolini University, with flexible classes, career support and guidance on its current fee plans.",
  highlightsCopy: { leadSubtitle: "Programme duration", otherSubtitle: "Fee overview", otherShort: "Fees", promptText: "Compare a programme with other online degrees", promptCta: "Get free guidance" },
};

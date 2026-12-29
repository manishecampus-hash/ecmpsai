import { buildFeePlans } from "../../university-lp-types";
import type { UniversityPageConfig } from "../shared/types";
import { LPU_IMG } from "../shared/assets";

// Content of /lp/online-lpu, as published on lpuonline.com (checked December 2026).
// Fees are per semester after the university's 20% fee concession, and include the ₹2,000 examination fee.

export type LpuLevel = "pg" | "ug" | "diploma";

export interface LpuProgram {
  id: string;
  level: LpuLevel;
  /** Peach strip on the card */
  title: string;
  name: string;
  years: number;
  perSemester: number;
}

export const LPU_PROGRAMS: LpuProgram[] = [
  { id: "mba", level: "pg", title: "MBA (12 Specializations)", name: "Master of Business Administration", years: 2, perSemester: 40400 },
  { id: "mca", level: "pg", title: "MCA (5 Specializations)", name: "Master of Computer Applications", years: 2, perSemester: 32400 },
  { id: "msc-data-science", level: "pg", title: "M.Sc Data Science", name: "Master of Science (Data Science)", years: 2, perSemester: 32400 },
  { id: "msc-mathematics", level: "pg", title: "M.Sc Mathematics", name: "Master of Science (Mathematics)", years: 2, perSemester: 20400 },
  { id: "msc-economics", level: "pg", title: "M.Sc Economics", name: "Master of Science (Economics)", years: 2, perSemester: 20400 },
  { id: "mcom", level: "pg", title: "M.Com", name: "Master of Commerce", years: 2, perSemester: 20400 },
  { id: "ma-english", level: "pg", title: "MA English", name: "Master of Arts (English)", years: 2, perSemester: 16400 },
  { id: "ma-history", level: "pg", title: "MA History", name: "Master of Arts (History)", years: 2, perSemester: 16400 },
  { id: "ma-sociology", level: "pg", title: "MA Sociology", name: "Master of Arts (Sociology)", years: 2, perSemester: 16400 },
  { id: "ma-political-science", level: "pg", title: "MA Political Science", name: "Master of Arts (Political Science)", years: 2, perSemester: 16400 },
  { id: "bba", level: "ug", title: "BBA", name: "Bachelor of Business Administration", years: 3, perSemester: 20400 },
  { id: "bca", level: "ug", title: "BCA", name: "Bachelor of Computer Applications", years: 3, perSemester: 20400 },
  { id: "ba", level: "ug", title: "BA", name: "Bachelor of Arts", years: 3, perSemester: 16400 },
  { id: "dba", level: "diploma", title: "DBA", name: "Diploma in Business Administration", years: 1, perSemester: 20400 },
  { id: "dca", level: "diploma", title: "DCA", name: "Diploma in Computer Applications", years: 1, perSemester: 20400 },
];

export const LPU_RANKINGS = [
  { image: "nirf", text: "LPU has excelled in the NIRF Rankings 2025, released by the Ministry of Education, Government of India." },
  { image: "the-world", text: "LPU is ranked 4th amongst top Universities of India (both Govt. & Pvt.) by THE World University Rankings 2027." },
  { image: "the-impact", text: "LPU ranks 2nd in India in THE Impact Rankings 2025, global band 101–200." },
  { image: "wuri", text: "The prestigious WURI Rankings 2026 has ranked us fourth in India among both government and private universities." },
];

export const LPU_TEACHING_POINTS = [
  "Industry oriented Curriculum designed by experts",
  "Skilling classes led by a team of dedicated inhouse professors",
  "Master Classes and Guest Lectures led by Industry experts to provide the latest Industry Insights",
];

export const LPU_MORE_THAN_DEGREE = [
  { icon: "file", title: "Access to Exclusive Resources", points: ["Get access to a vast repository of online scholarly articles, case studies and journals", "Fulfill your academic requirement through various e-resources"] },
  { icon: "badge", title: "Seminars & Workshops", points: ["Professional Enhancement Workshops and Seminars", "Opportunity to learn from the experts and get latest Industry insights"] },
  { icon: "user", title: "Webinars by Eminent Speakers", points: ["Get educational inputs based on real-world life experiences", "Broaden scope for knowledge and skills"] },
  { icon: "laptop", title: "Mock Interviews", points: ["Practice sessions to boost your confidence and perform well in the actual Interview", "Constructive feedback to help you work on your weak areas"] },
  { icon: "pen", title: "Research Opportunities", points: ["World class research facilities and infrastructure to undertake research endeavors", "Central Instrumentation Facility, Industry Sponsored & Collaborated Labs"] },
  { icon: "bag", title: "Incubation Centers", points: ["Provision for office space & equipment", "Technology support and seed capital", "Nurture talents for viable projects"] },
];

/** File name in lpu/recruiters → company name */
export const LPU_RECRUITERS: [file: string, name: string][] = [
  ["zielhoch", "Zielhoch"],
  ["bluetea", "Blue Tea"],
  ["heleum", "Heleum"],
  ["internselite", "InternsElite"],
  ["cvent", "Cvent"],
  ["leverage-edu", "Leverage Edu"],
  ["agile-capital-services", "Agile Capital Services"],
  ["deltax", "DeltaX"],
  ["vfn-group", "VFN Group"],
  ["axis-bank", "Axis Bank"],
  ["vidhyashala", "Vidhyashala"],
  ["cashinvoice", "Cashinvoice"],
  ["codeyoung", "Codeyoung"],
  ["bajaj-finserv", "Bajaj Finserv"],
  ["internzvalley", "Internz Valley"],
  ["easemytrip", "EaseMyTrip"],
  ["amazon", "Amazon"],
  ["eduminds", "Eduminds Learning"],
];

export const LPU_HALL_OF_FAME = [
  { image: "shrish-barman", name: "Mr. Shrish Barman", role: "Founder", company: "Ilens Eyewear", program: "BBA" },
  { image: "manoj-kumar-yadav", name: "Mr. Manoj Kumar Yadav", role: "Deputy Commandant", company: "CRPF", program: "MBA" },
  { image: "vanshika-mittal", name: "Ms. Vanshika Mittal", role: "Founder", company: "Floreal", program: "BBA" },
  { image: "hitinder-bawani", name: "Mr. Hitinder Bawani", role: "Product Project Manager", company: "MeasurePM, California, United States", program: "MBA" },
  { image: "steven-philip-warner", name: "Mr. Steven Philip Warner", role: "President & Editor-in-Chief", company: "The Dollar Business, Hyderabad", program: "MA Economics" },
  { image: "sumeet-kaur-kalra", name: "Ms. Sumeet Kaur Kalra", role: "Senior Vice President, Sales & Marketing", company: "Institute of Professional Banking, Mohali", program: "MBA" },
  { image: "dewakar-mahendr", name: "Mr. Dewakar Mahendr", role: "Director", company: "Binario Technologies Pvt. Ltd., Haryana", program: "MSc. (IT)" },
  { image: "sanjay-chakraborty", name: "Sanjay Chakraborty", role: "Global Sales And Marketing Director", company: "Pictor Diagnostics India Pvt. Ltd.", program: "MA Economics" },
  { image: "amardeep-singh", name: "Mr. Amardeep Singh", role: "Sr. Executive Engineer", company: "Punjab State Power Corporation Ltd.", program: "MBA" },
  { image: "sundar-srinivasan", name: "Dr. Sundar Srinivasan", role: "General Manager", company: "Samsung Electronics (R&D), Bangalore", program: "MBA" },
];

export const lpuProgramImage = (id: string) => `${LPU_IMG}/programs/${id}.webp`;

export const LPU_LP: UniversityPageConfig = {
  key: "lpu",
  shortName: "LPU Online",
  disclosure: "Admissions facilitated by eCampus, an Enrollment Partner for LPU Online.",
  heroDisclosure: "eCampus: Enrollment Partner",
  themeClass: "lp-theme-lpu",
  // Exact course names given for the CRM, spacing and dots included: do not tidy them up
  formCourses: [
    "BA",
    "BCA",
    "MA(English)",
    "MA (Sociology)",
    "MA(Political Science)",
    "MA(History)",
    "M.Com",
    "MCA",
    "MBA",
    "M.Sc Mathematics",
    "M.Sc Economics",
    "M.Sc. (Data Science)",
    "BBA",
    "Diploma in Business Administration",
    "Diploma in Computer Applications",
  ],
  fees: {
    description: "Choose a programme to see its total, yearly and semester-wise fee.",
    plans: buildFeePlans(
      LPU_PROGRAMS.map((p) => ({
        id: p.id,
        code: p.title.replace(/\s*\(.*\)$/, ""),
        label: p.name,
        years: p.years,
        perSemester: p.perSemester,
        total: p.perSemester * p.years * 2,
      })),
      {
        location: "Lovely Professional University, Punjab",
        source: "https://www.lpuonline.com/",
        emi: "EMI option available",
        extras: "Includes the ₹2,000 examination fee per semester. The one-time ₹1,000 registration fee is extra. Fees may change, so confirm before applying.",
      },
    ),
  },
  admission: {
    description: "From choosing a programme to your first class on the LMS.",
    steps: [
      { title: "Choose Your Programme", description: "Compare courses, fees and eligibility with a counsellor." },
      { title: "Create Your DEB-ID", description: "A DEB-ID is required to enrol in online programmes." },
      { title: "Submit Application", description: "Fill in the application form and upload your documents." },
      { title: "Pay the Fee", description: "Pay the registration and programme fee online." },
      { title: "Start Learning", description: "Get your enrolment confirmation and LMS access." },
    ],
  },
};

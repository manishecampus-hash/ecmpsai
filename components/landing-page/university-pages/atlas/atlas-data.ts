import type { UniversityPageConfig } from "../shared/types";

// Content of /lp/atlas-online, as published on atlasonline.edu.in (checked December 2026).
// No fee section for now: the university's own pages list different totals for the same programme.

export interface AtlasProgram {
  id: string;
  type: "degree" | "short";
  title: string;
  text: string;
  duration: string;
  format: string;
  gain: string;
}

export const ATLAS_PROGRAMS: AtlasProgram[] = [
  { id: "mba", type: "degree", title: "Online MBA", text: "Pursue a UGC-recognised MBA with industry-aligned learning and future-ready business skills.", duration: "2 Years", format: "Blended", gain: "Leadership-Ready Management Expertise" },
  { id: "bba", type: "degree", title: "Online BBA", text: "Build strong business foundations with a UGC-recognised degree and future-ready skills.", duration: "3 Years", format: "Blended", gain: "Core Business & Management Foundations" },
  { id: "ai-wealth-builder", type: "short", title: "AI Wealth Builder", text: "Build smarter financial strategies with the power of AI insights and modern wealth tools.", duration: "5 Hours", format: "Self-Paced", gain: "Future-Ready Wealth Strategies with AI" },
];

export const ATLAS_LP: UniversityPageConfig = {
  key: "atlas",
  shortName: "ATLAS Online",
  disclosure: "Admissions facilitated by eCampus, an Enrollment Partner for ATLAS Online.",
  heroDisclosure: "eCampus: Enrollment Partner",
  themeClass: "lp-theme-atlas",
  formCourses: ["MBA", "BBA", "AI Wealth Builder"],
  heroCourses: ["MBA", "BBA"],
};

/* ───────────── Accreditation strip ───────────── */

export const ATLAS_ACCREDITATIONS = [
  { id: "1", alt: "Accredited by NAAC ‘A’" },
  { id: "2", alt: "#1 Top Emerging Management University, The Times of India" },
  { id: "3", alt: "Prestigious Education Brand, two times in a row 2024-2025, Marksmen Daily and Republic" },
  { id: "4", alt: "#1 Nationally (Private B-School), Times Now" },
  { id: "5", alt: "#5 B-School India (West Zone), Businessworld" },
  { id: "6", alt: "Excellence in AI Driven Higher Education (Education Summit), Times Now" },
];

/* ───────────── "Led by Visionaries, Built for You" ───────────── */

export interface AtlasLeader {
  id: string;
  team: "advisory" | "leadership";
  name: string;
  role: string;
  company: string;
  /** File in atlas/leaders */
  logo: string;
}

export const ATLAS_LEADERS: AtlasLeader[] = [
  { id: "deepak-parekh", team: "advisory", name: "Deepak Parekh", role: "Former Chairman", company: "HDFC", logo: "logo-deepak-parekh" },
  { id: "anita-dongre", team: "advisory", name: "Anita Dongre", role: "Chief Creative Officer", company: "Anita Dongre", logo: "logo-anita-dongre" },
  { id: "mayank-kumar", team: "advisory", name: "Mayank Kumar", role: "Co-Founder", company: "BorderPlus", logo: "logo-mayank-kumar" },
  { id: "vivek-pandit", team: "advisory", name: "Vivek Pandit", role: "Senior Partner", company: "McKinsey & Company", logo: "logo-vivek-pandit" },
  { id: "keshav-murugesh", team: "advisory", name: "Keshav Murugesh", role: "Group CEO", company: "WNS", logo: "logo-keshav-murugesh" },
  { id: "jamil-katri", team: "advisory", name: "Jamil Katri", role: "Co-Founder & CEO", company: "Uniqus", logo: "logo-jamil-katri" },
  { id: "karan-singh", team: "advisory", name: "Karan Singh", role: "Chairman", company: "Bain & Company", logo: "logo-karan-singh" },
  { id: "anant-goenka", team: "advisory", name: "Anant Goenka", role: "Vice Chairman", company: "CEAT", logo: "logo-anant-goenka" },
  { id: "avani-davda", team: "advisory", name: "Avani Davda", role: "Strategic Advisor", company: "Bain & Company", logo: "logo-avani-davda" },
  { id: "ronnie-screwvala", team: "advisory", name: "Ronnie Screwvala", role: "Founder", company: "RSVP", logo: "logo-ronnie-screwvala" },
  { id: "aryaman-birla", team: "advisory", name: "Aryaman Birla", role: "Director", company: "Aditya Birla Group", logo: "logo-aryaman-birla" },
  { id: "ram-raghavan", team: "advisory", name: "Ram Raghavan", role: "President", company: "Colgate-Palmolive", logo: "logo-ram-raghavan" },
  { id: "sanjay-gurbuxani", team: "advisory", name: "Sanjay Gurbuxani", role: "Vice President", company: "Mondelez International", logo: "logo-sanjay-gurbuxani" },
  { id: "dr-indu-shahani", team: "leadership", name: "Dr. Indu Shahani", role: "Chancellor & Founding President", company: "ATLAS SkillTech University", logo: "logo-atlas" },
  { id: "siddharth-shahani", team: "leadership", name: "Siddharth Shahani", role: "Co-Founder and Executive President", company: "ATLAS SkillTech University", logo: "logo-atlas" },
  { id: "dr-rajan-welukar", team: "leadership", name: "Dr. Rajan Welukar", role: "Vice Chancellor", company: "ATLAS SkillTech University", logo: "logo-atlas" },
];

/* ───────────── Company logos: one image per row ───────────── */

export const ATLAS_PARTNER_ROWS = [
  { id: "row-1", width: 2609, alt: "HDFC Bank, Tech Mahindra, Leaf, TVS, HDFC Life, Acer, Jio, Urban Company, Aditya Birla Capital" },
  { id: "row-2", width: 2361, alt: "BCG, Marsh McLennan, Landor, boAt, Kotak Mahindra Bank, IIFL Securities, Motilal Oswal" },
];

/* ───────────── "Learning Without Limits" ───────────── */

export const ATLAS_LIMITS = {
  text: "Every experience is designed to bring business closer to you. Learn through live projects, industry interactions, masterclasses, and mentorship that prepare you for what's next.",
  stats: [
    { value: "25", label: "Startup Showcases" },
    { value: "60", label: "University Partnerships" },
    { value: "500", label: "Hiring Partners" },
    { value: "1,200", label: "Alumni Start-ups" },
  ],
};

/* ───────────── "ATLAS in the Spotlight" ───────────── */

export interface AtlasArticle {
  id: string;
  title: string;
  alt: string;
  url: string;
  /** Newspaper logo: file name, name, size on the card */
  paper: { logo: string; name: string; width: number; height: number };
}

const ECONOMIC_TIMES = { logo: "logo-economic-times", name: "The Economic Times", width: 121, height: 14 };

export const ATLAS_ARTICLES: AtlasArticle[] = [
  {
    id: "qs-economic-times",
    title: "Mumbai Climbs Seven Places in QS Best Student Cities Rankings 2027, Leads India",
    alt: "Gateway of India and the Taj Mahal Palace hotel seen from the water in Mumbai",
    url: "https://education.economictimes.indiatimes.com/news/industry/mumbai-climbs-seven-places-in-qs-best-student-cities-rankings-2027-leads-india/135265901",
    paper: ECONOMIC_TIMES,
  },
  {
    id: "qs-outlook",
    title: "Mumbai Leads India As The Country's Highest-Ranked Student City In QS Best Student Cities Rankings 2027",
    alt: "Five students talking over an open book outdoors",
    url: "https://www.outlookindia.com/xhub/featured-insights/mumbai-leads-india-as-the-countrys-highest-ranked-student-city-in-qs-best-student-cities-rankings-2027",
    paper: { logo: "logo-outlook", name: "Outlook", width: 86, height: 15 },
  },
  {
    id: "qs-abp",
    title: "Mumbai Enters World's Top 100 Student Cities, Secures 91st Rank in QS Rankings 2027",
    alt: "Aerial view of the Gateway of India and the Mumbai waterfront",
    url: "https://news.abplive.com/education/mumbai-enters-world-s-top-100-student-cities-secures-91st-rank-in-qs-rankings-2027-1874014",
    paper: { logo: "logo-abp", name: "ABP", width: 64, height: 19 },
  },
  {
    id: "ai-mba-economic-times",
    title: "How AI Is Changing What Employers Expect From MBA Graduates",
    alt: "Students listening to a professor in a classroom",
    url: "https://education.economictimes.indiatimes.com/news/industry/how-ai-is-changing-what-employers-expect-from-mba-graduates/136583805",
    paper: ECONOMIC_TIMES,
  },
  {
    id: "admissions-lokmat",
    title: "ATLAS SkillTech University Begins 2027 Admission Process for AI Native Online MBA",
    alt: "Group of students in formals outside ATLAS SkillTech University",
    url: "https://www.lokmat.com/education/atlas-skilltech-university-begins-2027-admission-process-for-ai-native-online-mba-a719/",
    paper: { logo: "logo-lokmat", name: "Lokmat", width: 74, height: 21 },
  },
  {
    id: "career-mid-day",
    title: "Career Growth Should No Longer Require a Career Break, Says Siddharth Shahani",
    alt: "Speaker at an ATLAS SkillTech University podium",
    url: "https://mid-day.com/buzzfeed/article/career-growth-should-no-longer-require-a-career-break-says-siddharth-shahani-11754",
    paper: { logo: "logo-mid-day", name: "Mid-day", width: 77, height: 19 },
  },
];

/* ───────────── "Hear From Our Learners" ───────────── */

export const ATLAS_LEARNERS = [
  { id: "kavish-chopra", name: "Kavish Chopra", batch: "Batch of 2026 - BBA", quote: "The live sessions were insightful! Hearing from SuperYou's founder gave me fresh perspectives on brand-building and the industry" },
  { id: "taj-lav-ahuja", name: "Taj Lav Ahuja", batch: "Batch of 2026 - MBA", quote: "The faculty are supportive, and learning directly from experienced industry experts makes the experience even more valuable" },
  { id: "jayden-fernandes", name: "Jayden Fernandes", batch: "Batch of 2026 - BBA", quote: "There's a lot to learn from the way the programme connects business concepts with real-world experiences" },
  { id: "nathani-ravi-laxman", name: "Nathani Ravi Laxman", batch: "Batch of 2026 - MBA", quote: "Learning about Builder Score and building projects each semester is a great way to gain practical experience" },
  { id: "kulkarni-gauri-abhay", name: "Kulkarni Gauri Abhay", batch: "Batch of 2026 - MBA", quote: "I really enjoyed the experience! Hearing directly from industry experts made the sessions engaging and gave me plenty to take away" },
];

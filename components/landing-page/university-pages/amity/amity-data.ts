import { buildFeePlans } from "../../university-lp-types";
import type { UniversityPageConfig } from "../shared/types";
import { AMITY_IMG } from "../shared/assets";

// Content of /lp/amity-online, as published on amityonline.com (checked December 2026).
// Total fees and durations are the ones on the university's programme cards.

export type AmityLevel = "pg" | "ug";
export type AmityDomain = "Management" | "Technology" | "Arts & Humanities" | "Commerce";

export interface AmityProgram {
  id: string;
  level: AmityLevel;
  domain: AmityDomain;
  title: string;
  months: number;
  fee: number;
  /** Yellow ribbon on the card */
  tag?: string;
  /** Partner chip on the photo: [small line, name] */
  partner?: [string, string];
}

const COLLAB = "In Collaboration with";

export const AMITY_PROGRAMS: AmityProgram[] = [
  { id: "mba-pmi", level: "pg", domain: "Management", title: "MBA with PMI® Certification Pathways", months: 24, fee: 255000, tag: "Trending", partner: ["", "PMI®"] },
  { id: "mba-healthcare", level: "pg", domain: "Management", title: "MBA in Hospital and Healthcare Management", months: 24, fee: 329000, tag: "Trending", partner: [COLLAB, "Medvarsity"] },
  { id: "bca-fintech-ai", level: "ug", domain: "Technology", title: "BCA with specialization in Financial Technology and AI", months: 36, fee: 275000, tag: "Trending", partner: [COLLAB, "Paytm"] },
  { id: "mba-career-restart", level: "pg", domain: "Management", title: "MBA with Career Restart Pathway", months: 24, fee: 350000, tag: "Trending", partner: ["Exclusive Cohort", "For Women"] },
  { id: "mba-construction", level: "pg", domain: "Management", title: "MBA in Construction Project Management (CPM)", months: 24, fee: 449000, tag: "Trending", partner: ["In Association with", "RICS"] },
  { id: "mca-fintech-ai", level: "pg", domain: "Technology", title: "MCA with specialization in Financial Technology and AI", months: 24, fee: 275000, tag: "Trending", partner: [COLLAB, "Paytm"] },
  { id: "mba-logistics", level: "pg", domain: "Management", title: "MBA with Specialization in Logistics and Supply Chain Management", months: 24, fee: 299000, tag: "Trending", partner: [COLLAB, "CII"] },
  { id: "mba-general", level: "pg", domain: "Management", title: "MBA in General Management", months: 24, fee: 225000, tag: "QS Ranked" },
  { id: "mba-dual", level: "pg", domain: "Management", title: "MBA with Dual Specialization", months: 24, fee: 329000, tag: "QS Ranked" },
  { id: "bba-mba", level: "ug", domain: "Management", title: "BBA + MBA Degree Program", months: 54, fee: 402800, tag: "QS Ranked" },
  { id: "bcom-mba", level: "ug", domain: "Commerce", title: "B.Com + MBA Degree Program", months: 54, fee: 323000, tag: "QS Ranked" },
  { id: "bba", level: "ug", domain: "Management", title: "Bachelor of Business Administration (BBA)", months: 36, fee: 199000, tag: "Top UG Program" },
  { id: "mca", level: "pg", domain: "Technology", title: "Master of Computer Applications (MCA)", months: 24, fee: 199000, tag: "Top PG Program" },
  { id: "bca", level: "ug", domain: "Technology", title: "Bachelor of Computer Applications (BCA)", months: 36, fee: 175000, tag: "Top UG Program" },
  { id: "bca-mca", level: "ug", domain: "Technology", title: "BCA + MCA Degree Program", months: 54, fee: 355300 },
  { id: "bcom", level: "ug", domain: "Commerce", title: "Bachelor of Commerce (B.Com)", months: 36, fee: 115000 },
  { id: "bcom-hons", level: "ug", domain: "Commerce", title: "Bachelor of Commerce (B.Com) Honours", months: 36, fee: 175000 },
  { id: "mcom-finance", level: "pg", domain: "Commerce", title: "M.Com in Financial Management", months: 24, fee: 150000 },
  { id: "ba", level: "ug", domain: "Arts & Humanities", title: "Bachelor of Arts (BA)", months: 36, fee: 115000 },
  { id: "ba-jmc", level: "ug", domain: "Arts & Humanities", title: "Bachelor of Arts (BA) Journalism and Mass Communication", months: 36, fee: 190000 },
  { id: "ma-jmc", level: "pg", domain: "Arts & Humanities", title: "Master of Arts (MA) in Journalism and Mass Communication", months: 24, fee: 190000 },
  { id: "ma-public-policy", level: "pg", domain: "Arts & Humanities", title: "Master of Arts (MA) in Public Policy & Governance", months: 24, fee: 150000 },
  { id: "msc-data-science", level: "pg", domain: "Technology", title: "M.Sc Data Science", months: 24, fee: 275000 },
  { id: "mba-business-analytics", level: "pg", domain: "Management", title: "MBA with Specialization in Business Analytics", months: 24, fee: 225000 },
  { id: "mba-digital-marketing", level: "pg", domain: "Management", title: "MBA with Specialization in Digital Marketing Management", months: 24, fee: 225000 },
  { id: "mba-data-science", level: "pg", domain: "Management", title: "MBA with Specialization in Data Science", months: 24, fee: 225000 },
  { id: "mba-international-finance", level: "pg", domain: "Management", title: "MBA with Specialization in International Finance", months: 24, fee: 329000 },
  { id: "mca-cyber-security", level: "pg", domain: "Technology", title: "MCA with Specialization in Cyber Security", months: 24, fee: 275000, partner: [COLLAB, "HCLTech"] },
  { id: "mca-ai-ml", level: "pg", domain: "Technology", title: "MCA with Specialization in Machine Learning and Artificial Intelligence", months: 24, fee: 199000 },
  { id: "bba-data-analytics", level: "ug", domain: "Management", title: "BBA with specialization in Data Analytics", months: 36, fee: 250000, tag: "Top UG Program", partner: [COLLAB, "HCLTech"] },
  { id: "bca-data-science", level: "ug", domain: "Technology", title: "BCA with Specialization in Data Science", months: 36, fee: 175000 },
  { id: "bca-cloud-security", level: "ug", domain: "Technology", title: "BCA with specialization in Cloud and Security", months: 36, fee: 250000, partner: [COLLAB, "TCS iON"] },
];

export const amityProgramImage = (id: string) => `${AMITY_IMG}/programs/${id}.webp`;

export const AMITY_ACCREDITATIONS = [
  { image: "qs", title: "QS Ranked Online MBA 2024", text: "Amity Online is ranked 8th in Asia-Pacific in the 2024 QS Online MBA Rankings - a global recognition for academic strength, learner outcomes, and digital innovation." },
  { image: "wasc", title: "WASC Accreditation (USA)", text: "Accredited by the Western Association of Schools and Colleges (WASC), a globally respected recognition of academic quality." },
  { image: "the", title: "Times Higher Education", text: "Ranked by Times Higher Education for strong graduate employability and employer reputation." },
  { image: "qaa", title: "QAA (UK) Accreditation", text: "Accredited by the UK’s Quality Assurance Agency (QAA), reflecting internationally benchmarked academic standards." },
  { image: "wes", title: "WES Recognition", text: "Recognized by World Education Services (WES) for degree evaluation in Canada and the USA." },
  { image: "nirf", title: "NIRF 22nd rank", text: "Ranked among India’s top universities by the National Institutional Ranking Framework." },
];

/** Articles on amityonline.com's blog */
export const AMITY_ARTICLES = [
  { image: "bca-study-resources", date: "September 15, 2026", title: "Top Study Resources & Platforms That Help Amity Online BCA Students Excel", url: "https://amityonline.com/blog/bca-study-resources-platforms" },
  { image: "bcom-finance", date: "September 15, 2026", title: "Why Students Prefer B.Com at Amity Online for a Career in Finance & Accounting", url: "https://amityonline.com/blog/bcom-online-finance-accounting" },
  { image: "bcom-acca", date: "August 12, 2026", title: "Career Scope after B.Com Finance Integrated with ACCA", url: "https://amityonline.com/blog/career-scope-bcom-finance-acca" },
  { image: "industry-skills", date: "December 7, 2026", title: "How Amity Online Degrees Prepare You for Real Jobs & Industry Skills", url: "https://amityonline.com/blog/online-degrees-prepare-you-for-industry-skills" },
];

/* ───────────── "Everything You're Wondering About—Answered" ───────────── */

export interface AmityAnswer {
  q: string;
  /** Paragraph(s) before the list */
  text: string;
  points?: string[];
  /** Paragraph after the list */
  after?: string;
}

export type AmityGlow = "yellow" | "green" | "blue" | "red";

export interface AmityAudience {
  id: "student" | "parent" | "professional" | "entrepreneur";
  label: string;
  /** Cut-out photo size (amity/answers/<id>.webp) */
  width: number;
  height: number;
  /** Glow of each bubble left and right of the photo, top to bottom */
  left: AmityGlow[];
  right: AmityGlow[];
  /** In reading order: left column first, then right */
  questions: AmityAnswer[];
}

export const AMITY_AUDIENCES: AmityAudience[] = [
  {
    id: "student",
    label: "I’m a Student",
    width: 760,
    height: 1140,
    left: ["yellow", "green", "yellow", "green"],
    right: ["red", "blue", "red", "blue"],
    questions: [
      { q: "Is an online degree as credible as a regular degree?", text: "Yes. The degree you earn is recognised and respected. What’s changing today is not the value of education — but the way education is delivered. Online learning gives you:", points: ["Flexibility", "Industry-relevant skills", "Global exposure", "The ability to learn from anywhere"] },
      { q: "Can I pursue internships, work, or certifications alongside my degree?", text: "Yes — and that’s one of the biggest advantages of online learning. You can:", points: ["Intern", "Freelance", "Build skills", "Pursue certifications", "Gain work experience"], after: "…while completing your degree." },
      { q: "Who do I reach out to if I’m stuck?", text: "Help is always within reach.", points: ["24X7 student support", "Dedicated academic mentors", "Wellness support for stress and balance", "Active student communities for peer help"] },
      { q: "Will I have opportunities beyond India?", text: "Yes. With Amity Online, you become a part of 2.5 lakh+ global learner network spread across 150+ countries. The experience offers international exposure, diverse peer learning, global perspectives, and access to Amity Online Study Abroad pathways designed to support worldwide career opportunities." },
      { q: "Will I miss out on the “college experience”?", text: "Not at all. Amity Online combines digital flexibility with community-driven learning through:", points: ["Live classes", "Faculty interaction", "Peer networking", "Collaborative projects", "Student communities and events"], after: "You learn with people across India and around the world." },
      { q: "Will I still have career opportunities after graduation?", text: "Absolutely. Employers today look for practical skills, adaptability, and digital readiness. Amity Online programs are designed with industry relevance and career outcomes in mind." },
      { q: "What if I’m not academically confident?", text: "You don’t need to have everything figured out on Day 1. The platform is designed to support learners with:", points: ["Guided onboarding", "Easy-to-use LMS", "Faculty support", "Recorded lectures", "Academic resources and peer communities"] },
      { q: "Can I interact with faculty and classmates?", text: "Absolutely. Online learning today is highly collaborative and community driven. Learners can:", points: ["Connect with peers through the BeSocial learning community", "Participate in active discussion forums", "Interact with faculty during live sessions and doubt clearing sessions", "Join webinars, networking events and expert talks", "Collaborate with classmates beyond the virtual classrooms"] },
    ],
  },
  {
    id: "parent",
    label: "I’m a Parent",
    width: 760,
    height: 497,
    left: ["blue", "blue"],
    right: ["yellow", "green", "red"],
    questions: [
      { q: "Will my child get real career opportunities?", text: "Yes. Amity Online focuses strongly on employability and career outcomes through:", points: ["Industry-aligned curriculum", "Career services", "Practical learning", "Industry exposure", "Placement support for eligible programs"] },
      { q: "Is the degree recognised for jobs and higher education?", text: "Yes. Amity Online degrees are UGC-entitled and recognised for employment and further studies as per prevailing regulations." },
      { q: "Is an online degree really worth it for my child?", text: "Online education today is not a compromise — it’s a new model of learning built for the modern world. It offers:", points: ["Flexibility", "Career-focused education", "Global exposure", "Access to technology-enabled learning"], after: "For many students, it creates opportunities that traditional formats cannot." },
      { q: "Will my child stay disciplined in an online format?", text: "The learning experience is structured with:", points: ["Scheduled live classes", "Assignments and deadlines", "Faculty engagement", "Continuous assessments", "Student support systems"], after: "The platform is designed to keep learners engaged and accountable." },
      { q: "Will my child still build confidence and communication skills?", text: "Absolutely. Students regularly participate in:", points: ["Presentations", "Discussions", "Group projects", "Industry interactions", "Collaborative learning experiences"], after: "The environment encourages independent thinking and professional growth." },
    ],
  },
  {
    id: "professional",
    label: "I’m a Working Professional",
    width: 760,
    height: 456,
    left: ["yellow", "green", "blue", "blue"],
    right: ["blue", "blue", "yellow", "green"],
    questions: [
      { q: "Can I realistically study while working full-time?", text: "Yes. The learning experience is built for busy schedules:", points: ["Live + recorded classes", "Weekend flexibility", "Mobile-first learning", "Self-paced access to lectures and assignments"], after: "You learn on your time, without disrupting your career." },
      { q: "Will recruiters value an online degree?", text: "Today, employers increasingly value skills, outcomes, and adaptability. What matters most is:", points: ["What you learn", "How you apply it", "The career growth you demonstrate"], after: "An online degree while working also signals initiative, discipline, and ambition." },
      { q: "What if I've been out of academics for years?", text: "You’re not alone. Many learners return to education after years of working. The platform is designed to be intuitive, guided, and easy to navigate — even if you’re restarting your academic journey." },
      { q: "Will there be practical exposure aligned to my career growth ambitions?", text: "Yes. Online learning today is built around practical, career-ready outcomes. Learners benefit from:", points: ["Real-world projects & practical assignments", "Industry-relevant case studies", "Skill-building aligned to evolving careers", "Exposure to global industry trends"] },
      { q: "Will an online degree actually help my career?", text: "Absolutely. Amity Online programs are designed for professionals looking to grow, switch careers, or move into leadership roles — without pressing pause on work. Many learners use their degree to unlock promotions, salary growth, and new opportunities." },
      { q: "Is this degree valid and recognised?", text: "Yes. Amity Online degrees are UGC-entitled and recognised, making them equivalent to other recognised higher education degrees for employment and further education opportunities." },
      { q: "What kind of career support will I get?", text: "Learners get access to career services including:", points: ["Resume-building support", "Interview preparation", "Career guidance", "Industry sessions", "Placement assistance for eligible programs"] },
      { q: "How interactive is online learning really?", text: "Online learning today goes far beyond recorded videos. Learners participate in live sessions, faculty interactions, collaborative projects, peer discussions, and career workshops." },
    ],
  },
  {
    id: "entrepreneur",
    label: "I’m a budding entrepreneur",
    width: 760,
    height: 790,
    left: ["green", "green", "blue", "green"],
    right: ["blue", "yellow", "blue", "blue"],
    questions: [
      { q: "Can I learn what it takes to build and grow a business?", text: "Absolutely. Building a successful business requires more than passion alone.", points: ["Understand market dynamics and customer needs", "Explore business models and growth strategies", "Learn how to identify opportunities and manage risks", "Build skills relevant to modern startups and businesses"] },
      { q: "Can I connect with other aspiring entrepreneurs?", text: "Entrepreneurship thrives on collaboration. The BeSocial community, discussion forums, webinars, and networking opportunities connect you with ambitious professionals, future founders, and industry experts." },
      { q: "Can I learn from real business success stories and challenges?", text: "Yes, because some of the best business lessons come from real-world experiences. Case studies and business scenarios help you understand how organizations innovate, solve challenges, and achieve sustainable growth." },
      { q: "Are there opportunities to explore global entrepreneurship perspectives?", text: "The future of entrepreneurship is global.", points: ["Be part of a 2.5 lakh+ global learner network", "Learn alongside peers from 130+ countries", "Gain exposure to international business perspectives", "Build connections that support global opportunities"] },
      { q: "Will this help me turn my business idea into reality?", text: "Great businesses start with the right foundation. Amity Online helps you build entrepreneurial thinking, understand business fundamentals, and develop the confidence to turn ideas into opportunities." },
      { q: "Will I develop the skills needed to lead a startup?", text: "Leadership is one of the most valuable entrepreneurial skills. Through practical learning and real-world business scenarios, you'll strengthen decision-making, communication, strategic thinking, and team management capabilities." },
      { q: "Will I gain insights into current business and startup trends?", text: "The business world is constantly evolving—and so is the curriculum.", points: ["Explore emerging startup and industry trends", "Understand changing consumer behavior", "Learn about innovation and digital transformation", "Gain exposure to future-focused business opportunities"] },
      { q: "Will this help me build confidence as a future business leader?", text: "Confidence comes from preparation. By strengthening your critical thinking, leadership, and problem-solving abilities, you'll be better equipped to navigate business challenges and lead with clarity." },
    ],
  },
];

/* ───────────── Page settings ───────────── */

export const AMITY_LP: UniversityPageConfig = {
  key: "amity",
  shortName: "Amity Online",
  disclosure: "Admissions facilitated by eCampus, an Authorised Admission Partner for Amity Online.",
  heroDisclosure: "eCampus: Authorised Admission Partner",
  themeClass: "lp-theme-amity",
  // Exact course names given for the CRM, spacing and dots included: do not tidy them up
  formCourses: [
    "BA",
    "BBA",
    "BCA",
    "BCom",
    "BCom + MBA",
    "BBA + MBA",
    "BCA + MCA",
    "MBA",
    "MCom",
    "MA",
    "MCA",
    "MSc",
  ],
  fees: {
    description: "Choose a programme to see its total, yearly and semester-wise fee.",
    plans: buildFeePlans(
      [
        { id: "mba", code: "MBA", label: "Master of Business Administration", years: 2, total: 225000, perSemester: 56300 },
        { id: "mca", code: "MCA", label: "Master of Computer Applications", years: 2, total: 199000, perSemester: 49800 },
        { id: "mcom", code: "M.Com", label: "M.Com in Financial Management", years: 2, total: 150000, perSemester: 37500 },
        { id: "msc-ds", code: "M.Sc", label: "M.Sc Data Science", years: 2, total: 275000, perSemester: 68800 },
        { id: "ma-jmc", code: "MA", label: "MA in Journalism and Mass Communication", years: 2, total: 190000, perSemester: 47500 },
        { id: "ma-ppg", code: "MA", label: "MA in Public Policy & Governance", years: 2, total: 150000, perSemester: 37500 },
        { id: "bba", code: "BBA", label: "Bachelor of Business Administration", years: 3, total: 199000, perSemester: 33200 },
        { id: "bca", code: "BCA", label: "Bachelor of Computer Applications", years: 3, total: 175000, perSemester: 29200 },
        { id: "bcom", code: "B.Com", label: "Bachelor of Commerce", years: 3, total: 115000, perSemester: 19200 },
        { id: "bcom-hons", code: "B.Com (H)", label: "Bachelor of Commerce, Honours", years: 3, total: 175000, perSemester: 29200 },
        { id: "ba", code: "BA", label: "Bachelor of Arts", years: 3, total: 115000, perSemester: 19200 },
        { id: "ba-jmc", code: "BA JMC", label: "BA Journalism and Mass Communication", years: 3, total: 190000, perSemester: 31700 },
      ],
      {
        location: "Amity University Online",
        source: "https://amityonline.com/",
        emi: "EMI option available",
        extras: "Specialised and partner programmes can cost more. Fees may change, so confirm before applying.",
      },
    ),
  },
  admission: {
    description: "From choosing a programme to your first class online.",
    steps: [
      { title: "Choose Your Programme", description: "Compare courses, fees and eligibility with a counsellor." },
      { title: "Submit Application", description: "Fill in the online application form with your details." },
      { title: "Upload Documents", description: "Share your academic and ID documents for verification." },
      { title: "Pay the Fee", description: "Pay online by semester, year or full programme." },
      { title: "Start Learning", description: "Get your enrolment confirmation and LMS access." },
    ],
  },
};

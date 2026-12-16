/**
 * "Will AI Take My Job?" assessment: every step, question, option and
 * profession profile lives here, so the questionnaire can change without
 * touching the UI. Icons are referenced by name (see components/ai-job-assessment/icons.ts)
 * to keep this file plain data that could later come from an API.
 *
 * Automation values are illustrative estimates used to build a sample report.
 * They are not validated job-loss predictions.
 */

export type IconName =
  | "Code"
  | "Megaphone"
  | "Landmark"
  | "Users"
  | "GraduationCap"
  | "Stethoscope"
  | "Palette"
  | "Handshake"
  | "Truck"
  | "Headphones"
  | "Shapes";

export interface AnswerOption {
  id: string;
  label: string;
  description?: string;
  icon?: IconName;
}

/** Which list of the selected field's profile a question draws its options from */
export type FieldOptionSource = "roles" | "responsibilities" | "skills";

export interface Question {
  id: string;
  /** Sub-heading, only needed when a step holds more than one question */
  label?: string;
  type: "single" | "multi";
  required: boolean;
  /** Multi-select limits */
  min?: number;
  max?: number;
  /** Static options, or options taken from the selected field's profile */
  options: AnswerOption[] | { fromField: FieldOptionSource };
  /** Lets people type their own answer ("Other" card for single, "Add" input for multi) */
  allowCustom?: boolean;
  customPlaceholder?: string;
  /** Hide this question while another answer has one of these values */
  hideWhen?: { questionId: string; values: string[] };
  layout?: "cards" | "list" | "chips";
}

export interface AssessmentStep {
  id: string;
  /** Short name shown next to the progress bar */
  title: string;
  heading: string;
  description: string;
  questions: Question[];
}

/** A responsibility with an illustrative automation level (0–100) */
export interface Responsibility extends AnswerOption {
  automation: number;
  /** Why a person stays essential for this task (used for low-automation tasks) */
  humanTrait?: string;
}

export interface Skill extends AnswerOption {
  futureValue: "high" | "medium" | "low";
}

export interface SkillToDevelop {
  name: string;
  why: string;
  priority: "high" | "medium" | "future";
}

export interface CareerPath {
  title: string;
  why: string;
  skills: string[];
}

export interface CourseLink {
  label: string;
  href: string;
}

export interface FieldProfile {
  id: string;
  label: string;
  icon: IconName;
  /** Starting point for the exposure score before answers adjust it */
  baseExposure: number;
  /** An everyday AI tool worth suggesting in the roadmap */
  aiToolHint: string;
  roles: AnswerOption[];
  responsibilities: Responsibility[];
  skills: Skill[];
  skillsToDevelop: SkillToDevelop[];
  careerPaths: CareerPath[];
  courses: CourseLink[];
}

/* ------------------------------------------------------------------ */
/* Profession profiles                                                 */
/* ------------------------------------------------------------------ */

export const FIELD_PROFILES: FieldProfile[] = [
  {
    id: "software",
    label: "Software Development",
    icon: "Code",
    baseExposure: 55,
    aiToolHint: "GitHub Copilot or ChatGPT",
    roles: [
      { id: "frontend", label: "Frontend Developer" },
      { id: "backend", label: "Backend Developer" },
      { id: "fullstack", label: "Full-Stack Developer" },
      { id: "mobile", label: "Mobile App Developer" },
      { id: "qa", label: "QA / Test Engineer" },
      { id: "devops", label: "DevOps / Cloud Engineer" },
      { id: "data-eng", label: "Data Engineer" },
    ],
    responsibilities: [
      { id: "boilerplate", label: "Writing routine or boilerplate code", automation: 75 },
      { id: "tests", label: "Writing and running test cases", automation: 70 },
      { id: "docs", label: "Writing technical documentation", automation: 72 },
      { id: "deploy", label: "Deploying and monitoring applications", automation: 55 },
      { id: "debug", label: "Debugging and fixing issues", automation: 48 },
      { id: "review", label: "Reviewing other people's code", automation: 42 },
      { id: "architecture", label: "Designing system architecture", automation: 22, humanTrait: "Complex problem-solving" },
      { id: "requirements", label: "Understanding requirements with stakeholders", automation: 15, humanTrait: "Judgment & communication" },
    ],
    skills: [
      { id: "js", label: "JavaScript / TypeScript", futureValue: "medium" },
      { id: "python", label: "Python", futureValue: "high" },
      { id: "frameworks", label: "React / frontend frameworks", futureValue: "medium" },
      { id: "sql", label: "SQL & databases", futureValue: "medium" },
      { id: "cloud", label: "Cloud (AWS / Azure / GCP)", futureValue: "high" },
      { id: "system-design", label: "System design", futureValue: "high" },
      { id: "testing", label: "Testing & QA", futureValue: "medium" },
      { id: "git", label: "Git & CI/CD", futureValue: "medium" },
    ],
    skillsToDevelop: [
      { name: "AI-assisted coding", why: "Ship faster with tools like Copilot and Cursor", priority: "high" },
      { name: "System design", why: "Architecture decisions stay with people", priority: "high" },
      { name: "Cloud & DevOps", why: "Every AI product needs reliable infrastructure", priority: "medium" },
      { name: "Application security", why: "AI-written code still needs secure review", priority: "medium" },
      { name: "Building with LLM APIs", why: "Add AI features to the products you build", priority: "future" },
    ],
    careerPaths: [
      { title: "AI / ML Engineer", why: "Turns your coding base into building AI features", skills: ["Python", "LLM APIs", "Data pipelines"] },
      { title: "Solutions Architect", why: "Grows your design skills into end-to-end system ownership", skills: ["System design", "Cloud", "Communication"] },
      { title: "DevOps / Platform Engineer", why: "Automation-heavy work that AI makes more valuable", skills: ["Cloud", "CI/CD", "Monitoring"] },
    ],
    courses: [
      { label: "Online MCA", href: "/online-mca" },
      { label: "Online BCA", href: "/online-bca" },
      { label: "DBA in Data Science", href: "/doctor-of-business-administration-in-data-science" },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: "Megaphone",
    baseExposure: 58,
    aiToolHint: "ChatGPT or Canva AI",
    roles: [
      { id: "digital", label: "Digital Marketing Executive" },
      { id: "seo", label: "SEO Specialist" },
      { id: "content", label: "Content Writer" },
      { id: "social", label: "Social Media Manager" },
      { id: "performance", label: "Performance Marketer" },
      { id: "brand", label: "Brand Manager" },
      { id: "manager", label: "Marketing Manager" },
    ],
    responsibilities: [
      { id: "copy", label: "Writing content and ad copy", automation: 72 },
      { id: "reports", label: "Building reports and dashboards", automation: 70 },
      { id: "posts", label: "Creating social media posts", automation: 68 },
      { id: "seo-audit", label: "Keyword research and SEO audits", automation: 65 },
      { id: "ads", label: "Running and optimising ad campaigns", automation: 55 },
      { id: "strategy", label: "Planning campaign strategy", automation: 28, humanTrait: "Strategic thinking" },
      { id: "brand-story", label: "Brand positioning and storytelling", automation: 25, humanTrait: "Creativity" },
      { id: "clients", label: "Managing clients and agencies", automation: 15, humanTrait: "Relationships & trust" },
    ],
    skills: [
      { id: "seo", label: "SEO", futureValue: "medium" },
      { id: "writing", label: "Content writing", futureValue: "low" },
      { id: "ads", label: "Google & Meta Ads", futureValue: "medium" },
      { id: "analytics", label: "Marketing analytics", futureValue: "high" },
      { id: "social", label: "Social media management", futureValue: "medium" },
      { id: "email", label: "Email marketing", futureValue: "medium" },
      { id: "brand", label: "Brand strategy", futureValue: "high" },
      { id: "automation", label: "Marketing automation tools", futureValue: "high" },
    ],
    skillsToDevelop: [
      { name: "AI content workflows", why: "Produce more, then edit with your own voice", priority: "high" },
      { name: "Marketing analytics & attribution", why: "Prove what works with data, not guesses", priority: "high" },
      { name: "Marketing automation & CRM", why: "Run personalised journeys at scale", priority: "medium" },
      { name: "Consumer psychology", why: "Insight into people is hard to automate", priority: "medium" },
      { name: "AI-driven personalisation", why: "The next wave of performance marketing", priority: "future" },
    ],
    careerPaths: [
      { title: "Growth Marketing Manager", why: "Combines campaigns, data and experiments", skills: ["Analytics", "Experimentation", "Automation"] },
      { title: "AI Content Strategist", why: "Directs AI tools to produce on-brand content", skills: ["Prompt design", "Editing", "SEO"] },
      { title: "Marketing Analytics Specialist", why: "Turns campaign data into decisions", skills: ["GA4", "Attribution", "Dashboards"] },
    ],
    courses: [
      { label: "Online MBA in Marketing", href: "/online-mba-in-marketing-management" },
      { label: "Digital Marketing & AI Certification", href: "/certification/digital-marketing-ai" },
      { label: "Online BBA", href: "/online-bba" },
    ],
  },
  {
    id: "finance",
    label: "Finance & Accounting",
    icon: "Landmark",
    baseExposure: 62,
    aiToolHint: "Excel Copilot or ChatGPT",
    roles: [
      { id: "accountant", label: "Accountant" },
      { id: "analyst", label: "Financial Analyst" },
      { id: "tax", label: "Tax Consultant" },
      { id: "auditor", label: "Auditor" },
      { id: "accounts-exec", label: "Accounts Executive" },
      { id: "investment", label: "Investment Analyst" },
      { id: "manager", label: "Finance Manager" },
    ],
    responsibilities: [
      { id: "bookkeeping", label: "Data entry and bookkeeping", automation: 85 },
      { id: "reconciliation", label: "Invoice processing and reconciliation", automation: 80 },
      { id: "reports", label: "Preparing financial reports", automation: 65 },
      { id: "tax", label: "Tax filing and compliance", automation: 60 },
      { id: "budgeting", label: "Budgeting and forecasting", automation: 45 },
      { id: "modelling", label: "Financial analysis and modelling", automation: 40 },
      { id: "audit", label: "Audit judgement and risk assessment", automation: 25, humanTrait: "Judgment & accountability" },
      { id: "advising", label: "Advising clients or management", automation: 18, humanTrait: "Trust & advisory" },
    ],
    skills: [
      { id: "tally", label: "Tally / accounting software", futureValue: "low" },
      { id: "excel", label: "Advanced Excel", futureValue: "medium" },
      { id: "gst", label: "GST & taxation", futureValue: "medium" },
      { id: "modelling", label: "Financial modelling", futureValue: "high" },
      { id: "analysis", label: "Financial analysis", futureValue: "high" },
      { id: "bi", label: "Power BI / data visualisation", futureValue: "high" },
      { id: "audit", label: "Audit & compliance", futureValue: "medium" },
      { id: "python", label: "Python for finance", futureValue: "high" },
    ],
    skillsToDevelop: [
      { name: "Financial data analytics", why: "Power BI and SQL turn numbers into insight", priority: "high" },
      { name: "Finance automation tools", why: "Let RPA and AI handle routine entries", priority: "high" },
      { name: "Financial planning & advisory", why: "Advice and judgment stay human", priority: "medium" },
      { name: "Risk & regulatory compliance", why: "Accountability can't be handed to a tool", priority: "medium" },
      { name: "FinTech & digital payments", why: "Where finance hiring is growing fastest", priority: "future" },
    ],
    careerPaths: [
      { title: "FinTech Analyst", why: "Applies finance knowledge to digital products", skills: ["Automation", "Data analysis", "Python"] },
      { title: "FP&A Manager", why: "Moves you from recording numbers to planning with them", skills: ["Forecasting", "Modelling", "Business partnering"] },
      { title: "Risk & Compliance Analyst", why: "Judgment-heavy work that grows with regulation", skills: ["Risk frameworks", "Audit", "Reporting"] },
    ],
    courses: [
      { label: "Online MBA in Finance", href: "/online-mba-in-finance-management" },
      { label: "Online M.Com", href: "/online-mcom" },
      { label: "DBA in Finance", href: "/doctor-of-business-administration-in-finance" },
    ],
  },
  {
    id: "hr",
    label: "Human Resources",
    icon: "Users",
    baseExposure: 55,
    aiToolHint: "ChatGPT or an AI screening tool",
    roles: [
      { id: "hr-exec", label: "HR Executive" },
      { id: "recruiter", label: "Recruiter / Talent Acquisition" },
      { id: "hrbp", label: "HR Business Partner" },
      { id: "payroll", label: "Payroll Specialist" },
      { id: "ld", label: "L&D Specialist" },
      { id: "manager", label: "HR Manager" },
    ],
    responsibilities: [
      { id: "scheduling", label: "Scheduling interviews", automation: 85 },
      { id: "screening", label: "Screening resumes", automation: 80 },
      { id: "payroll", label: "Processing payroll", automation: 78 },
      { id: "onboarding-docs", label: "Onboarding paperwork and records", automation: 70 },
      { id: "jd", label: "Writing job descriptions", automation: 65 },
      { id: "planning", label: "Workforce planning and strategy", automation: 25, humanTrait: "Strategic thinking" },
      { id: "engagement", label: "Employee engagement and culture", automation: 20, humanTrait: "Empathy & culture" },
      { id: "grievances", label: "Handling grievances and conflicts", automation: 12, humanTrait: "Empathy & judgment" },
    ],
    skills: [
      { id: "recruitment", label: "Recruitment & sourcing", futureValue: "medium" },
      { id: "hrms", label: "HRMS tools", futureValue: "medium" },
      { id: "payroll", label: "Payroll & statutory compliance", futureValue: "low" },
      { id: "relations", label: "Employee relations", futureValue: "high" },
      { id: "communication", label: "Communication", futureValue: "high" },
      { id: "analytics", label: "HR analytics", futureValue: "high" },
      { id: "labour-law", label: "Labour law", futureValue: "medium" },
      { id: "ld", label: "Training programme design", futureValue: "medium" },
    ],
    skillsToDevelop: [
      { name: "HR analytics", why: "Use people data to back every decision", priority: "high" },
      { name: "AI recruiting tools", why: "Screen and schedule in minutes, not days", priority: "high" },
      { name: "Change management", why: "Teams need guidance as AI changes their work", priority: "medium" },
      { name: "Employee experience design", why: "Culture and wellbeing stay human-led", priority: "medium" },
      { name: "Responsible AI in HR", why: "Fair, bias-aware use of AI in hiring", priority: "future" },
    ],
    careerPaths: [
      { title: "People Analytics Lead", why: "Brings data to hiring, retention and performance", skills: ["HR analytics", "Excel / BI", "Storytelling"] },
      { title: "HR Business Partner", why: "Advises leaders on people strategy", skills: ["Strategy", "Employee relations", "Change"] },
      { title: "Talent Strategy Manager", why: "Designs hiring with AI tools in the loop", skills: ["Employer branding", "AI tools", "Planning"] },
    ],
    courses: [
      { label: "Online MBA in HR", href: "/online-mba-in-hr-management" },
      { label: "Online BBA", href: "/online-bba" },
      { label: "Online MA", href: "/online-ma" },
    ],
  },
  {
    id: "education",
    label: "Education & Training",
    icon: "GraduationCap",
    baseExposure: 38,
    aiToolHint: "ChatGPT or Gemini",
    roles: [
      { id: "teacher", label: "School Teacher" },
      { id: "lecturer", label: "College Lecturer" },
      { id: "tutor", label: "Tutor / Coaching Faculty" },
      { id: "trainer", label: "Corporate Trainer" },
      { id: "id", label: "Instructional Designer" },
      { id: "counsellor", label: "Academic Counsellor" },
    ],
    responsibilities: [
      { id: "admin", label: "Administrative records and reports", automation: 75 },
      { id: "grading", label: "Creating tests and grading", automation: 70 },
      { id: "lesson-plans", label: "Preparing lesson plans and material", automation: 55 },
      { id: "curriculum", label: "Designing curriculum", automation: 35 },
      { id: "teaching", label: "Teaching and explaining concepts", automation: 30, humanTrait: "Communication" },
      { id: "parents", label: "Talking with parents or stakeholders", automation: 25, humanTrait: "Trust & relationships" },
      { id: "engagement", label: "Keeping learners engaged", automation: 15, humanTrait: "Empathy" },
      { id: "mentoring", label: "Mentoring and guiding students", automation: 12, humanTrait: "Mentorship" },
    ],
    skills: [
      { id: "subject", label: "Subject expertise", futureValue: "high" },
      { id: "classroom", label: "Classroom management", futureValue: "medium" },
      { id: "communication", label: "Communication", futureValue: "high" },
      { id: "digital", label: "Digital teaching tools", futureValue: "medium" },
      { id: "curriculum", label: "Curriculum design", futureValue: "medium" },
      { id: "assessment", label: "Assessment design", futureValue: "medium" },
      { id: "mentoring", label: "Mentoring", futureValue: "high" },
      { id: "content", label: "Content creation", futureValue: "medium" },
    ],
    skillsToDevelop: [
      { name: "AI tools for teaching", why: "Cut prep and grading time in half", priority: "high" },
      { name: "Online course design", why: "Reach learners beyond the classroom", priority: "high" },
      { name: "Learning analytics", why: "Spot who needs help, earlier", priority: "medium" },
      { name: "Coaching & mentoring", why: "The most human part of teaching", priority: "medium" },
      { name: "EdTech product skills", why: "Schools and EdTech firms need educators who build", priority: "future" },
    ],
    careerPaths: [
      { title: "Instructional Designer", why: "Builds courses that blend AI tools and teaching", skills: ["Curriculum design", "AI tools", "Storyboarding"] },
      { title: "EdTech Content Specialist", why: "Creates learning content for digital platforms", skills: ["Content creation", "Assessment", "Video"] },
      { title: "Academic Coordinator", why: "Leads teachers and programmes", skills: ["Planning", "Mentoring", "Communication"] },
    ],
    courses: [
      { label: "Online MA", href: "/online-ma" },
      { label: "Online MBA", href: "/online-mba" },
    ],
  },
  {
    id: "healthcare",
    label: "Healthcare",
    icon: "Stethoscope",
    baseExposure: 30,
    aiToolHint: "an AI documentation assistant",
    roles: [
      { id: "doctor", label: "Doctor / Physician" },
      { id: "nurse", label: "Nurse" },
      { id: "pharmacist", label: "Pharmacist" },
      { id: "lab", label: "Medical Lab Technician" },
      { id: "admin", label: "Healthcare Administrator" },
      { id: "coder", label: "Medical Coder / Billing" },
    ],
    responsibilities: [
      { id: "scheduling", label: "Appointment scheduling", automation: 82 },
      { id: "billing", label: "Billing and insurance coding", automation: 80 },
      { id: "records", label: "Medical documentation and records", automation: 75 },
      { id: "reports", label: "Analysing lab or diagnostic reports", automation: 50 },
      { id: "operations", label: "Managing hospital operations", automation: 35 },
      { id: "diagnosis", label: "Diagnosis and treatment decisions", automation: 20, humanTrait: "Clinical judgment" },
      { id: "counselling", label: "Counselling patients and families", automation: 10, humanTrait: "Empathy" },
      { id: "care", label: "Direct patient care", automation: 8, humanTrait: "Hands-on care" },
    ],
    skills: [
      { id: "clinical", label: "Clinical knowledge", futureValue: "high" },
      { id: "care", label: "Patient care", futureValue: "high" },
      { id: "documentation", label: "Medical documentation", futureValue: "low" },
      { id: "emr", label: "Healthcare IT / EMR", futureValue: "medium" },
      { id: "coding", label: "Medical coding", futureValue: "low" },
      { id: "pharma", label: "Pharmacology", futureValue: "medium" },
      { id: "management", label: "Healthcare management", futureValue: "high" },
      { id: "empathy", label: "Communication & empathy", futureValue: "high" },
    ],
    skillsToDevelop: [
      { name: "Health informatics & EMR", why: "Digital records are now the default", priority: "high" },
      { name: "Healthcare operations", why: "Hospitals need managers who understand care", priority: "high" },
      { name: "AI-assisted diagnostics", why: "Know how to check and use AI findings", priority: "medium" },
      { name: "Patient data privacy", why: "Trust depends on handling data well", priority: "medium" },
      { name: "Telemedicine & digital health", why: "Care is moving online", priority: "future" },
    ],
    careerPaths: [
      { title: "Health Informatics Specialist", why: "Connects clinical work with digital systems", skills: ["EMR", "Data", "Workflows"] },
      { title: "Healthcare Operations Manager", why: "Runs the business side of care", skills: ["Operations", "Leadership", "Finance basics"] },
      { title: "Digital Health Consultant", why: "Helps providers adopt telemedicine and AI", skills: ["Digital health", "Change", "Compliance"] },
    ],
    courses: [
      { label: "DBA in Healthcare Management", href: "/doctor-of-business-administration-in-healthcare-management" },
      { label: "Online MBA", href: "/online-mba" },
    ],
  },
  {
    id: "design",
    label: "Design & Creative",
    icon: "Palette",
    baseExposure: 55,
    aiToolHint: "Figma AI or Adobe Firefly",
    roles: [
      { id: "graphic", label: "Graphic Designer" },
      { id: "uiux", label: "UI/UX Designer" },
      { id: "video", label: "Video Editor" },
      { id: "illustrator", label: "Illustrator" },
      { id: "motion", label: "Motion Designer" },
      { id: "product", label: "Product Designer" },
    ],
    responsibilities: [
      { id: "resizing", label: "Resizing and adapting assets", automation: 82 },
      { id: "creatives", label: "Creating social media creatives", automation: 68 },
      { id: "editing", label: "Photo and video editing", automation: 62 },
      { id: "mockups", label: "Creating mockups and variations", automation: 55 },
      { id: "systems", label: "Building design systems", automation: 40 },
      { id: "research", label: "User research and testing", automation: 25, humanTrait: "Empathy & insight" },
      { id: "direction", label: "Concepts and creative direction", automation: 25, humanTrait: "Creativity" },
      { id: "presenting", label: "Presenting ideas to clients", automation: 18, humanTrait: "Persuasion" },
    ],
    skills: [
      { id: "tools", label: "Figma / Adobe tools", futureValue: "medium" },
      { id: "visual", label: "Visual design", futureValue: "medium" },
      { id: "ux-research", label: "UX research", futureValue: "high" },
      { id: "prototyping", label: "Prototyping", futureValue: "medium" },
      { id: "motion", label: "Motion graphics", futureValue: "medium" },
      { id: "branding", label: "Branding", futureValue: "high" },
      { id: "storytelling", label: "Visual storytelling", futureValue: "high" },
      { id: "design-thinking", label: "Design thinking", futureValue: "high" },
    ],
    skillsToDevelop: [
      { name: "AI design tools", why: "Explore ten directions in the time of one", priority: "high" },
      { name: "UX strategy & research", why: "Knowing users is what AI can't do for you", priority: "high" },
      { name: "Product thinking", why: "Design for business outcomes, not just screens", priority: "medium" },
      { name: "Creative direction", why: "Someone still decides what good looks like", priority: "medium" },
      { name: "Designing AI products", why: "New interfaces need new design patterns", priority: "future" },
    ],
    careerPaths: [
      { title: "Product Designer", why: "Owns the full experience, not just visuals", skills: ["UX research", "Prototyping", "Product thinking"] },
      { title: "Creative Director", why: "Leads ideas and judges quality across tools", skills: ["Branding", "Storytelling", "Leadership"] },
      { title: "AI Design Specialist", why: "Builds fast, on-brand workflows with generative tools", skills: ["Generative AI", "Visual design", "Systems"] },
    ],
    courses: [
      { label: "Digital Marketing & AI Certification", href: "/certification/digital-marketing-ai" },
      { label: "Online MA in Journalism & Mass Comm.", href: "/online-majmc" },
      { label: "Online MBA", href: "/online-mba" },
    ],
  },
  {
    id: "sales",
    label: "Sales & Business Development",
    icon: "Handshake",
    baseExposure: 45,
    aiToolHint: "an AI-powered CRM assistant",
    roles: [
      { id: "exec", label: "Sales Executive" },
      { id: "inside", label: "Inside Sales Representative" },
      { id: "bdm", label: "Business Development Manager" },
      { id: "kam", label: "Key Account Manager" },
      { id: "presales", label: "Pre-Sales Consultant" },
      { id: "manager", label: "Sales Manager" },
    ],
    responsibilities: [
      { id: "crm", label: "Updating CRM and sales reports", automation: 78 },
      { id: "followups", label: "Sending follow-up emails", automation: 72 },
      { id: "prospecting", label: "Lead research and prospecting", automation: 70 },
      { id: "proposals", label: "Preparing proposals and quotes", automation: 55 },
      { id: "demos", label: "Product demos and presentations", automation: 30 },
      { id: "planning", label: "Sales strategy and territory planning", automation: 28, humanTrait: "Strategic thinking" },
      { id: "closing", label: "Negotiating and closing deals", automation: 15, humanTrait: "Negotiation" },
      { id: "relationships", label: "Building client relationships", automation: 10, humanTrait: "Trust & relationships" },
    ],
    skills: [
      { id: "negotiation", label: "Negotiation", futureValue: "high" },
      { id: "communication", label: "Communication", futureValue: "high" },
      { id: "crm", label: "CRM tools", futureValue: "medium" },
      { id: "leads", label: "Lead generation", futureValue: "medium" },
      { id: "product", label: "Product knowledge", futureValue: "medium" },
      { id: "analytics", label: "Sales analytics", futureValue: "high" },
      { id: "relationships", label: "Relationship management", futureValue: "high" },
      { id: "cold-calling", label: "Cold calling", futureValue: "low" },
    ],
    skillsToDevelop: [
      { name: "AI sales tools", why: "Research and follow up in minutes", priority: "high" },
      { name: "Sales analytics & forecasting", why: "Back your pipeline with data", priority: "high" },
      { name: "Consultative selling", why: "Solve problems, not just pitch products", priority: "medium" },
      { name: "Account strategy", why: "Grow the clients you already have", priority: "medium" },
      { name: "Social selling & personal brand", why: "Buyers research you before they call", priority: "future" },
    ],
    careerPaths: [
      { title: "Growth & CRM Specialist", why: "Uses automation to run smarter pipelines", skills: ["CRM automation", "Insights", "Negotiation"] },
      { title: "Key Account Director", why: "Owns the most important relationships", skills: ["Account strategy", "Negotiation", "Leadership"] },
      { title: "Revenue Operations Analyst", why: "Connects sales data, tools and process", skills: ["Analytics", "CRM", "Forecasting"] },
    ],
    courses: [
      { label: "Online MBA in Marketing", href: "/online-mba-in-marketing-management" },
      { label: "Online MBA", href: "/online-mba" },
      { label: "Online BBA", href: "/online-bba" },
    ],
  },
  {
    id: "operations",
    label: "Operations & Supply Chain",
    icon: "Truck",
    baseExposure: 55,
    aiToolHint: "Excel Copilot or ChatGPT",
    roles: [
      { id: "ops-exec", label: "Operations Executive" },
      { id: "scm-analyst", label: "Supply Chain Analyst" },
      { id: "logistics", label: "Logistics Coordinator" },
      { id: "procurement", label: "Procurement Specialist" },
      { id: "inventory", label: "Inventory Manager" },
      { id: "manager", label: "Operations Manager" },
    ],
    responsibilities: [
      { id: "orders", label: "Order processing and documentation", automation: 80 },
      { id: "inventory", label: "Tracking and updating inventory", automation: 78 },
      { id: "vendors-followup", label: "Following up with vendors", automation: 60 },
      { id: "forecasting", label: "Demand forecasting", automation: 55 },
      { id: "process", label: "Improving processes", automation: 30 },
      { id: "negotiation", label: "Negotiating with vendors", automation: 20, humanTrait: "Negotiation" },
      { id: "escalations", label: "Handling disruptions and escalations", automation: 18, humanTrait: "Problem-solving" },
      { id: "team", label: "Managing teams and shifts", automation: 15, humanTrait: "Leadership" },
    ],
    skills: [
      { id: "planning", label: "Supply chain planning", futureValue: "high" },
      { id: "erp", label: "ERP (SAP, Oracle etc.)", futureValue: "medium" },
      { id: "excel", label: "Excel & reporting", futureValue: "medium" },
      { id: "vendors", label: "Vendor management", futureValue: "medium" },
      { id: "lean", label: "Lean / Six Sigma", futureValue: "high" },
      { id: "logistics", label: "Logistics", futureValue: "medium" },
      { id: "data", label: "Data analysis", futureValue: "high" },
      { id: "negotiation", label: "Negotiation", futureValue: "high" },
    ],
    skillsToDevelop: [
      { name: "Supply chain analytics", why: "Plan with data instead of spreadsheets", priority: "high" },
      { name: "ERP & automation tools", why: "Let systems handle routine updates", priority: "high" },
      { name: "Lean / Six Sigma", why: "Process thinking that AI can't replace", priority: "medium" },
      { name: "Strategic sourcing", why: "Better vendors, better margins", priority: "medium" },
      { name: "AI demand forecasting", why: "The next standard in planning", priority: "future" },
    ],
    careerPaths: [
      { title: "Supply Chain Analyst", why: "Uses data to plan stock and routes", skills: ["Analytics", "Forecasting", "ERP"] },
      { title: "Procurement Manager", why: "Owns sourcing and vendor strategy", skills: ["Negotiation", "Sourcing", "Cost analysis"] },
      { title: "Operations Excellence Lead", why: "Drives process improvement across teams", skills: ["Lean", "Automation", "Leadership"] },
    ],
    courses: [
      { label: "Online MBA in Supply Chain", href: "/online-mba-in-supply-chain-management" },
      { label: "Online BBA", href: "/online-bba" },
    ],
  },
  {
    id: "support",
    label: "Customer Support",
    icon: "Headphones",
    baseExposure: 68,
    aiToolHint: "an AI help-desk assistant",
    roles: [
      { id: "exec", label: "Customer Support Executive" },
      { id: "call-centre", label: "Call Centre Agent" },
      { id: "tech-support", label: "Technical Support Engineer" },
      { id: "csm", label: "Customer Success Manager" },
      { id: "lead", label: "Support Team Lead" },
    ],
    responsibilities: [
      { id: "faq", label: "Answering common queries", automation: 85 },
      { id: "tickets", label: "Logging and tagging tickets", automation: 82 },
      { id: "scripts", label: "Following standard scripts", automation: 80 },
      { id: "troubleshooting", label: "Troubleshooting technical issues", automation: 50 },
      { id: "feedback", label: "Analysing feedback and trends", automation: 45 },
      { id: "training", label: "Training new team members", automation: 30, humanTrait: "Coaching" },
      { id: "escalations", label: "Handling escalations and upset customers", automation: 20, humanTrait: "Empathy" },
      { id: "relationships", label: "Building customer relationships", automation: 15, humanTrait: "Trust & relationships" },
    ],
    skills: [
      { id: "communication", label: "Communication", futureValue: "high" },
      { id: "problem-solving", label: "Problem solving", futureValue: "high" },
      { id: "ticketing", label: "CRM / ticketing tools", futureValue: "medium" },
      { id: "product", label: "Product knowledge", futureValue: "medium" },
      { id: "empathy", label: "Empathy", futureValue: "high" },
      { id: "technical", label: "Technical troubleshooting", futureValue: "medium" },
      { id: "languages", label: "Multiple languages", futureValue: "medium" },
      { id: "data-entry", label: "Data entry", futureValue: "low" },
    ],
    skillsToDevelop: [
      { name: "Working with AI chatbots", why: "Handle the cases bots can't", priority: "high" },
      { name: "Customer success & retention", why: "Keep customers, not just close tickets", priority: "high" },
      { name: "Product & technical depth", why: "Solve the hard problems AI escalates", priority: "medium" },
      { name: "CX analytics", why: "Find the root causes behind tickets", priority: "medium" },
      { name: "Conversation design", why: "Shape how AI assistants talk to customers", priority: "future" },
    ],
    careerPaths: [
      { title: "Customer Success Manager", why: "Moves from answering to growing accounts", skills: ["Relationships", "Product depth", "Renewals"] },
      { title: "CX Analyst", why: "Turns ticket data into product fixes", skills: ["Analytics", "Reporting", "Insights"] },
      { title: "Conversation Designer", why: "Writes and tunes AI support flows", skills: ["Writing", "Chatbot tools", "Empathy"] },
    ],
    courses: [
      { label: "Online BBA", href: "/online-bba" },
      { label: "Online MBA", href: "/online-mba" },
    ],
  },
  {
    id: "other",
    label: "Other",
    icon: "Shapes",
    baseExposure: 50,
    aiToolHint: "ChatGPT or Microsoft Copilot",
    roles: [
      { id: "individual", label: "Individual Contributor" },
      { id: "lead", label: "Team Lead / Supervisor" },
      { id: "manager", label: "Manager" },
      { id: "owner", label: "Business Owner" },
      { id: "freelancer", label: "Freelancer / Consultant" },
    ],
    responsibilities: [
      { id: "data-entry", label: "Data entry and documentation", automation: 80 },
      { id: "emails", label: "Emails and routine communication", automation: 65 },
      { id: "reports", label: "Preparing reports and presentations", automation: 65 },
      { id: "research", label: "Research and gathering information", automation: 60 },
      { id: "analysis", label: "Analysing information to make decisions", automation: 35 },
      { id: "planning", label: "Planning and strategy", automation: 25, humanTrait: "Strategic thinking" },
      { id: "clients", label: "Working with clients or customers", automation: 20, humanTrait: "Relationships" },
      { id: "people", label: "Managing people", automation: 15, humanTrait: "Leadership" },
    ],
    skills: [
      { id: "communication", label: "Communication", futureValue: "high" },
      { id: "office", label: "MS Office / Google Workspace", futureValue: "medium" },
      { id: "data", label: "Data analysis", futureValue: "high" },
      { id: "project", label: "Project management", futureValue: "high" },
      { id: "leadership", label: "Leadership", futureValue: "high" },
      { id: "problem-solving", label: "Problem solving", futureValue: "high" },
      { id: "domain", label: "Domain expertise", futureValue: "medium" },
      { id: "digital", label: "Digital tools", futureValue: "medium" },
    ],
    skillsToDevelop: [
      { name: "AI productivity tools", why: "Save hours on writing, research and reports", priority: "high" },
      { name: "Data literacy", why: "Read and question numbers with confidence", priority: "high" },
      { name: "Project management", why: "Coordinating work stays a human job", priority: "medium" },
      { name: "Leadership & communication", why: "People follow people, not tools", priority: "medium" },
      { name: "AI fundamentals", why: "Understand what AI can and can't do", priority: "future" },
    ],
    careerPaths: [
      { title: "Project Manager", why: "Coordinates people, timelines and AI tools", skills: ["Planning", "Communication", "Risk"] },
      { title: "Business Analyst", why: "Turns data and needs into clear decisions", skills: ["Data analysis", "Documentation", "Stakeholders"] },
      { title: "Operations Lead", why: "Runs teams and processes end to end", skills: ["Process", "Leadership", "Automation"] },
    ],
    courses: [
      { label: "Online MBA", href: "/online-mba" },
      { label: "Online BBA", href: "/online-bba" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Static options                                                      */
/* ------------------------------------------------------------------ */

export const EXPERIENCE_OPTIONS: AnswerOption[] = [
  { id: "fresher", label: "Fresher", description: "Student or no work experience yet" },
  { id: "lt1", label: "Less than 1 year" },
  { id: "1-2", label: "1–2 years" },
  { id: "3-5", label: "3–5 years" },
  { id: "6-10", label: "6–10 years" },
  { id: "10+", label: "More than 10 years" },
];

export const AI_FREQUENCY_OPTIONS: AnswerOption[] = [
  { id: "daily", label: "Every day" },
  { id: "weekly", label: "A few times a week" },
  { id: "occasionally", label: "Occasionally" },
  { id: "rarely", label: "Rarely" },
  { id: "never", label: "I haven't used AI tools yet" },
];

export const AI_TOOL_OPTIONS: AnswerOption[] = [
  { id: "chatgpt", label: "ChatGPT" },
  { id: "gemini", label: "Google Gemini" },
  { id: "copilot", label: "Microsoft Copilot" },
  { id: "github-copilot", label: "GitHub Copilot" },
  { id: "claude", label: "Claude" },
  { id: "perplexity", label: "Perplexity" },
  { id: "canva", label: "Canva AI" },
  { id: "image", label: "Midjourney / image tools" },
  { id: "notion", label: "Notion AI" },
];

export const COMPLEXITY_OPTIONS: AnswerOption[] = [
  { id: "repetitive", label: "Repetitive", description: "Mostly rule-based tasks that follow the same steps" },
  { id: "analytical", label: "Analytical", description: "Working with data, numbers and reports" },
  { id: "problem-solving", label: "Problem-solving", description: "New issues to figure out most days" },
  { id: "creative", label: "Creative", description: "Producing original ideas, designs or content" },
  { id: "strategic", label: "Strategic", description: "Planning, making decisions and leading people" },
];

export const GOAL_OPTIONS: AnswerOption[] = [
  { id: "grow", label: "Grow in my current role" },
  { id: "leadership", label: "Move into a leadership role" },
  { id: "switch", label: "Switch to a new career" },
  { id: "ai-role", label: "Move into an AI or tech-focused role" },
  { id: "salary", label: "Earn a higher salary" },
  { id: "business", label: "Start my own business" },
  { id: "degree", label: "Earn a degree or certification" },
  { id: "remote", label: "Work remotely or freelance" },
];

/* ------------------------------------------------------------------ */
/* Steps                                                               */
/* ------------------------------------------------------------------ */

export const FIELD_QUESTION_ID = "field";

export const ASSESSMENT_STEPS: AssessmentStep[] = [
  {
    id: "field",
    title: "Professional Field",
    heading: "Which field do you work in?",
    description: "Pick the area closest to your work. We'll tailor the next questions to it.",
    questions: [
      {
        id: FIELD_QUESTION_ID,
        type: "single",
        required: true,
        options: FIELD_PROFILES.filter((f) => f.id !== "other").map(({ id, label, icon }) => ({ id, label, icon })),
        allowCustom: true,
        customPlaceholder: "Type your field, e.g. Law, Real Estate",
        layout: "cards",
      },
    ],
  },
  {
    id: "role",
    title: "Current Role",
    heading: "What's your current job role?",
    description: "Choose the role that best matches what you do today.",
    questions: [
      {
        id: "role",
        type: "single",
        required: true,
        options: { fromField: "roles" },
        allowCustom: true,
        customPlaceholder: "Type your job title",
        layout: "list",
      },
    ],
  },
  {
    id: "experience",
    title: "Experience",
    heading: "How much work experience do you have?",
    description: "Include internships and part-time work in your field.",
    questions: [
      { id: "experience", type: "single", required: true, options: EXPERIENCE_OPTIONS, layout: "list" },
    ],
  },
  {
    id: "responsibilities",
    title: "Daily Work",
    heading: "What do you spend most of your working day on?",
    description: "Select 2 to 6 tasks. Add your own if something is missing.",
    questions: [
      {
        id: "responsibilities",
        type: "multi",
        required: true,
        min: 2,
        max: 6,
        options: { fromField: "responsibilities" },
        allowCustom: true,
        customPlaceholder: "Add another task",
        layout: "list",
      },
    ],
  },
  {
    id: "skills",
    title: "Current Skills",
    heading: "Which skills do you use confidently today?",
    description: "Select at least 2. These shape your strengths and the skills we suggest next.",
    questions: [
      {
        id: "skills",
        type: "multi",
        required: true,
        min: 2,
        options: { fromField: "skills" },
        allowCustom: true,
        customPlaceholder: "Add another skill",
        layout: "chips",
      },
    ],
  },
  {
    id: "ai-usage",
    title: "AI Tool Usage",
    heading: "How often do you use AI tools at work?",
    description: "Be honest. There are no wrong answers here.",
    questions: [
      { id: "aiFrequency", type: "single", required: true, options: AI_FREQUENCY_OPTIONS, layout: "list" },
      {
        id: "aiTools",
        label: "Which tools have you used? (optional)",
        type: "multi",
        required: false,
        options: AI_TOOL_OPTIONS,
        allowCustom: true,
        customPlaceholder: "Add another tool",
        hideWhen: { questionId: "aiFrequency", values: ["never"] },
        layout: "chips",
      },
    ],
  },
  {
    id: "complexity",
    title: "Work Complexity",
    heading: "Which best describes most of your work?",
    description: "Think about where most of your time goes in a typical week.",
    questions: [
      { id: "complexity", type: "single", required: true, options: COMPLEXITY_OPTIONS, layout: "list" },
    ],
  },
  {
    id: "goals",
    title: "Career Goals",
    heading: "What are your career goals for the next few years?",
    description: "Select up to 3.",
    questions: [
      {
        id: "goals",
        type: "multi",
        required: true,
        min: 1,
        max: 3,
        options: GOAL_OPTIONS,
        allowCustom: true,
        customPlaceholder: "Add your own goal",
        layout: "chips",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Analysis stages and report copy                                     */
/* ------------------------------------------------------------------ */

/* Sample answers for the blurred report shown behind the questions */
export const PREVIEW_ANSWERS: Record<string, string[]> = {
  field: ["marketing"],
  role: ["manager"],
  experience: ["3-5"],
  responsibilities: ["copy", "reports", "strategy", "clients"],
  skills: ["seo", "analytics", "brand"],
  aiFrequency: ["occasionally"],
  aiTools: ["chatgpt"],
  complexity: ["analytical"],
  goals: ["grow", "leadership"],
};

export const ANALYSIS_STAGES = [
  "Analyzing your professional profile",
  "Evaluating AI exposure",
  "Identifying your skill gaps",
  "Exploring future career opportunities",
  "Preparing your personalized report",
];

export const EXPOSURE_BANDS = [
  {
    id: "low",
    upTo: 35,
    label: "Low exposure",
    outlook: "Stable",
    summary: "AI is more likely to assist your work than replace it. Most of what you do relies on judgment and people.",
  },
  {
    id: "moderate",
    upTo: 60,
    label: "Moderate exposure",
    outlook: "Evolving",
    summary: "Parts of your work will be automated, and your role will shift toward the tasks that need you most.",
  },
  {
    id: "high",
    upTo: 100,
    label: "High exposure",
    outlook: "Transforming",
    summary: "Many routine tasks in your role can be done by AI. Building new skills now keeps you ahead of the change.",
  },
] as const;

export const READINESS_LEVELS = [
  { upTo: 39, label: "Getting started" },
  { upTo: 69, label: "Building momentum" },
  { upTo: 100, label: "Future-ready" },
] as const;

/** Scoring inputs: illustrative weights, tune freely */
export const SCORING = {
  /** Used for tasks people add themselves */
  customTaskAutomation: 45,
  complexityAdjust: { repetitive: 10, analytical: 4, "problem-solving": -6, creative: -8, strategic: -12 } as Record<string, number>,
  experienceAdjust: { fresher: 3, lt1: 2, "1-2": 1, "3-5": 0, "6-10": -2, "10+": -4 } as Record<string, number>,
  aiFrequencyReadiness: { daily: 40, weekly: 32, occasionally: 22, rarely: 10, never: 0 } as Record<string, number>,
};

/** How a goal reads at the end of a sentence ("…to grow in your current role") */
export const GOAL_PHRASES: Record<string, string> = {
  grow: "grow in your current role",
  leadership: "move toward a leadership role",
  switch: "prepare for a career switch",
  "ai-role": "move into an AI-focused role",
  salary: "make a stronger case for a higher salary",
  business: "build skills for running your own business",
  degree: "add a recognised qualification",
  remote: "stand out for remote and freelance work",
};

export const REPORT_DISCLAIMER =
  "This report is an indicative self-assessment based on your answers. Scores are illustrative and are not a scientific prediction of job loss.";

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Sidebar from "../components/sidebar";
import Topbar from "../components/topbar";
import UniImage from "@/components/ui/uniImage";
import AppliedBadge from "../components/applied-badge";
import AiChatPanel from "../components/ai-assist/ai-chat-panel";
import { useAgent } from "../components/agent/agent-shell";
import ApplyChoiceModal from "../components/applications/apply-choice-modal";
import ApplyButton from "../components/applications/apply-button";
import UniversityFilterDropdown from "../components/university-filter-dropdown";
import { isAppliedTo, useAppliedKeys, type ApplyTarget } from "../components/applications/applied-store";
import { describeAdvisorProfile } from "@/components/layout/onboarding-options";
import { parseBudgetRange } from "@/lib/recommendations";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "framer-motion";
import { EASE_OUT, backdropMotion, collapse, fadeUp } from "../components/motion";
import type { StudentProfile } from "../types";
import {
  Search,
  MapPin,
  Sparkles,
  Star,
  Check,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
  Monitor,
  Shuffle,
  Building2,
  GraduationCap,
  Layers,
  IndianRupee,
  Award,
  BadgeCheck,
  ArrowDownWideNarrow,
  RotateCcw,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

type Mode = "Online" | "Hybrid" | "Campus" | string;
type Degree = string;
type Specialization = string;
type Accreditation = string;
type FeatureTag = string;
type SortKey = "match" | "rating" | "fee" | "popular";

interface UniversityListing {
  id: string;
  name: string;
  image: string;
  program: string;
  degree: Degree;
  specialization: Specialization;
  mode: Mode;
  location: string;
  matchScore: number;
  rating: number;
  reviews: number;
  // Students who have applied — shown as social proof on the card
  applied: number;
  fee: number;
  totalFee?: number;
  tier?: number;
  scholarshipNote?: string;
  durationNote: string;
  accreditations: Accreditation[];
  features: FeatureTag[];
  tags?: string[];
  slug?: string;
  eligibility?: string;
  ecampusAssured?: boolean;
  assuredOrder?: number | null;
  degreeOrCertification?: "Degree" | "Certification";
}

const UNIVERSITIES: UniversityListing[] = [
  {
    id: "chandigarh",
    name: "Chandigarh University Online",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=400&q=70",
    program: "MCA with AI & Machine Learning Specialization",
    degree: "MCA",
    specialization: "AI & ML",
    mode: "Online",
    location: "Chandigarh",
    matchScore: 98,
    rating: 4.8,
    reviews: 1200,
    applied: 1240,
    fee: 65000,
    scholarshipNote: "Scholarships up to ₹10,000",
    durationNote: "100% Online · 2 Years Duration",
    accreditations: ["NAAC", "UGC", "AICTE"],
    features: ["Scholarship", "ZeroCostEMI", "Placement"],
    eligibility: "Graduate",
  },
  {
    id: "nmims",
    name: "NMIMS CDOE",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=70",
    program: "Executive MBA in Business & AI Analytics",
    degree: "MBA",
    specialization: "AI & ML",
    mode: "Hybrid",
    location: "Mumbai",
    matchScore: 94,
    rating: 4.9,
    reviews: 2400,
    applied: 2380,
    fee: 110000,
    scholarshipNote: "Eligible for 4 merit waivers",
    durationNote: "Live Weekend Batches",
    accreditations: ["UGC", "AICTE"],
    features: ["Placement"],
    eligibility: "Graduate",
  },
  {
    id: "amity",
    name: "Amity University Online",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=400&q=70",
    program: "MCA in Cloud Computing & Cyber Security",
    degree: "MCA",
    specialization: "Cloud & Cyber Security",
    mode: "Online",
    location: "Noida",
    matchScore: 91,
    rating: 4.7,
    reviews: 1100,
    applied: 1860,
    fee: 55000,
    scholarshipNote: "₹7,500 Early Bird Grant",
    durationNote: "Self-Paced with Masterclasses",
    accreditations: ["NAAC", "UGC"],
    features: ["ZeroCostEMI"],
    eligibility: "Graduate",
  },
  {
    id: "manipal",
    name: "Manipal University Jaipur",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=70",
    program: "Master of Computer Applications (MCA) in Data Science",
    degree: "MCA",
    specialization: "Data Science",
    mode: "Online",
    location: "Jaipur",
    matchScore: 89,
    rating: 4.6,
    reviews: 987,
    applied: 970,
    fee: 75000,
    scholarshipNote: "₹12,000 Verified Scholarship",
    durationNote: "Live Mentorship Included",
    accreditations: ["NAAC", "WES"],
    features: ["Scholarship"],
    eligibility: "Graduate",
  },
  {
    id: "gla",
    name: "GLA University Online",
    image:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=400&q=70",
    program: "BBA in Full Stack & Digital Business",
    degree: "BBA",
    specialization: "Full Stack",
    mode: "Online",
    location: "Mathura",
    matchScore: 87,
    rating: 4.4,
    reviews: 643,
    applied: 640,
    fee: 42000,
    scholarshipNote: "Zero Cost EMI available",
    durationNote: "Live Interactive Sessions",
    accreditations: ["NAAC", "UGC", "AICTE"],
    features: ["ZeroCostEMI", "Placement"],
    eligibility: "12th Pass",
  },
  {
    id: "jain",
    name: "Jain University Online",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=400&q=70",
    program: "BCA in Data Science & Analytics",
    degree: "BCA",
    specialization: "Data Science",
    mode: "Online",
    location: "Bangalore",
    matchScore: 85,
    rating: 4.5,
    reviews: 754,
    applied: 1120,
    fee: 48000,
    scholarshipNote: "Merit scholarship up to 20%",
    durationNote: "100% Online · 3 Years Duration",
    accreditations: ["NAAC", "UGC"],
    features: ["Scholarship"],
    eligibility: "12th Pass",
  },
  {
    id: "dypatil",
    name: "DY Patil Vidyapeeth Online",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=70",
    program: "M.Tech in Cloud Architecture & Cyber Security",
    degree: "M.Tech",
    specialization: "Cloud & Cyber Security",
    mode: "Hybrid",
    location: "Pune",
    matchScore: 83,
    rating: 4.5,
    reviews: 512,
    applied: 530,
    fee: 95000,
    durationNote: "Industry-Aligned Labs",
    accreditations: ["NAAC", "AICTE", "WES"],
    features: ["Placement"],
    eligibility: "Graduate with exp.",
  },
  {
    id: "sharda",
    name: "Sharda University Online",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=70",
    program: "M.Sc in Artificial Intelligence & Machine Learning",
    degree: "M.Sc",
    specialization: "AI & ML",
    mode: "Online",
    location: "Greater Noida",
    matchScore: 90,
    rating: 4.6,
    reviews: 833,
    applied: 890,
    fee: 58000,
    scholarshipNote: "Zero Cost EMI · Scholarship eligible",
    durationNote: "100% Online · 2 Years Duration",
    accreditations: ["UGC", "AICTE"],
    features: ["Scholarship", "ZeroCostEMI"],
    eligibility: "Graduate",
  },
  {
    id: "galgotias",
    name: "Galgotias University",
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=400&q=70",
    program: "MBA in Full Stack Product Management",
    degree: "MBA",
    specialization: "Full Stack",
    mode: "Campus",
    location: "Greater Noida",
    matchScore: 80,
    rating: 4.3,
    reviews: 421,
    applied: 410,
    fee: 120000,
    durationNote: "On-Campus · 2 Years Duration",
    accreditations: ["NAAC", "AICTE"],
    features: ["Placement"],
    eligibility: "Graduate",
  },
  {
    id: "ggu",
    name: "GGU Online",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=70",
    program: "MCA in Full Stack Development",
    degree: "MCA",
    specialization: "Full Stack",
    mode: "Online",
    location: "Bilaspur",
    matchScore: 78,
    rating: 4.2,
    reviews: 298,
    applied: 320,
    fee: 52000,
    scholarshipNote: "Zero Cost EMI available",
    durationNote: "100% Online · 2 Years Duration",
    accreditations: ["UGC", "AICTE"],
    features: ["ZeroCostEMI"],
    eligibility: "Graduate",
  },
];

const DEGREES: Degree[] = [
  "MBA",
  "MCA",
  "BCA",
  "BBA",
  "B.Com",
  "M.Com",
  "B.Sc",
  "M.Sc",
  "BA",
  "MA",
  "DBA",
  "B.Tech",
  "M.Tech",
];

function normalizeDegreeToken(raw: string): string {
  const clean = raw.trim().toLowerCase().replace(/\s+/g, "");
  const match = DEGREES.find(
    (d) => d.toLowerCase().replace(/\./g, "") === clean.replace(/\./g, "")
  );
  if (match) return match;
  if (clean.includes("mba")) return "MBA";
  if (clean.includes("mca")) return "MCA";
  if (clean.includes("bca")) return "BCA";
  if (clean.includes("bba")) return "BBA";
  if (clean.includes("bcom")) return "B.Com";
  if (clean.includes("mcom")) return "M.Com";
  if (clean.includes("bsc")) return "B.Sc";
  if (clean.includes("msc")) return "M.Sc";
  if (clean.includes("btech")) return "B.Tech";
  if (clean.includes("mtech")) return "M.Tech";
  if (clean.includes("dba")) return "DBA";
  return raw.trim();
}

interface ResumeOverrideInfo {
  degrees: string[];
  qualification?: string;
  fileName?: string;
}

function getActiveResumeOverride(): ResumeOverrideInfo | null {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const degParam = params.get("degrees");
    const qualParam = params.get("qualification") || undefined;

    let savedResume: any = null;
    try {
      const raw = localStorage.getItem("ecampus_resume_analysis");
      if (raw) savedResume = JSON.parse(raw);
    } catch {}

    if (degParam) {
      const list = Array.from(
        new Set(
          degParam
            .split(",")
            .map((d) => normalizeDegreeToken(d))
            .filter(Boolean)
        )
      );
      if (list.length > 0) {
        return {
          degrees: list,
          qualification: qualParam || savedResume?.analysis?.highestQualification,
          fileName: savedResume?.fileName,
        };
      }
    }

    if (savedResume?.analysis?.recommendedDegrees?.length > 0) {
      const list = Array.from(
        new Set<string>(
          savedResume.analysis.recommendedDegrees
            .map((d: string) => normalizeDegreeToken(d))
            .filter(Boolean)
        )
      );
      if (list.length > 0) {
        return {
          degrees: list,
          qualification: savedResume.analysis.highestQualification,
          fileName: savedResume.fileName,
        };
      }
    }
  } catch {}
  return null;
}
const SPECIALIZATIONS: { id: Specialization; label: string }[] = [
  { id: "AI & ML", label: "Artificial Intelligence & ML" },
  { id: "Data Science", label: "Data Science & Analytics" },
  { id: "Cloud & Cyber Security", label: "Cloud & Cyber Security" },
  { id: "Full Stack", label: "Full Stack Software Engg" },
];
const MODES: Mode[] = ["Online", "Hybrid", "Campus"];
const ACCREDITATIONS: { id: Accreditation; label: string }[] = [
  { id: "NAAC", label: "NAAC A+ & A++ Rated" },
  { id: "UGC", label: "UGC Entitled Degree" },
  { id: "AICTE", label: "AICTE Approved" },
  { id: "WES", label: "WES Recognized" },
];
const FEATURES: { id: FeatureTag; label: string }[] = [
  { id: "Scholarship", label: "Scholarship Eligible" },
  { id: "ZeroCostEMI", label: "Zero Cost EMI Option" },
  { id: "Placement", label: "Job Placement Support" },
];
const FEATURE_CHIP_LABEL: Record<string, string> = {
  Scholarship: "Scholarship Eligible",
  ZeroCostEMI: "Zero Cost EMI",
  Placement: "Placement Support",
};
const ACCREDITATION_CHIP_LABEL: Record<string, string> = {
  NAAC: "NAAC A+",
  UGC: "UGC Entitled",
  AICTE: "AICTE Approved",
  WES: "WES Recognized",
};

const MIN_FEE = 15000;
const MAX_FEE = 1500000;
const PAGE_SIZE = 6;
// How many page numbers the pagination shows at once
const PAGE_WINDOW = 5;

// Page-to-page transition: a short cross-fade, then the new cards rise in one after another
const pageVariants: Variants = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    transition: { duration: 0.2, ease: "linear", staggerChildren: 0.045 },
  },
  exit: { opacity: 0, transition: { duration: 0.12, ease: "easeOut" } },
};

// Individual result cards: gentle fade-up on entry, quick fade on removal
const cardVariants: Variants = {
  enter: { opacity: 0, y: 10 },
  center: { opacity: 1, y: 0, transition: { duration: 0.32, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.12, ease: "easeOut" } },
};

// Cards/chips gliding into their new place after filtering or sorting
const SORT_OPTIONS: { value: SortKey; label: string; icon: LucideIcon }[] = [
  { value: "match", label: "AI Match Score", icon: Sparkles },
  { value: "rating", label: "Highest Rated", icon: Star },
  { value: "fee", label: "Lowest Fees", icon: IndianRupee },
  { value: "popular", label: "Most Popular", icon: TrendingUp },
];

const LAYOUT_SPRING = { type: "spring", stiffness: 380, damping: 38, mass: 0.8 } as const;

const MODE_ICONS: Record<Mode, LucideIcon> = {
  Online: Monitor,
  Hybrid: Shuffle,
  Campus: Building2,
};

const FEE_PRESETS = [
  { label: "Any", value: MAX_FEE },
  { label: "≤ ₹50K", value: 50000 },
  { label: "≤ ₹75K", value: 75000 },
  { label: "≤ ₹1L", value: 100000 },
];

type FilterState = {
  search: string;
  location: string;
  university: string;
  eligibility: string | null;
  degrees: Degree[];
  specializations: Specialization[];
  modes: Mode[];
  maxFee: number;
  accreditations: Accreditation[];
  features: FeatureTag[];
};
type FacetKey = "eligibility" | "degree" | "specialization" | "mode" | "accreditation" | "feature";

// `skip` ignores one filter group so facet counts show how many results each option would give
function matchesFilters(u: UniversityListing, f: FilterState, skip?: FacetKey) {
  const q = f.search.trim().toLowerCase();
  if (
    q &&
    !(
      u.name.toLowerCase().includes(q) ||
      u.program.toLowerCase().includes(q) ||
      u.specialization.toLowerCase().includes(q) ||
      (u.eligibility && u.eligibility.toLowerCase().includes(q))
    )
  )
    return false;
  if (f.location !== "Any Location" && u.location !== f.location) return false;
  if (f.university && u.name.toLowerCase() !== f.university.toLowerCase()) return false;
  if (skip !== "eligibility" && f.eligibility && u.eligibility !== f.eligibility)
    return false;
  if (skip !== "degree" && f.degrees?.length && !f.degrees.includes(u.degree)) return false;
  if (skip !== "specialization" && f.specializations?.length && !f.specializations.includes(u.specialization))
    return false;
  if (skip !== "mode" && f.modes?.length && !f.modes.includes(u.mode)) return false;
  if (u.fee > f.maxFee) return false;
  if (skip !== "accreditation" && f.accreditations?.length && !f.accreditations.some((a) => u.accreditations.includes(a)))
    return false;
  if (skip !== "feature" && f.features?.length && !f.features.some((x) => u.features.includes(x)))
    return false;
  return true;
}

const formatFeeShort = (fee: number) =>
  fee >= 100000 ? `₹${(fee / 100000).toFixed(fee % 100000 ? 1 : 0)}L` : `₹${fee / 1000}K`;

const listingToTarget = (u: UniversityListing): ApplyTarget => ({
  university: u.name,
  program: u.program,
  image: u.image,
  fee: `₹${u.fee.toLocaleString("en-IN")}`,
  match: u.matchScore,
});

function toggleInArray<T>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

function getQuestionnaireEligibility(profile?: StudentProfile): string | null {
  const qual = (profile?.advisorProfile?.highestQualification || "").toLowerCase().trim();
  if (!qual) return null;

  if (qual === "12th_pass" || qual === "12th pass" || qual.includes("12th")) {
    return "12th Pass";
  }
  if (qual === "diploma" || qual.includes("diploma")) {
    return "10+3 Years Diploma";
  }
  if (qual === "bachelors" || qual === "graduate" || qual.includes("bachelor") || qual.includes("graduate")) {
    return "Graduate";
  }
  if (qual === "masters" || qual === "post-graduate" || qual.includes("master") || qual.includes("post-grad") || qual.includes("post graduate")) {
    return "Post-graduate";
  }
  return null;
}

function getQuestionnaireDegree(profile?: StudentProfile): Degree | null {
  const raw = (
    profile?.advisorProfile?.coursePreference ||
    profile?.course ||
    profile?.coursesInterested?.[0] ||
    ""
  ).toLowerCase().trim();

  if (!raw) return null;

  // Exact ID checks and substrings from onboarding-options
  if (raw === "mba" || raw.includes("mba")) return "MBA";
  if (raw === "mca" || raw.includes("mca")) return "MCA";
  if (raw === "bca" || raw.includes("bca")) return "BCA";
  if (raw === "bba" || raw.includes("bba")) return "BBA";
  if (raw === "mcom" || raw.includes("m.com") || raw.includes("mcom") || raw.includes("master of commerce")) return "M.Com";
  if (raw === "bcom" || raw.includes("b.com") || raw.includes("bcom") || raw.includes("bachelor of commerce")) return "B.Com";
  if (raw === "msc" || raw.includes("m.sc") || raw.includes("msc") || raw.includes("master of science")) return "M.Sc";
  if (raw === "bsc" || raw.includes("b.sc") || raw.includes("bsc") || raw.includes("bachelor of science")) return "B.Sc";
  if (raw === "btech" || raw.includes("b.tech") || raw.includes("btech")) return "B.Tech";
  if (raw === "mtech" || raw.includes("m.tech") || raw.includes("mtech")) return "M.Tech";
  if (raw.includes("dba") || raw.includes("doctor of business") || raw.includes("phd")) return "DBA";
  if (raw === "ma" || raw === "ma_jmc" || raw.includes("online ma") || raw.includes("master of arts") || /\bma\b/.test(raw)) return "MA";
  if (raw === "ba" || raw.includes("online ba") || raw.includes("bachelor of arts") || /\bba\b/.test(raw)) return "BA";

  return null;
}

function getQuestionnaireMode(profile?: StudentProfile): Mode[] {
  const format = (profile?.advisorProfile?.format || "").toLowerCase();
  if (format.includes("online") || format.includes("100% online")) return ["Online"];
  if (format.includes("hybrid")) return ["Hybrid"];
  if (format.includes("campus") || format.includes("on-campus")) return ["Campus"];
  return [];
}

function getQuestionnaireSpecialization(profile?: StudentProfile): Specialization[] {
  const focus = (profile?.advisorProfile?.focusArea || "").toLowerCase();
  const pref = (profile?.advisorProfile?.coursePreference || "").toLowerCase();
  const combined = `${focus} ${pref}`;

  if (combined.includes("ai") || combined.includes("machine learning") || combined.includes("gen-ai")) {
    return ["AI & ML"];
  }
  if (combined.includes("data science") || combined.includes("analytics")) {
    return ["Data Science"];
  }
  if (combined.includes("cyber") || combined.includes("cloud") || combined.includes("security")) {
    return ["Cloud & Cyber Security"];
  }
  if (combined.includes("full stack") || combined.includes("software")) {
    return ["Full Stack"];
  }
  return [];
}

function OptionRow({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onChange}
      className="group flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-gray-50"
    >
      <span
        className={`flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
          checked ? "border-red-600 bg-red-600" : "border-gray-300 bg-white group-hover:border-gray-400"
        }`}
      >
        {checked && (
          <motion.span
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            className="flex"
          >
            <Check className="h-3 w-3 text-white" strokeWidth={3.5} />
          </motion.span>
        )}
      </span>
      <span className={`flex-1 text-sm ${checked ? "font-medium text-gray-900" : "text-gray-600"}`}>
        {label}
      </span>
      <span className="min-w-[1.5rem] rounded-full bg-gray-100 px-1.5 py-0.5 text-center text-[11px] font-medium tabular-nums text-gray-500">
        {count}
      </span>
    </button>
  );
}

function EligibilityOptionRow({
  checked,
  onClick,
  label,
}: {
  checked: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onClick}
      className={`group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
        checked
          ? "bg-red-50 text-red-950 font-medium"
          : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
      }`}
    >
      <span
        className={`flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
          checked
            ? "border-red-600 bg-red-600 text-white"
            : "border-gray-300 bg-white group-hover:border-gray-400"
        }`}
      >
        {checked && (
          <motion.span
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            className="flex"
          >
            <Check className="h-3 w-3 text-white" strokeWidth={3.5} />
          </motion.span>
        )}
      </span>
      <span className="flex-1 text-[13px] leading-snug">
        {label}
      </span>
    </button>
  );
}

function ChoiceChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count?: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
        active
          ? "border-red-500 bg-red-50 text-red-700"
          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
      }`}
    >
      {active && <Check className="h-3 w-3" strokeWidth={3} />}
      {label}
      {count !== undefined && (
        <span className={`tabular-nums ${active ? "text-red-400" : "text-gray-400"}`}>{count}</span>
      )}
    </button>
  );
}

function ModeTile({
  mode,
  active,
  onClick,
  count,
}: {
  mode: Mode;
  active: boolean;
  onClick: () => void;
  count: number;
}) {
  const Icon = MODE_ICONS[mode];
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`relative flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 transition active:scale-[0.97] ${
        active
          ? "border-red-500 bg-red-50 text-red-700 shadow-sm shadow-red-100"
          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
      }`}
    >
      <Icon className={`h-[18px] w-[18px] ${active ? "text-red-600" : "text-gray-400"}`} strokeWidth={1.8} />
      <span className="text-xs font-semibold">{mode}</span>
      <span className={`text-[10px] tabular-nums ${active ? "text-red-400" : "text-gray-400"}`}>
        {count} {count === 1 ? "program" : "programs"}
      </span>
    </button>
  );
}

function Dropdown({
  value,
  options,
  onChange,
  icon: Icon,
  bordered = true,
  align = "left",
  size = "md",
}: {
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
  icon?: React.ComponentType<{ className?: string }>;
  bordered?: boolean;
  align?: "left" | "right";
  /** "sm" = h-9 (36px) trigger, matching the results search bar */
  size?: "md" | "sm";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={
          bordered
            ? size === "sm"
              ? "flex h-8 w-full items-center gap-1 rounded-lg border border-gray-200 bg-white px-2 text-xs font-medium text-gray-700 transition hover:border-gray-300 sm:h-9 sm:gap-2 sm:rounded-xl sm:px-3 sm:text-[13px]"
              : "flex w-full items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-gray-300"
            : "flex w-full items-center gap-2.5 px-3 py-2.5 text-sm text-gray-900 transition hover:text-gray-900"
        }
      >
        {Icon && <Icon className="h-4 w-4 flex-shrink-0 text-gray-400" />}
        <span className="flex-1 truncate text-left">{selected?.label ?? value}</span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
        <motion.div
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.18, ease: EASE_OUT } }}
          exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
          style={{ transformOrigin: align === "right" ? "top right" : "top left" }}
          className={`absolute top-full z-30 mt-2 w-full min-w-[11rem] overflow-hidden rounded-xl border border-gray-100 bg-white py-1.5 shadow-lg ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between whitespace-nowrap px-3.5 py-2 text-left text-sm transition-colors ${
                o.value === value
                  ? "bg-red-50 font-semibold text-red-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {o.label}
              {o.value === value && <Check className="h-3.5 w-3.5 flex-shrink-0" />}
            </button>
          ))}
        </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterSection({
  title,
  icon: Icon,
  selected = 0,
  hideCount = false,
  defaultOpen = true,
  children,
}: {
  title: string;
  icon: LucideIcon;
  selected?: number;
  hideCount?: boolean;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen || selected > 0);
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group flex w-full items-center gap-2.5 py-3.5 text-left"
      >
        <span
          className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg transition-colors ${
            selected > 0
              ? "bg-red-600 text-white shadow-sm shadow-red-200"
              : "bg-gray-50 text-gray-400 group-hover:bg-red-50 group-hover:text-red-500"
          }`}
        >
          <Icon className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
        <span className="flex-1 text-[13px] font-semibold text-gray-900">{title}</span>
        {!hideCount && selected > 0 && (
          <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-bold text-white">
            {selected}
          </span>
        )}
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="body" {...collapse} className="overflow-hidden">
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AIDegreeMatcherPage() {
  const [student, setStudent] = useState<StudentProfile>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [universities, setUniversities] = useState<UniversityListing[]>(UNIVERSITIES);
  const [loadingCourses, setLoadingCourses] = useState(false);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Any Location");
  const [selectedUniversity, setSelectedUniversity] = useState("");
  const [courseKind, setCourseKind] = useState<"Degree" | "Certification">("Degree");
  const [selectedEligibility, setSelectedEligibility] = useState<string | null>(null);
  const [degrees, setDegrees] = useState<Degree[]>([]);
  const [resumeOverride, setResumeOverride] = useState<ResumeOverrideInfo | null>(null);
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [modes, setModes] = useState<Mode[]>([]);
  const [maxFee, setMaxFee] = useState(MAX_FEE);
  const [accreditations, setAccreditations] = useState<Accreditation[]>([]);
  const [features, setFeatures] = useState<FeatureTag[]>([]);
  const [sortBy, setSortBy] = useState<SortKey>("match");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [whyMatchOpen, setWhyMatchOpen] = useState(false);
  // Mobile only: the AI recommendation banner can be closed; not saved, so it comes back after a refresh
  const [aiBannerClosed, setAiBannerClosed] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const studentRef = useRef<StudentProfile>(student);
  useEffect(() => {
    studentRef.current = student;
  }, [student]);

  const fetchCourses = useCallback(async (currentStudent?: StudentProfile) => {
    try {
      setLoadingCourses(true);
      const s = currentStudent || studentRef.current;
      const params = new URLSearchParams();

      // Degree Finder loads all courses so all filters remain fully interactive
      params.set("coursePreference", "all");
      params.set("limit", "500");

      const activeResume = getActiveResumeOverride();
      if (activeResume && activeResume.degrees.length > 0) {
        params.set("targetPreference", activeResume.degrees[0]);
        if (activeResume.qualification) {
          params.set("highestQualification", activeResume.qualification);
        }
      } else {
        if (s?.advisorProfile?.coursePreference || s?.course || s?.coursesInterested?.[0]) {
          params.set(
            "targetPreference",
            s.advisorProfile?.coursePreference || s.course || s.coursesInterested?.[0] || ""
          );
        }
        if (s?.advisorProfile?.highestQualification) {
          params.set("highestQualification", s.advisorProfile.highestQualification);
        }
      }
      if (s?.advisorProfile?.budget) {
        params.set("budget", s.advisorProfile.budget);
      }
      if (s?.advisorProfile?.category) {
        params.set("category", s.advisorProfile.category);
      }
      if (s?.state) {
        params.set("state", s.state);
      }

      const res = await fetch(`/api/matcher/courses?${params.toString()}`);
      const data = await res.json();
      if (data?.success && Array.isArray(data.courses) && data.courses.length > 0) {
        setUniversities(data.courses);
        const maxFound = Math.max(...data.courses.map((c: UniversityListing) => c.fee || 0));
        if (maxFound > 0) {
          setMaxFee(Math.max(maxFound, 150000));
        }
      }
    } catch (err) {
      console.error("Failed to load matcher courses:", err);
    } finally {
      setLoadingCourses(false);
    }
  }, []);

  const applyQuestionnaireFilters = useCallback((s?: StudentProfile) => {
    const activeResume = getActiveResumeOverride();
    if (activeResume && activeResume.degrees.length > 0) {
      setResumeOverride(activeResume);
      setDegrees(activeResume.degrees);
      setSelectedEligibility(null);
      setModes([]);
      setSpecializations([]);
      setMaxFee(MAX_FEE);
      setAccreditations([]);
      setFeatures([]);
      setSearch("");
      setLocation("Any Location");
      return;
    }

    setResumeOverride(null);
    const initElig = getQuestionnaireEligibility(s);
    setSelectedEligibility(initElig);

    const deg = getQuestionnaireDegree(s);
    setDegrees(deg ? [deg] : []);

    const initModes = getQuestionnaireMode(s);
    setModes(initModes);

    const initSpecs = getQuestionnaireSpecialization(s);
    setSpecializations(initSpecs);

    setMaxFee(MAX_FEE);
    setAccreditations([]);
    setFeatures([]);
    setSearch("");
    setLocation("Any Location");
  }, []);

  useEffect(() => {
    let currentProfile: StudentProfile = {};
    const saved = localStorage.getItem("ecampus_student");
    if (saved) {
      try {
        currentProfile = JSON.parse(saved);
        setStudent(currentProfile);
        applyQuestionnaireFilters(currentProfile);
        fetchCourses(currentProfile);
      } catch {
        applyQuestionnaireFilters();
        fetchCourses();
      }
    } else {
      applyQuestionnaireFilters();
      fetchCourses();
    }

    // Check if authenticated user has newer advisorProfile saved on backend
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data?.authenticated && data?.user) {
          const u = data.user;
          const merged: StudentProfile = {
            ...currentProfile,
            name: u.full_name || currentProfile.name,
            email: u.email || currentProfile.email,
            course: u.course || currentProfile.course,
            coursesInterested: u.coursesInterested || currentProfile.coursesInterested,
            advisorProfile: u.advisorProfile || currentProfile.advisorProfile,
          };
          localStorage.setItem("ecampus_student", JSON.stringify(merged));
          setStudent(merged);
          applyQuestionnaireFilters(merged);
          fetchCourses(merged);
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Course picked in the AI Advisor questionnaire, e.g. "MBA" — personalises the AI card
  const preferredCourse = useMemo(
    () => describeAdvisorProfile(student.advisorProfile).find((r) => r.key === "course")?.value,
    [student.advisorProfile],
  );
  const closeAiChat = useCallback(() => setAiChatOpen(false), []);

  const locations = useMemo(
    () => ["Any Location", ...Array.from(new Set(universities.map((u) => u.location)))],
    [universities],
  );

  const availableEligibilities = useMemo(() => {
    const set = new Set<string>();
    for (const u of universities) {
      if (u.eligibility && u.eligibility.trim()) {
        set.add(u.eligibility.trim());
      }
    }
    const priority = [
      "10th Pass",
      "12th Pass",
      "10+3 Years Diploma",
      "Graduate",
      "Graduate with exp.",
      "Graduate with exp. or Post-graduate",
      "Post-graduate",
      "B.Tech with exp.",
    ];
    return Array.from(set).sort((a, b) => {
      const idxA = priority.indexOf(a);
      const idxB = priority.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [universities]);

  const handleSelectEligibility = useCallback((el: string) => {
    setSelectedEligibility((prev) => {
      const next = prev === el ? null : el;
      if (next) {
        const validDegrees = new Set(
          universities
            .filter((u) => u.eligibility === next)
            .map((u) => u.degree)
            .filter(Boolean)
        );
        setDegrees((prevDegrees) => prevDegrees.filter((d) => validDegrees.has(d)));
      }
      return next;
    });
  }, [universities]);

  const availableDegrees = useMemo(() => {
    const source = selectedEligibility
      ? universities.filter((u) => u.eligibility === selectedEligibility)
      : universities;
    const degSet = new Set<string>();
    for (const u of source) {
      if (u.degree && u.degree.trim() && u.degree !== "Degree") {
        degSet.add(u.degree.trim());
      }
    }
    if (degSet.size === 0 && !selectedEligibility) {
      return DEGREES;
    }
    return Array.from(degSet).sort((a, b) => {
      const idxA = DEGREES.indexOf(a);
      const idxB = DEGREES.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [universities, selectedEligibility]);

  const filterState: FilterState = useMemo(
    () => ({
      search,
      location,
      university: selectedUniversity,
      eligibility: selectedEligibility,
      degrees,
      specializations,
      modes,
      maxFee,
      accreditations,
      features,
    }),
    [
      search,
      location,
      selectedUniversity,
      selectedEligibility,
      degrees,
      specializations,
      modes,
      maxFee,
      accreditations,
      features,
    ],
  );

  const filtered = useMemo(
    () => universities.filter((u) => matchesFilters(u, filterState)),
    [universities, filterState],
  );

  const { degreeCount, certCount, effectiveCourseKind, kindFiltered } = useMemo(() => {
    let deg = 0;
    let cert = 0;
    for (const u of filtered) {
      if (u.degreeOrCertification === "Certification") cert += 1;
      else deg += 1;
    }
    const effective: "Degree" | "Certification" =
      courseKind === "Degree" && deg === 0 && cert > 0 ? "Certification" : courseKind;
    const list = filtered.filter(
      (u) => (u.degreeOrCertification === "Certification" ? "Certification" : "Degree") === effective
    );
    return {
      degreeCount: deg,
      certCount: cert,
      effectiveCourseKind: effective,
      kindFiltered: list,
    };
  }, [filtered, courseKind]);

  // How many results each option would give, given every *other* active filter
  const facets = useMemo(() => {
    const count = (skip: FacetKey, test: (u: UniversityListing) => boolean) =>
      universities.filter((u) => matchesFilters(u, filterState, skip) && test(u)).length;
    return {
      eligibility: Object.fromEntries(
        availableEligibilities.map((el) => [
          el,
          count("eligibility", (u) => u.eligibility === el),
        ]),
      ),
      degree: Object.fromEntries(
        availableDegrees.map((d) => [d, count("degree", (u) => u.degree === d)])
      ),
      specialization: Object.fromEntries(
        SPECIALIZATIONS.map((x) => [x.id, count("specialization", (u) => u.specialization === x.id)]),
      ),
      mode: Object.fromEntries(MODES.map((m) => [m, count("mode", (u) => u.mode === m)])),
      accreditation: Object.fromEntries(
        ACCREDITATIONS.map((a) => [a.id, count("accreditation", (u) => u.accreditations.includes(a.id))]),
      ),
      feature: Object.fromEntries(
        FEATURES.map((x) => [x.id, count("feature", (u) => u.features.includes(x.id))]),
      ),
    } as Record<FacetKey, Record<string, number>>;
  }, [universities, availableEligibilities, availableDegrees, filterState]);

  const sorted = useMemo(() => {
    const list = [...kindFiltered];
    const budget = student?.advisorProfile?.budget;
    const { min: budgetMin, max: budgetMax } = parseBudgetRange(budget);

    list.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "fee":
          return a.fee - b.fee;
        case "popular":
          return b.reviews - a.reviews;
        default: {
          if (Boolean(b.ecampusAssured) !== Boolean(a.ecampusAssured)) {
            return b.ecampusAssured ? 1 : -1;
          }
          if (a.ecampusAssured && b.ecampusAssured) {
            const ordA = typeof a.assuredOrder === "number" ? a.assuredOrder : Number.MAX_SAFE_INTEGER;
            const ordB = typeof b.assuredOrder === "number" ? b.assuredOrder : Number.MAX_SAFE_INTEGER;
            if (ordA !== ordB) return ordA - ordB;
          }
          if (budget) {
            const getTier = (u: UniversityListing) => {
              if (typeof u.tier === "number") return u.tier;
              const tFee = u.totalFee || u.fee * 2;
              if ((tFee >= budgetMin && tFee <= budgetMax) || (u.fee >= budgetMin && u.fee <= budgetMax)) return 1;
              if (tFee < budgetMin || u.fee < budgetMin) return 2;
              return 3;
            };
            const tierA = getTier(a);
            const tierB = getTier(b);
            if (tierA !== tierB) return tierA - tierB;

            const feeA = a.totalFee || a.fee * 2;
            const feeB = b.totalFee || b.fee * 2;
            if (feeB !== feeA) return feeB - feeA;
          }
          if (b.matchScore !== a.matchScore) {
            return b.matchScore - a.matchScore;
          }
          return b.rating - a.rating;
        }
      }
    });
    return list;
  }, [kindFiltered, sortBy, student?.advisorProfile?.budget]);

  useEffect(() => {
    setPage(1);
  }, [search, location, selectedUniversity, courseKind, selectedEligibility, degrees, specializations, modes, maxFee, accreditations, features, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const blockStart = Math.floor((currentPage - 1) / PAGE_WINDOW) * PAGE_WINDOW + 1;
  const blockEnd = Math.min(totalPages, blockStart + PAGE_WINDOW - 1);
  const pageItems = sorted.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const resultsTopRef = useRef<HTMLDivElement>(null);

  // Desktop filter panel: size it to the space actually visible below its top edge,
  // so every option is reachable by scrolling the panel itself — whether the page is
  // at the top (panel starts lower) or scrolled (panel pinned under the top bar).
  const mainRef = useRef<HTMLElement>(null);
  const filterPanelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const main = mainRef.current;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const panel = filterPanelRef.current;
        if (!panel || !main) return;
        const top = panel.getBoundingClientRect().top;
        const bottomGap = 24;
        panel.style.maxHeight = `${Math.max(320, window.innerHeight - top - bottomGap)}px`;
      });
    };
    measure();
    main?.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      main?.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);
  // Mobile/tablet: the controls bar pins to the top while the cards scroll beneath it.
  // Scrolling down tucks it into a floating button (top-right); tapping the button
  // brings it back, and it tucks away again on the next scroll.
  const [isCompact, setIsCompact] = useState(false); // below lg
  const [isPhone, setIsPhone] = useState(false); // below sm
  const [controlsTucked, setControlsTucked] = useState(false);
  const [controlsStuck, setControlsStuck] = useState(false);
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const controlsPanelRef = useRef<HTMLDivElement>(null);
  const sortMenuRef = useRef<HTMLDivElement>(null);
  const reopenAnchorRef = useRef<number | null>(null);

  useEffect(() => {
    const lg = window.matchMedia("(max-width: 1023.98px)");
    const sm = window.matchMedia("(max-width: 639.98px)");
    const sync = () => {
      setIsCompact(lg.matches);
      setIsPhone(sm.matches);
    };
    sync();
    lg.addEventListener("change", sync);
    sm.addEventListener("change", sync);
    return () => {
      lg.removeEventListener("change", sync);
      sm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !isCompact) {
      setControlsTucked(false);
      setControlsStuck(false);
      return;
    }
    let lastY = main.scrollTop;
    let downTravel = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const col = resultsTopRef.current;
      if (!col) return;
      const y = main.scrollTop;
      const delta = y - lastY;
      lastY = y;
      downTravel = delta > 0 ? downTravel + delta : 0;
      // How far the results column has scrolled up past the top of the scroll area
      const past = main.getBoundingClientRect().top - col.getBoundingClientRect().top;
      setControlsStuck(past > 0);
      // Near the top: the bar sits in its normal place, always open
      if (past < 48) {
        reopenAnchorRef.current = null;
        setControlsTucked(false);
        return;
      }
      // Don't tuck it away while the user is typing in it or using its menus
      if (controlsPanelRef.current?.contains(document.activeElement)) return;
      if (reopenAnchorRef.current !== null) {
        // Re-opened from the button: let it settle, then tuck again once they scroll on
        if (Math.abs(y - reopenAnchorRef.current) > 56) {
          reopenAnchorRef.current = null;
          setControlsTucked(true);
        }
        return;
      }
      if (downTravel > 24) setControlsTucked(true);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    main.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      main.removeEventListener("scroll", onScroll);
    };
  }, [isCompact]);

  const showControls = () => {
    reopenAnchorRef.current = mainRef.current?.scrollTop ?? 0;
    setControlsTucked(false);
  };

  useEffect(() => {
    if (controlsTucked) setSortMenuOpen(false);
  }, [controlsTucked]);

  useEffect(() => {
    if (!sortMenuOpen) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(e.target as Node)) setSortMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSortMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [sortMenuOpen]);

  // Circle centred on the floating button, used to fold the controls bar into it
  const fabCircle = (r: number) => `circle(${r}px at right ${isPhone ? 38 : 30}px top 34px)`;
  const openRadius = isPhone ? 560 : 1300;

  const sortLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? "AI Match Score";

  const goToPage = (n: number) => {
    if (n === currentPage) return;
    setPage(n);
    // Bring the top of the results back into view if the user has scrolled past it
    const el = resultsTopRef.current;
    const mainTop = mainRef.current?.getBoundingClientRect().top ?? 0;
    if (el && el.getBoundingClientRect().top < mainTop) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleResetFilters = () => {
    setSelectedEligibility(null);
    setSelectedUniversity("");
    setDegrees([]);
    setSpecializations([]);
    setModes([]);
    setMaxFee(MAX_FEE);
    setAccreditations([]);
    setFeatures([]);
  };

  const activeFilterCount =
    (selectedEligibility ? 1 : 0) +
    (selectedUniversity ? 1 : 0) +
    degrees.length +
    specializations.length +
    modes.length +
    accreditations.length +
    features.length +
    (maxFee < MAX_FEE ? 1 : 0);

  const handleClearAll = () => {
    handleResetFilters();
    setLocation("Any Location");
    setSelectedUniversity("");
  };

  // Removable chips summarising every active filter, shown above the results
  const activeChips: { key: string; label: string; onRemove: () => void }[] = [
    ...(location !== "Any Location"
      ? [{ key: "loc", label: location, onRemove: () => setLocation("Any Location") }]
      : []),
    ...(selectedUniversity
      ? [{ key: "uni", label: selectedUniversity, onRemove: () => setSelectedUniversity("") }]
      : []),
    ...(selectedEligibility
      ? [
          {
            key: `elig-${selectedEligibility}`,
            label: selectedEligibility,
            onRemove: () => setSelectedEligibility(null),
          },
        ]
      : []),
    ...degrees.map((d) => ({ key: `deg-${d}`, label: d, onRemove: () => setDegrees((p) => p.filter((x) => x !== d)) })),
    ...specializations.map((sp) => ({
      key: `spec-${sp}`,
      label: SPECIALIZATIONS.find((x) => x.id === sp)?.label ?? sp,
      onRemove: () => setSpecializations((p) => p.filter((x) => x !== sp)),
    })),
    ...modes.map((m) => ({ key: `mode-${m}`, label: m, onRemove: () => setModes((p) => p.filter((x) => x !== m)) })),
    ...(maxFee < MAX_FEE
      ? [{ key: "fee", label: `Up to ${formatFeeShort(maxFee)}/yr`, onRemove: () => setMaxFee(MAX_FEE) }]
      : []),
    ...accreditations.map((a) => ({
      key: `acc-${a}`,
      label: ACCREDITATION_CHIP_LABEL[a],
      onRemove: () => setAccreditations((p) => p.filter((x) => x !== a)),
    })),
    ...features.map((f) => ({
      key: `feat-${f}`,
      label: FEATURE_CHIP_LABEL[f],
      onRemove: () => setFeatures((p) => p.filter((x) => x !== f)),
    })),
  ];

  useEffect(() => {
    if (!filtersOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFiltersOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtersOpen]);

  // "Is this for me?" asks the eCampus Agent to assess the program in Work mode.
  const agent = useAgent();
  const [applyFor, setApplyFor] = useState<UniversityListing | null>(null);
  const closeApply = useCallback(() => setApplyFor(null), []);
  const appliedKeys = useAppliedKeys();
  const applyTarget = useMemo(() => (applyFor ? listingToTarget(applyFor) : null), [applyFor]);
  // AI Apply: the best other universities from the current results
  const applySimilar = useMemo(() => {
    if (!applyFor) return [];
    const seen = new Set([applyFor.name]);
    return sorted
      .filter((x) => !seen.has(x.name) && seen.add(x.name))
      .slice(0, 3)
      .map(listingToTarget);
  }, [applyFor, sorted]);
  const askIsThisForMe = (u: UniversityListing) => {
    const seen = new Set([u.name]);
    const similar = sorted
      .filter((item) => !seen.has(item.name) && seen.add(item.name))
      .slice(0, 3)
      .map(listingToTarget);
    agent?.startWork(
      `Is the ${u.program} at ${u.name} (₹${u.fee.toLocaleString("en-IN")}/year) right for me? Based on my profile, tell me how well it fits, and compare it with similar universities on fees, eligibility, accreditation and career outcomes. Do not start an application until I choose.`,
      { target: listingToTarget(u), similar },
    );
  };

  const feePct = ((maxFee - MIN_FEE) / (MAX_FEE - MIN_FEE)) * 100;

  const filterBody = (
    <>
      {availableEligibilities.length > 0 && (
        <FilterSection title="Eligibility" icon={Award} selected={selectedEligibility ? 1 : 0} hideCount>
          <div className="-mx-2 space-y-0.5">
            {selectedEligibility && (
              <div className="flex justify-end px-2.5 pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedEligibility(null)}
                  className="text-[11px] font-semibold text-red-600 hover:text-red-700 hover:underline"
                >
                  Clear Selection
                </button>
              </div>
            )}
            {availableEligibilities.map((el) => (
              <EligibilityOptionRow
                key={el}
                label={el}
                checked={selectedEligibility === el}
                onClick={() => handleSelectEligibility(el)}
              />
            ))}
          </div>
        </FilterSection>
      )}

      <FilterSection title="Program" icon={GraduationCap} selected={degrees.length} defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5">
          {availableDegrees.map((d) => (
            <ChoiceChip
              key={d}
              label={d}
              count={facets.degree?.[d] || 0}
              active={degrees.includes(d)}
              onClick={() => setDegrees((p) => toggleInArray(p, d))}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Specialization" icon={Layers} selected={specializations.length} defaultOpen={false}>
        <div className="-mx-2">
          {SPECIALIZATIONS.map((sp) => (
            <OptionRow
              key={sp.id}
              label={sp.label}
              count={facets.specialization[sp.id]}
              checked={specializations.includes(sp.id)}
              onChange={() => setSpecializations((p) => toggleInArray(p, sp.id))}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Study Mode" icon={Monitor} selected={modes.length} defaultOpen={false}>
        <div className="grid grid-cols-3 gap-2">
          {MODES.map((m) => (
            <ModeTile
              key={m}
              mode={m}
              count={facets.mode[m]}
              active={modes.includes(m)}
              onClick={() => setModes((p) => toggleInArray(p, m))}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Annual Fee" icon={IndianRupee} selected={maxFee < MAX_FEE ? 1 : 0} defaultOpen={false}>
        <div className="flex items-baseline justify-between">
          <span className="text-xs text-gray-500">Maximum budget</span>
          <span className="text-sm font-bold tabular-nums text-gray-900">
            ₹{maxFee.toLocaleString("en-IN")}
            <span className="text-xs font-medium text-gray-400">/yr</span>
          </span>
        </div>
        <input
          type="range"
          min={MIN_FEE}
          max={MAX_FEE}
          step={5000}
          value={maxFee}
          onChange={(e) => setMaxFee(Number(e.target.value))}
          aria-label="Maximum annual fee"
          style={{ background: `linear-gradient(to right, #dc2626 ${feePct}%, #e5e7eb ${feePct}%)` }}
          className="mt-3.5 h-1.5 w-full cursor-pointer appearance-none rounded-full border-0 p-0 outline-none focus:border-0 focus:shadow-none focus:outline-none [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-red-600 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-red-600 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-110 focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-red-100"
        />
        <div className="mt-2 flex justify-between text-[11px] text-gray-400">
          <span>{formatFeeShort(MIN_FEE)}</span>
          <span>{formatFeeShort(MAX_FEE)}</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {FEE_PRESETS.map((preset) => {
            const active = maxFee === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setMaxFee(preset.value)}
                className={`whitespace-nowrap rounded-full px-1 py-1 text-[11px] font-semibold transition active:scale-95 ${
                  active ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Features" icon={Sparkles} selected={features.length} defaultOpen={false}>
        <div className="-mx-2">
          {FEATURES.map((f) => (
            <OptionRow
              key={f.id}
              label={f.label}
              count={facets.feature[f.id]}
              checked={features.includes(f.id)}
              onChange={() => setFeatures((p) => toggleInArray(p, f.id))}
            />
          ))}
        </div>
      </FilterSection>
    </>
  );

  const filterHeading = (
    <h2 className="flex items-center gap-2 text-sm font-bold text-gray-900">
      <SlidersHorizontal className="h-4 w-4 text-gray-400" />
      Filters
      <AnimatePresence initial={false}>
        {activeFilterCount > 0 && (
          <motion.span
            key="count"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-bold text-white"
          >
            {activeFilterCount}
          </motion.span>
        )}
      </AnimatePresence>
    </h2>
  );

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex h-screen overflow-hidden bg-[#f9fafb] supports-[height:100dvh]:h-[100dvh]">
      <Sidebar mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar student={student} onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main ref={mainRef} className="flex min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain p-4 sm:p-6 [-webkit-overflow-scrolling:touch]">
          {/* Search bar */}
          {/* <motion.div {...fadeUp(0.06)} className="relative z-20 mb-4 flex flex-col rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm transition-colors focus-within:border-red-300 focus-within:ring-4 focus-within:ring-red-50 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-2.5 px-3 py-2.5">
              <Search className="h-[18px] w-[18px] flex-shrink-0 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search universities, degrees, or specializations"
                className="w-full min-w-0 rounded-none border-0 bg-transparent p-0 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-0 focus:bg-transparent focus:shadow-none focus:outline-none focus:ring-0"
              />
            </div>
            <div className="mx-1 hidden h-6 w-px flex-shrink-0 bg-gray-200 sm:block" />
            <div className="border-t border-gray-100 pt-1.5 sm:w-52 sm:flex-shrink-0 sm:border-t-0 sm:pt-0">
              <Dropdown
                value={location}
                onChange={setLocation}
                options={locations.map((loc) => ({ value: loc, label: loc }))}
                icon={MapPin}
                bordered={false}
              />
            </div>
            <button
              type="button"
              onClick={() => goToPage(1)}
              className="mt-1.5 flex flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-[0.98] sm:ml-1.5 sm:mt-0"
            >
              <Search className="h-4 w-4" />
              Search Universities
            </button>
          </motion.div> */}

          {/* AI recommendation banner — on mobile it can be closed (hidden until the next refresh); desktop always shows it */}
          <motion.div
            {...fadeUp(0.12)}
            className={`mb-2 rounded-2xl border border-red-100 bg-red-50/60 px-4 py-3.5 sm:mb-5 sm:px-5 ${aiBannerClosed ? "hidden lg:block" : ""}`}
          >
            {/* One row: the title shrinks (cut with "…") so "Why this match?" and ✕ stay beside it on phones */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 flex-1 items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-600" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-gray-900">
                    {resumeOverride ? "AI Recommended from Your Resume" : "AI Recommended for You"}
                  </p>
                  {resumeOverride && (
                    <p className="mt-0.5 text-xs text-gray-600">
                      Showing{" "}
                      <span className="font-semibold text-red-700">
                        {resumeOverride.degrees.join(", ")}
                      </span>{" "}
                      programs matched to{" "}
                      {resumeOverride.fileName ? (
                        <span className="font-medium text-gray-800">{resumeOverride.fileName}</span>
                      ) : (
                        "your resume"
                      )}
                      {resumeOverride.qualification ? ` (${resumeOverride.qualification})` : ""}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => setWhyMatchOpen((v) => !v)}
                  className="whitespace-nowrap text-xs font-semibold text-red-600 hover:underline"
                >
                  Why this match?{" "}
                  <motion.span
                    animate={{ rotate: whyMatchOpen ? -90 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-block"
                  >
                    →
                  </motion.span>
                </button>
                {/* Mobile only: close the banner */}
                <button
                  type="button"
                  onClick={() => setAiBannerClosed(true)}
                  aria-label="Close AI recommendation"
                  // -my-1.5: the 32px tap area overlaps the padding instead of making the 20px row taller
                  className="-my-1.5 -mr-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-red-100 hover:text-gray-800 active:scale-95 lg:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <AnimatePresence initial={false}>
              {whyMatchOpen && (
                <motion.div key="why" {...collapse} className="overflow-hidden">
                  <p className="mt-2.5 border-t border-red-100 pt-2.5 text-xs leading-relaxed text-gray-600">
                    Matches are calculated from your AI Advisor questionnaire goals, uploaded
                    academic transcript, and your preferred budget range — the closer a program
                    aligns with all three, the higher its match score.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="flex flex-1 flex-col gap-5 lg:flex-row lg:items-start">
            {/* Filters — desktop; header stays fixed while the options scroll inside the pinned panel */}
            <aside
              ref={filterPanelRef}
              className="hidden flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-0 lg:flex lg:w-72"
            >
              <div className="border-b border-gray-100 bg-gradient-to-br from-red-50/80 via-white to-white px-5 py-4">
                <div className="flex items-center justify-between">
                  {filterHeading}
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    disabled={activeFilterCount === 0}
                    className="text-xs font-semibold text-red-600 transition hover:underline disabled:cursor-default disabled:text-gray-300 disabled:no-underline"
                  >
                    Clear all
                  </button>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  <span className="font-semibold text-gray-900">{sorted.length}</span> of {universities.length}{" "}
                  programs match your filters
                </p>
              </div>
              {/* Scrolls on its own; overscroll-contain stops it dragging the results list along */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 [scrollbar-width:thin]">{filterBody}</div>
            </aside>

            {/* Results */}
            <div ref={resultsTopRef} className="min-w-0 flex-1 scroll-mt-4 space-y-4">
              {/* Controls bar — sticky on every size; below lg it tucks into a floating button while scrolling */}
              <div
                className={`sticky -top-4 z-20 -mx-4 sm:-top-6 sm:-mx-2 ${controlsTucked ? "pointer-events-none" : ""}`}
              >
                <motion.div
                  ref={controlsPanelRef}
                  initial={false}
                  // Folds into / unfolds out of the floating button: a circle centred on the button
                  // closes down to the button's own size, with a slight scale and fade
                  // The clip is dropped once open, so the search/sort menus can hang below the bar
                  animate={
                    controlsTucked
                      ? { clipPath: [fabCircle(openRadius), fabCircle(22)], opacity: 0, scale: 0.97 }
                      : {
                          clipPath: [fabCircle(22), fabCircle(openRadius)],
                          opacity: 1,
                          scale: 1,
                          transitionEnd: { clipPath: "none" },
                        }
                  }
                  transition={
                    controlsTucked
                      ? {
                          clipPath: { duration: 0.5, ease: [0.65, 0, 0.35, 1] },
                          scale: { duration: 0.5, ease: [0.65, 0, 0.35, 1] },
                          opacity: { duration: 0.2, delay: 0.32, ease: "easeOut" },
                        }
                      : {
                          clipPath: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                          scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.12, ease: "easeOut" },
                        }
                  }
                  style={{
                    transformOrigin: isPhone ? "calc(100% - 38px) 34px" : "calc(100% - 30px) 34px",
                    willChange: "clip-path, opacity, transform",
                  }}
                  aria-hidden={controlsTucked || undefined}
                  className={`space-y-2.5 border-b border-gray-200/80 bg-[#f9fafb]/95 px-4 pb-3 pt-3 backdrop-blur-sm transition-shadow duration-300 sm:px-2 sm:pt-6 lg:bg-[#f9fafb] lg:backdrop-blur-none ${
                    controlsStuck ? "shadow-[0_12px_24px_-16px_rgba(15,23,42,0.35)]" : ""
                  }`}
                >
                <div className="relative z-10 flex items-center justify-between gap-2">
                <p className="min-w-0 text-xs text-gray-500 sm:flex-shrink-0 sm:text-sm">
                  {sorted.length > 0 && (
                    <>
                      Showing{" "}
                      <span className="font-semibold text-gray-900">
                        {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, sorted.length)}
                      </span>{" "}
                      of{" "}
                    </>
                  )}
                  <motion.span
                    key={sorted.length}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="inline-block font-bold text-gray-900"
                  >
                    {sorted.length}
                  </motion.span>{" "}
                  Universities Found
                </p>

                {/* Filters — compact mobile trigger beside the result count */}
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-2.5 text-xs font-semibold text-gray-700 shadow-sm transition active:scale-[0.99] lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>

              {/* University search (half) + Degree/Certifications toggle (half) on phones; Sort by joins them from sm */}
              <div className="relative z-20 flex items-center gap-2 sm:flex-wrap sm:gap-2.5">
                <div className="min-w-0 flex-1 sm:min-w-[210px] sm:max-w-xs">
                  <UniversityFilterDropdown
                    universities={universities}
                    value={selectedUniversity}
                    onChange={setSelectedUniversity}
                    placeholder={isPhone ? "University..." : "Filter by university (type or select)..."}
                    menuClassName="w-[calc(100vw-2rem)] sm:right-0 sm:w-auto"
                  />
                </div>

                <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5">
                <div
                  role="tablist"
                  aria-label="Program type"
                  className="flex h-10 w-full min-w-0 items-center rounded-xl border border-gray-200 bg-gray-50 p-0.5 sm:inline-flex sm:w-auto sm:flex-shrink-0 sm:p-1"
                >
                  {([
                    { kind: "Degree", label: "Degree", full: "Degree", count: degreeCount },
                    { kind: "Certification", label: "Certificate", full: "Certifications", count: certCount },
                  ] as const).map((t) => {
                    const active = effectiveCourseKind === t.kind;
                    return (
                      <button
                        key={t.kind}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCourseKind(t.kind)}
                        className={`relative flex h-full min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-lg px-1 text-[11px] font-semibold transition sm:flex-none sm:px-3 sm:text-xs ${
                          active ? "bg-white text-red-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        <span className="truncate sm:hidden">{t.label}</span>
                        <span className="hidden sm:inline">
                          {t.full}
                          {t.count > 0 ? ` (${t.count})` : ""}
                        </span>
                        {/* Phones: the count rides as a small badge so the label fits half the row */}
                        {t.count > 0 && (
                          <span
                            className={`ml-1 flex h-4 min-w-[1rem] flex-shrink-0 items-center justify-center rounded-full px-1 text-[9px] font-bold sm:hidden ${
                              active ? "bg-red-600 text-white" : "bg-gray-200 text-gray-600"
                            }`}
                          >
                            {t.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Sort by — full dropdown from sm; phones use the icon in the row below */}
                <div className="ml-auto hidden min-w-0 flex-1 items-center justify-end gap-1.5 text-sm sm:flex sm:flex-none">
                  <span className="flex-shrink-0 whitespace-nowrap text-gray-500">Sort by</span>
                  <div className="min-w-0 flex-1 sm:w-44 sm:flex-none">
                    <Dropdown
                      size="sm"
                      value={sortBy}
                      onChange={(v) => setSortBy(v as SortKey)}
                      align="right"
                      options={SORT_OPTIONS.map(({ value, label }) => ({ value, label }))}
                    />
                  </div>
                </div>
                </div>
              </div>

              {/* Phones: [Clear all | active chips (scroll sideways)] on the left, "Sort" + icon on the right */}
              <div className="relative z-10 flex items-center gap-2.5 sm:hidden">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  {activeChips.length > 0 ? (
                    <>
                      <button
                        type="button"
                        onClick={handleClearAll}
                        className="inline-flex h-7 flex-shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-gray-200 bg-white pl-2 pr-2.5 text-[11px] font-semibold text-gray-700 shadow-sm transition active:scale-95 active:bg-gray-50"
                      >
                        <RotateCcw className="h-3 w-3 text-red-500" strokeWidth={2.5} />
                        Clear all
                      </button>
                      <span aria-hidden className="h-5 w-px flex-shrink-0 bg-gray-200" />
                      <div className="-my-1 flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-1 pr-5 [-webkit-mask-image:linear-gradient(to_right,#000_82%,transparent)] [mask-image:linear-gradient(to_right,#000_82%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        <AnimatePresence initial={false} mode="popLayout">
                          {activeChips.map((chip) => (
                            <motion.button
                              layout
                              key={chip.key}
                              type="button"
                              onClick={chip.onRemove}
                              aria-label={`Remove filter: ${chip.label}`}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.15, layout: LAYOUT_SPRING }}
                              className="inline-flex h-7 flex-shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-red-200 bg-red-50 pl-2.5 pr-1.5 text-[11px] font-semibold text-red-700 transition-colors active:bg-red-100"
                            >
                              {chip.label}
                              <X className="h-3 w-3" strokeWidth={2.5} />
                            </motion.button>
                          ))}
                        </AnimatePresence>
                      </div>
                    </>
                  ) : (
                    <p className="flex min-w-0 items-center gap-1.5 text-[11px] text-gray-500">
                      <Sparkles className="h-3.5 w-3.5 flex-shrink-0 text-red-500" />
                      <span className="truncate">No filters applied — showing all matches</span>
                    </p>
                  )}
                </div>

                <div ref={sortMenuRef} className="relative flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setSortMenuOpen((v) => !v)}
                    aria-label={`Sort results (currently ${sortLabel})`}
                    aria-haspopup="menu"
                    aria-expanded={sortMenuOpen}
                    className="group flex items-center gap-2 border-l border-gray-200 pl-2.5 active:opacity-80"
                  >
                    <span className="flex flex-col items-end leading-tight">
                      <span className={`text-xs font-bold transition-colors ${sortMenuOpen ? "text-red-600" : "text-gray-800"}`}>
                        Sort
                      </span>
                    </span>
                    <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm transition-[box-shadow,border-color,background-color] duration-300 group-active:scale-95 ${
                      sortMenuOpen
                        ? "border-transparent bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-[0_6px_16px_-6px_rgba(220,38,38,0.7)]"
                        : "border-red-100 bg-gradient-to-br from-white via-white to-red-50 text-red-600 shadow-[0_4px_12px_-8px_rgba(220,38,38,0.6)]"
                    }`}
                  >
                    <motion.span
                      animate={{ rotate: sortMenuOpen ? 180 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="flex"
                    >
                      <ArrowDownWideNarrow className="h-[18px] w-[18px]" strokeWidth={2.25} />
                    </motion.span>
                    <AnimatePresence>
                      {sortBy !== "match" && (
                        <motion.span
                          key="sort-dot"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 26 }}
                          className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 ring-2 ring-white"
                        />
                      )}
                    </AnimatePresence>
                    </span>
                  </button>

                  <AnimatePresence>
                    {sortMenuOpen && (
                      <motion.div
                        role="menu"
                        aria-label="Sort by"
                        initial={{ opacity: 0, y: -8, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
                        exit={{ opacity: 0, y: -6, scale: 0.96, transition: { duration: 0.16, ease: "easeIn" } }}
                        style={{ transformOrigin: "top right" }}
                        className="absolute right-0 top-full z-40 mt-2 w-56 overflow-hidden rounded-2xl border border-gray-100 bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.28)]"
                      >
                        <p className="px-2.5 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Sort by
                        </p>
                        {SORT_OPTIONS.map((o, i) => {
                          const active = o.value === sortBy;
                          const Icon = o.icon;
                          return (
                            <motion.button
                              initial={{ opacity: 0, x: 8 }}
                              animate={{ opacity: 1, x: 0, transition: { delay: 0.04 + i * 0.04, duration: 0.22, ease: EASE_OUT } }}
                              key={o.value}
                              type="button"
                              role="menuitemradio"
                              aria-checked={active}
                              onClick={() => {
                                setSortBy(o.value);
                                setSortMenuOpen(false);
                              }}
                              className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors ${
                                active ? "bg-red-50 font-semibold text-red-600" : "text-gray-700 active:bg-gray-50"
                              }`}
                            >
                              <span
                                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl transition-colors ${
                                  active
                                    ? "bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-[0_4px_10px_-4px_rgba(220,38,38,0.7)]"
                                    : "bg-gradient-to-br from-gray-50 to-gray-100 text-gray-500 ring-1 ring-inset ring-gray-200/70"
                                }`}
                              >
                                <Icon className="h-4 w-4" strokeWidth={2.25} />
                              </span>
                              <span className="flex-1">{o.label}</span>
                              {active && (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring", stiffness: 500, damping: 24 }}
                                  className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-white"
                                >
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                </motion.span>
                              )}
                            </motion.button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
                </motion.div>

                {/* Floating button the bar tucks into while scrolling (below lg) — tap to bring it back */}
                <AnimatePresence>
                  {controlsTucked && (
                    <motion.button
                      key="controls-fab"
                      type="button"
                      onClick={showControls}
                      aria-label="Show search, filters and sorting"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { duration: 0.2, delay: 0.26 } }}
                      exit={{ opacity: 0, transition: { duration: 0.14, ease: "easeIn" } }}
                      whileTap={{ scale: 0.95 }}
                      style={{ transformOrigin: "calc(100% - 22px) 50%" }}
                      className="pointer-events-auto absolute right-4 top-3 flex h-11 items-center sm:right-2 lg:hidden"
                    >
                      {/* Label pill — slides out from behind the round button so it's clear what it does */}
                      <motion.span
                        initial={{ opacity: 0, x: 28, scaleX: 0.6 }}
                        animate={{ opacity: 1, x: 0, scaleX: 1 }}
                        transition={{ duration: 0.45, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: "right center" }}
                        className="-mr-6 flex h-9 flex-col justify-center rounded-full border border-red-100 bg-white/95 pl-3.5 pr-8 text-left shadow-[0_8px_20px_-10px_rgba(220,38,38,0.55)] backdrop-blur"
                      >
                        <span className="whitespace-nowrap text-[11.5px] font-bold leading-tight text-gray-900">
                          Filters &amp; Sort
                        </span>
                        <span className="whitespace-nowrap text-[10px] font-semibold leading-tight text-red-600">
                          {sorted.length} {sorted.length === 1 ? "university" : "universities"}
                        </span>
                      </motion.span>

                      {/* Round button */}
                      <motion.span
                        initial={{ scale: 0.6 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 360, damping: 20, delay: 0.26 }}
                        className="matcher-fab relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 via-red-600 to-red-700 text-white ring-[3px] ring-white"
                      >
                        {/* Glossy highlight on the upper half */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/45 to-white/0"
                        />
                        <motion.span
                          initial={{ rotate: -35, scale: 0.7 }}
                          animate={{ rotate: 0, scale: 1 }}
                          transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.32 }}
                          className="relative flex"
                        >
                          <SlidersHorizontal className="h-5 w-5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]" strokeWidth={2.4} />
                        </motion.span>
                        <Sparkles
                          aria-hidden
                          className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 text-amber-200"
                          strokeWidth={2.5}
                        />
                        {activeFilterCount > 0 && (
                          <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                            {activeFilterCount}
                          </span>
                        )}
                      </motion.span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Animated fee: the gradient slowly flows across the amount (CSS only, no layout change) */}
              <style>{`
                @keyframes matcher-fee-flow { from { background-position: 0% 50%; } to { background-position: 200% 50%; } }
                .matcher-fee {
                  background-image: linear-gradient(90deg, #dc2626, #f43f5e, #fb923c, #f43f5e, #dc2626);
                  background-size: 200% auto;
                  -webkit-background-clip: text;
                  background-clip: text;
                  color: transparent;
                  animation: matcher-fee-flow 4s linear infinite;
                }
                @keyframes matcher-fab-glow {
                  0%, 100% { box-shadow: 0 0 0 3px #fff, 0 10px 22px -8px rgba(220,38,38,0.65), 0 0 0 3px rgba(244,63,94,0.35); }
                  50% { box-shadow: 0 0 0 3px #fff, 0 12px 26px -8px rgba(220,38,38,0.75), 0 0 0 12px rgba(244,63,94,0); }
                }
                .matcher-fab { animation: matcher-fab-glow 2.4s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) { .matcher-fee, .matcher-fab { animation: none; } }
              `}</style>

              <AnimatePresence initial={false}>
                {activeChips.length > 0 && (
                  <motion.div key="active-chips" {...collapse} className="hidden overflow-hidden sm:block">
                    <div className="flex flex-wrap items-center gap-2">
                      <AnimatePresence initial={false} mode="popLayout">
                        {activeChips.map((chip) => (
                          <motion.button
                            layout
                            key={chip.key}
                            type="button"
                            onClick={chip.onRemove}
                            aria-label={`Remove filter: ${chip.label}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.15, layout: LAYOUT_SPRING }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 py-1 pl-3 pr-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
                          >
                            {chip.label}
                            <X className="h-3 w-3" strokeWidth={2.5} />
                          </motion.button>
                        ))}
                      </AnimatePresence>
                      <button
                        type="button"
                        onClick={handleClearAll}
                        className="px-1 text-xs font-semibold text-gray-500 transition hover:text-gray-900 hover:underline"
                      >
                        Clear all
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
              {loadingCourses ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-gray-100 bg-white p-12 text-center shadow-sm"
                >
                  <div className="mx-auto h-9 w-9 animate-spin rounded-full border-3 border-red-600 border-t-transparent" />
                  <p className="mt-4 text-sm font-semibold text-gray-800">
                    Finding matching university programs...
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Checking course fees, eligibility requirements, and budget ranges
                  </p>
                </motion.div>
              ) : pageItems.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.25, ease: EASE_OUT } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm"
                >
                  <p className="text-sm font-semibold text-gray-900">No universities match your filters</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Try widening your budget or clearing a few filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClearAll();
                      setSearch("");
                    }}
                    className="mt-4 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.98]"
                  >
                    Reset All Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`page-${currentPage}`}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4"
                >
                  <AnimatePresence mode="popLayout">
                  {pageItems.map((u) => {
                    return (
                      // Motion lives on a wrapper so framer's transforms don't override the card's CSS hover lift
                      <motion.div
                        key={u.id}
                        layout="position"
                        variants={cardVariants}
                        exit="exit"
                        transition={{ layout: LAYOUT_SPRING }}
                      >
                      <div
                        className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-[0_10px_28px_-20px_rgba(15,23,42,0.45)] sm:gap-5 sm:p-5 sm:shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-red-200 hover:shadow-lg hover:shadow-red-100/50 sm:flex-row sm:items-center"
                      >
                        <div className="relative h-36 w-full flex-shrink-0 overflow-hidden rounded-xl bg-gray-50 sm:h-32 sm:w-40">
                          <UniImage src={u.image} alt={u.name} className="object-cover" />
                          <span className="absolute left-2 top-2 rounded-md bg-gradient-to-r from-red-600 to-rose-500 px-2 py-1 text-xs font-bold text-white shadow-[0_6px_14px_-6px_rgba(220,38,38,0.7)]">
                            {u.matchScore}% Match
                          </span>
                          {/* Phones: rating on the image */}
                          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-white/95 px-1.5 py-0.5 text-[11px] font-bold text-gray-800 shadow-sm sm:hidden">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            {u.rating.toFixed(1)}
                            <span className="font-medium text-gray-400">
                              ({(u.reviews / 1000).toFixed(1).replace(".0", "")}k)
                            </span>
                          </span>
                          {/* Phones: university name over the image */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pb-2 pt-10 sm:hidden">
                            <p className="line-clamp-2 text-[13px] font-extrabold uppercase leading-snug tracking-wide text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
                              {u.name}
                            </p>
                          </div>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="hidden flex-wrap items-center gap-2 sm:flex">
                            {/* shown on the image on phones */}
                            <span className="hidden text-xs font-bold tracking-wide text-red-600 sm:inline">
                              {u.name.toUpperCase()}
                            </span>
                            <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                              {u.rating.toFixed(1)}{" "}
                              <span className="text-gray-400">
                                ({(u.reviews / 1000).toFixed(1).replace(".0", "")}k reviews)
                              </span>
                            </span>
                            {u.ecampusAssured && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                                <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                                eCampus Assured
                              </span>
                            )}
                          </div>

                          {/* Course name — on phones with "Annual Fee ₹…" on the same line */}
                          {u.ecampusAssured && (
                            <div className="mb-1 sm:hidden">
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
                                <BadgeCheck className="h-3 w-3 text-emerald-600" />
                                eCampus Assured
                              </span>
                            </div>
                          )}
                          <div className="flex items-baseline justify-between gap-3 sm:block">
                            <p className="min-w-0 flex-1 pt-0.5 text-[15px] font-bold leading-snug text-gray-900 sm:mt-1.5 sm:pt-0 sm:text-lg sm:font-semibold">
                              {u.program}
                            </p>
                            {/* same line height as before — colour & weight do the work */}
                            <p className="flex flex-shrink-0 items-baseline gap-1.5 whitespace-nowrap sm:hidden">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Annual Fee</span>
                              <span className="matcher-fee text-[16px] font-extrabold tracking-tight">
                                ₹{u.fee.toLocaleString("en-IN")}
                              </span>
                            </p>
                          </div>

                          {/* Phones: duration · eligibility, then scholarship, then tags (sm+ keeps the original order) */}
                          <div className="flex flex-col sm:block">
                          <div className="order-3 mt-2.5 flex flex-wrap gap-1.5 sm:order-none sm:mt-2.5 sm:gap-2">
                            {(u.tags && u.tags.length > 0 ? u.tags : [
                              ...u.accreditations.map((a) => ACCREDITATION_CHIP_LABEL[a] || a),
                              ...u.features.map((f) => FEATURE_CHIP_LABEL[f] || f),
                            ]).map((badge) => (
                              <span
                                key={badge}
                                // "N+ Hiring Partners" shows on tablet / desktop only (hidden on phones)
                                className={`rounded-full bg-gray-50 px-2.5 py-1 text-[11px] font-medium text-gray-600 ring-1 ring-gray-100 sm:px-3 sm:py-1.5 sm:text-xs sm:ring-0 ${
                                  /hiring partners/i.test(badge) ? "hidden sm:inline-block" : ""
                                }`}
                              >
                                {badge}
                              </span>
                            ))}
                          </div>

                          {/* Annual fee — sm+ only (shown beside the course name on phones) */}
                          <p className="mt-3 hidden items-baseline gap-2 sm:flex">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Annual Fee</span>
                            <span className="matcher-fee text-base font-extrabold tracking-tight">
                              ₹{u.fee.toLocaleString("en-IN")}
                            </span>
                          </p>
                          {u.scholarshipNote && (
                            <p className="order-2 mt-1.5 flex items-center gap-1.5 text-[12px] font-semibold text-gray-700 sm:order-none sm:mt-1 sm:text-xs">
                              <Sparkles className="h-3.5 w-3.5 flex-shrink-0 text-amber-500" />
                              {u.scholarshipNote}
                            </p>
                          )}
                          <p className="order-1 mt-1 text-[11.5px] text-gray-500 sm:order-none sm:mt-0.5 sm:text-xs sm:text-gray-400">
                            {u.durationNote}
                            {u.eligibility ? ` · Eligibility: ${u.eligibility}` : ""}
                          </p>
                          </div>
                        </div>

                        <div className="flex flex-shrink-0 flex-col gap-2 border-t border-gray-100 pt-3 sm:w-40 sm:gap-3 sm:border-0 sm:pt-0">
                        <div className="flex gap-2 sm:flex-col sm:gap-2.5">
                          <button
                            type="button"
                            onClick={() => askIsThisForMe(u)}
                            className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-gray-200 px-3 py-2 text-[13px] font-semibold text-gray-700 transition hover:border-red-200 hover:bg-red-50/60 hover:text-red-700 active:scale-[0.97] sm:flex-none sm:w-full sm:px-4 sm:py-2.5 sm:text-sm"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-red-500" />
                            Is this for me?
                          </button>
                          {u.ecampusAssured && (
                            <ApplyButton
                              applied={isAppliedTo(appliedKeys, listingToTarget(u))}
                              onApply={() => setApplyFor(u)}
                              className="flex-1 sm:w-full sm:flex-none"
                            />
                          )}
                        </div>
                        <AppliedBadge count={u.applied} seed={u.id} />
                        </div>
                      </div>
                      </motion.div>
                    );
                  })}
                  </AnimatePresence>
                </motion.div>
              )}
              </AnimatePresence>

              {/* Pagination */}
              {sorted.length > 0 && (
                <motion.div layout="position" transition={{ layout: LAYOUT_SPRING }} className="flex items-center justify-center gap-1 pt-2 sm:gap-1.5">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => goToPage(Math.max(1, currentPage - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:bg-gray-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {/* Five page numbers at a time; "…" jumps to the previous / next five */}
                  {blockStart > 1 && (
                    <button
                      type="button"
                      onClick={() => goToPage(blockStart - PAGE_WINDOW)}
                      aria-label={`Pages ${blockStart - PAGE_WINDOW}–${blockStart - 1}`}
                      className="flex h-8 w-6 items-center justify-center rounded-full text-sm font-semibold text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                    >
                      …
                    </button>
                  )}
                  {Array.from({ length: blockEnd - blockStart + 1 }, (_, i) => blockStart + i).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => goToPage(n)}
                      aria-current={n === currentPage ? "page" : undefined}
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                        n === currentPage ? "text-white" : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {/* Active indicator glides between page numbers */}
                      {n === currentPage && (
                        <motion.span
                          layoutId="matcher-active-page"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-red-600 shadow-sm"
                        />
                      )}
                      <span className="relative">{n}</span>
                    </button>
                  ))}
                  {blockEnd < totalPages && (
                    <button
                      type="button"
                      onClick={() => goToPage(blockEnd + 1)}
                      aria-label={`Pages ${blockEnd + 1}–${Math.min(totalPages, blockEnd + PAGE_WINDOW)}`}
                      className="flex h-8 w-6 items-center justify-center rounded-full text-sm font-semibold text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                    >
                      …
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:bg-gray-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}

            </div>
          </div>
        </main>
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            key="filter-sheet"
            {...backdropMotion}
            onClick={() => setFiltersOpen(false)}
            className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ y: "100%" }}
              animate={{ y: 0, transition: { type: "spring", stiffness: 380, damping: 38 } }}
              exit={{ y: "100%", transition: { duration: 0.2, ease: "easeIn" } }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-3xl bg-white shadow-2xl"
            >
              <div className="mx-auto mt-2.5 h-1 w-10 flex-shrink-0 rounded-full bg-gray-200" />
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
                {filterHeading}
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* University Filter Dropdown (Assured universities first per Admin Assured Arrangement) */}
              <div className="max-w-md">
                <UniversityFilterDropdown
                  universities={universities}
                  value={selectedUniversity}
                  onChange={setSelectedUniversity}
                  placeholder="Filter by university (type or select)..."
                />
              </div>
              <div className="flex-1 overflow-y-auto px-5">{filterBody}</div>
              <div className="flex gap-3 border-t border-gray-100 px-5 py-4">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  disabled={activeFilterCount === 0}
                  className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 active:scale-[0.98]"
                >
                  Show {sorted.length} {sorted.length === 1 ? "result" : "results"}
                </button>
              </div>

              {/* University Filter Dropdown (Assured universities first per Admin Assured Arrangement) */}
              <div className="max-w-md">
                <UniversityFilterDropdown
                  universities={universities}
                  value={selectedUniversity}
                  onChange={setSelectedUniversity}
                  placeholder="Filter by university (type or select)..."
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AiChatPanel open={aiChatOpen} onClose={closeAiChat} />

      <ApplyChoiceModal target={applyTarget} similar={applySimilar} onClose={closeApply} />

    </div>
    </MotionConfig>
  );
}

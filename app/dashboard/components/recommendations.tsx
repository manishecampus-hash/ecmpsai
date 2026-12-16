"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, FileText, Sparkles, Star, X } from "lucide-react";
import UniImage from "@/components/ui/uniImage";
import AppliedBadge from "./applied-badge";
import UniversityFilterDropdown from "./university-filter-dropdown";
import { useAgent } from "./agent/agent-shell";
import ApplyChoiceModal from "./applications/apply-choice-modal";
import ApplyButton from "./applications/apply-button";
import { isAppliedTo, useAppliedKeys, type ApplyTarget } from "./applications/applied-store";
import type { StudentProfile } from "../types";
import type { ResumeScanPayload } from "./resume-scan/resume-scan-screen";
import {
  type RecommendationItem,
  FALLBACK_RECOMMENDATIONS_CATALOG,
} from "@/lib/recommendations";

interface RecommendationsProps {
  student?: StudentProfile;
}

type EnrichedRecommendationItem = RecommendationItem & {
  eligibilityStatus?: string;
  matchReason?: string;
};

const toTarget = (r: RecommendationItem): ApplyTarget => ({ university: r.university, program: r.title, image: r.image, fee: r.fee, match: r.matchScore });

export default function Recommendations({ student: propStudent }: RecommendationsProps) {
  const [recommendations, setRecommendations] = useState<EnrichedRecommendationItem[]>([]);
  const [allCatalogCourses, setAllCatalogCourses] = useState<any[]>([]);
  const [selectedUniversity, setSelectedUniversity] = useState("");
  const [resumeScan, setResumeScan] = useState<ResumeScanPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const agent = useAgent();
  const [applyFor, setApplyFor] = useState<RecommendationItem | null>(null);
  const closeApply = useCallback(() => setApplyFor(null), []);
  const appliedKeys = useAppliedKeys();

  const applyTarget = useMemo(() => (applyFor ? toTarget(applyFor) : null), [applyFor]);
  // AI Apply: other universities from these recommendations (topped up from the catalog)
  const similarTo = (r: RecommendationItem) => {
    const seen = new Set([r.university]);
    return [...recommendations, ...FALLBACK_RECOMMENDATIONS_CATALOG]
      .filter((x) => !seen.has(x.university) && seen.add(x.university))
      .slice(0, 3)
      .map(toTarget);
  };

  // "Is this for me?" asks the eCampus Agent to assess the program in Work mode.
  const askAboutRecommendation = (rec: RecommendationItem) =>
    agent?.startWork(
      `Is the ${rec.title} at ${rec.university} (${rec.fee}/year) right for me? Based on my profile, tell me how well it fits, and compare it with similar universities on fees, eligibility, accreditation and career outcomes. Do not start an application until I choose.`,
      { target: toTarget(rec), similar: similarTo(rec) },
    );

  const fetchRecommendations = useCallback(async (currentStudent?: StudentProfile) => {
    try {
      setLoading(true);

      // Determine active student data from argument or localStorage
      let activeStudent = currentStudent;
      if (!activeStudent && typeof window !== "undefined") {
        try {
          const saved = localStorage.getItem("ecampus_student");
          if (saved) activeStudent = JSON.parse(saved);
        } catch { }
      }

      // Build query string params from student's answers
      const params = new URLSearchParams();
      if (activeStudent?.advisorProfile?.coursePreference) {
        params.set("coursePreference", activeStudent.advisorProfile.coursePreference);
      } else if (activeStudent?.course) {
        params.set("coursePreference", activeStudent.course);
      } else if (activeStudent?.coursesInterested?.[0]) {
        params.set("coursePreference", activeStudent.coursesInterested[0]);
      }

      if (activeStudent?.advisorProfile?.highestQualification) {
        params.set("highestQualification", activeStudent.advisorProfile.highestQualification);
      }
      if (activeStudent?.advisorProfile?.budget) {
        params.set("budget", activeStudent.advisorProfile.budget);
      }
      if (activeStudent?.advisorProfile?.category) {
        params.set("category", activeStudent.advisorProfile.category);
      }
      if (activeStudent?.state) {
        params.set("state", activeStudent.state);
      }

      const res = await fetch(`/api/recommendations?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data?.success && Array.isArray(data.recommendations) && data.recommendations.length > 0) {
          setRecommendations(data.recommendations);
        }
      }
    } catch (err) {
      console.error("Failed to load recommendations:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch on mount or when propStudent changes
  useEffect(() => {
    fetchRecommendations(propStudent);
  }, [fetchRecommendations, propStudent]);

  // Load full university catalog for the Overview university filter dropdown
  useEffect(() => {
    let active = true;
    fetch("/api/matcher/courses?coursePreference=all&limit=500")
      .then((r) => r.json())
      .then((data) => {
        if (active && data?.success && Array.isArray(data.courses)) {
          setAllCatalogCourses(data.courses);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Load any saved resume scan results and listen for new scans
  useEffect(() => {
    const loadResumeScan = () => {
      try {
        const raw = localStorage.getItem("ecampus_resume_analysis");
        if (raw) {
          const parsed = JSON.parse(raw) as ResumeScanPayload;
          if (parsed?.matchedCourses?.length > 0) {
            setResumeScan(parsed);
            return;
          }
        }
      } catch { }
      setResumeScan(null);
    };

    loadResumeScan();
    window.addEventListener("ecampus-resume-analyzed", loadResumeScan);
    return () => {
      window.removeEventListener("ecampus-resume-analyzed", loadResumeScan);
    };
  }, []);

  const clearResumeFilter = () => {
    try {
      localStorage.removeItem("ecampus_resume_analysis");
    } catch { }
    setResumeScan(null);
  };

  const universityFilterOptions = useMemo(() => {
    if (allCatalogCourses.length > 0) {
      return allCatalogCourses.map((c) => ({
        name: c.name,
        ecampusAssured: Boolean(c.ecampusAssured),
        assuredOrder: typeof c.assuredOrder === "number" ? c.assuredOrder : null,
      }));
    }
    return recommendations.map((r) => ({
      name: r.university,
      ecampusAssured: Boolean(r.ecampusAssured),
      assuredOrder: typeof r.assuredOrder === "number" ? r.assuredOrder : null,
    }));
  }, [allCatalogCourses, recommendations]);

  const displayRecommendations: EnrichedRecommendationItem[] = useMemo(() => {
    if (selectedUniversity) {
      const target = selectedUniversity.toLowerCase();
      if (allCatalogCourses.length > 0) {
        const matched = allCatalogCourses
          .filter((c) => String(c.name || "").toLowerCase() === target)
          .slice(0, 6)
          .map((c) => ({
            id: c.id,
            image: c.image,
            match: `${c.matchScore}% Match`,
            matchScore: c.matchScore,
            university: String(c.name || "").toUpperCase(),
            rating: Number(c.rating || 4.8).toFixed(1),
            reviews:
              c.reviews >= 1000
                ? `${(c.reviews / 1000).toFixed(1).replace(".0", "")}k reviews`
                : `${c.reviews || 0} reviews`,
            applied: c.applied || 1000,
            seed: c.id,
            title: c.program,
            tags: Array.isArray(c.tags) ? c.tags.slice(0, 4) : [],
            fee: `₹${Number(c.fee || 0).toLocaleString("en-IN")}`,
            duration: c.durationNote,
            slug: c.slug,
            ecampusAssured: Boolean(c.ecampusAssured),
            assuredOrder: typeof c.assuredOrder === "number" ? c.assuredOrder : null,
          }));
        if (matched.length > 0) return matched;
      }
      return recommendations.filter((r) => r.university.toLowerCase() === target);
    }
    if (resumeScan && resumeScan.matchedCourses.length > 0) {
      return resumeScan.matchedCourses.slice(0, 4).map((c) => ({
        id: c.id,
        image: c.image,
        match: c.match,
        matchScore: c.matchScore,
        university: c.university,
        rating: c.rating,
        reviews: c.reviews,
        applied: c.applied,
        seed: c.seed,
        title: c.program,
        tags: c.tags,
        fee: c.fee,
        duration: c.duration,
        slug: c.slug,
        eligibilityStatus: c.eligibilityStatus,
        matchReason: c.matchReason,
      }));
    }
    return recommendations.length > 0
      ? recommendations
      : FALLBACK_RECOMMENDATIONS_CATALOG.slice(0, 2);
  }, [resumeScan, recommendations, selectedUniversity, allCatalogCourses]);

  // Listen for login/signup/advisor updates in real-time
  useEffect(() => {
    const handleAuthChange = () => {
      let latestStudent: StudentProfile | undefined;
      try {
        const saved = localStorage.getItem("ecampus_student");
        if (saved) latestStudent = JSON.parse(saved);
      } catch { }
      fetchRecommendations(latestStudent);
    };

    window.addEventListener("ecampus-auth-change", handleAuthChange);
    return () => {
      window.removeEventListener("ecampus-auth-change", handleAuthChange);
    };
  }, [fetchRecommendations]);

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      {/* Animated fee on phones (same as the AI Degree Finder cards) */}
      <style>{`
        @keyframes rec-fee-flow { from { background-position: 0% 50%; } to { background-position: 200% 50%; } }
        .rec-fee {
          background-image: linear-gradient(90deg, #dc2626, #f43f5e, #fb923c, #f43f5e, #dc2626);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: rec-fee-flow 4s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) { .rec-fee { animation: none; } }
      `}</style>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="w-full text-center sm:w-auto sm:text-left">
          <h2 className="text-xl font-bold text-gray-900">
            AI Degree Recommendations
          </h2>
          <p className="mt-0.5 text-sm text-gray-400">
            {resumeScan
              ? "Personalized courses matched from your uploaded resume, experience & eligibility"
              : "Live alignment calculated from your academic transcript & career target"}
          </p>
        </div>
        {resumeScan && (
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
            <FileText className="h-3.5 w-3.5 text-emerald-600" />
            <span className="max-w-[220px] truncate">
              Resume: {resumeScan.fileName} ({resumeScan.analysis.highestQualification})
            </span>
            <button
              type="button"
              onClick={clearResumeFilter}
              title="Clear resume recommendations"
              className="rounded-full p-0.5 text-emerald-700 transition hover:bg-emerald-200/70"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* University Filter Dropdown (Assured universities first per Admin Assured Arrangement) */}
      <div className="mt-4 max-w-md">
        <UniversityFilterDropdown
          universities={universityFilterOptions}
          value={selectedUniversity}
          onChange={setSelectedUniversity}
          placeholder="Filter by university (type or select)..."
        />
      </div>

      <div className="mt-5 space-y-5">
        {loading && !resumeScan && recommendations.length === 0 ? (
          <div className="flex animate-pulse flex-col gap-5 rounded-xl border border-gray-100 p-5 sm:flex-row sm:items-center">
            <div className="h-36 w-full flex-shrink-0 rounded-xl bg-gray-200 sm:h-32 sm:w-40" />
            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-3 w-32 rounded bg-gray-200" />
                <div className="h-3 w-16 rounded bg-gray-200" />
              </div>
              <div className="h-5 w-3/4 rounded bg-gray-200" />
              <div className="flex flex-wrap gap-2 pt-1">
                <div className="h-6 w-24 rounded-full bg-gray-100" />
                <div className="h-6 w-20 rounded-full bg-gray-100" />
                <div className="h-6 w-28 rounded-full bg-gray-100" />
              </div>
              <div className="h-4 w-40 rounded bg-gray-200" />
            </div>
            <div className="flex flex-shrink-0 flex-col gap-3 sm:w-40">
              <div className="h-10 w-full rounded-full bg-gray-200" />
              <div className="h-10 w-full rounded-full bg-gray-200" />
            </div>
          </div>
        ) : (
          displayRecommendations.map((rec) => (
            <div
              key={rec.id || rec.university}
              className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-[0_10px_28px_-20px_rgba(15,23,42,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-lg hover:shadow-red-100/60 sm:flex-row sm:items-center sm:gap-5 sm:rounded-xl sm:p-5 sm:shadow-none"
            >
              <div className="relative h-36 w-full flex-shrink-0 overflow-hidden rounded-xl bg-gray-50 sm:h-32 sm:w-40">
                <UniImage src={rec.image} alt={rec.university} className="object-cover" />
                <span className="absolute left-2 top-2 rounded-md bg-red-600 px-2 py-1 text-xs font-bold text-white shadow-sm">
                  {rec.match}
                </span>
                {/* Phones: rating on the image */}
                <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-white/95 px-1.5 py-0.5 text-[11px] font-bold text-gray-800 shadow-sm sm:hidden">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {rec.rating}
                  <span className="font-medium text-gray-400">({rec.reviews.replace(/\s*reviews?/i, "")})</span>
                </span>
                {/* Phones: university name over the image */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pb-2 pt-10 sm:hidden">
                  <p className="line-clamp-2 text-[13px] font-extrabold uppercase leading-snug tracking-wide text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
                    {rec.university}
                  </p>
                </div>
              </div>

              <div className="min-w-0 flex-1">
                {/* University & rating — on the image on phones */}
                <div className="hidden flex-wrap items-center gap-2 sm:flex">
                  <span className="text-xs font-bold tracking-wide text-red-600">
                    {rec.university}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {rec.rating}{" "}
                    <span className="text-gray-400">({rec.reviews})</span>
                  </span>
                  {rec.ecampusAssured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                      eCampus Assured
                    </span>
                  )}
                  {rec.eligibilityStatus && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      {rec.eligibilityStatus}
                    </span>
                  )}
                </div>

                {/* Course name (2 lines max on phones), with the annual fee beside it on phones */}
                {rec.ecampusAssured && (
                  <div className="mb-1 sm:hidden">
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
                      <BadgeCheck className="h-3 w-3 text-emerald-600" />
                      eCampus Assured
                    </span>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-3 sm:block">
                  <p
                    title={rec.title}
                    className="line-clamp-2 min-w-0 flex-1 pt-0.5 text-[15px] font-bold leading-snug text-gray-900 sm:mt-1.5 sm:line-clamp-none sm:pt-0 sm:text-lg sm:font-semibold"
                  >
                    {rec.title}
                  </p>
                  <p className="flex flex-shrink-0 items-baseline gap-1.5 whitespace-nowrap sm:hidden">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Annual Fee</span>
                    <span className="rec-fee text-[16px] font-extrabold tracking-tight">{rec.fee}</span>
                  </p>
                </div>

                {rec.matchReason && (
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">
                    {rec.matchReason}
                  </p>
                )}

                <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                  {rec.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-50 px-2.5 py-1 text-[11px] font-medium text-gray-600 ring-1 ring-gray-100 sm:px-3 sm:py-1.5 sm:text-xs sm:ring-0"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Annual fee — beside the course name on phones */}
                <p className="mt-3 hidden text-sm text-gray-500 sm:block">
                  Annual Fee{" "}
                  <span className="font-semibold text-gray-900">
                    {rec.fee}
                  </span>{" "}
                  / year
                </p>
              </div>

              <div className="flex flex-shrink-0 flex-col gap-2 border-t border-gray-100 pt-3 sm:w-40 sm:gap-3 sm:border-0 sm:pt-0">
                {/* Phones: both buttons on one line */}
                <div className="flex gap-2 sm:flex-col sm:gap-2.5">
                  <button
                    type="button"
                    onClick={() => askAboutRecommendation(rec)}
                    className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-gray-200 px-3 py-2 text-[13px] font-semibold text-gray-700 transition hover:border-red-200 hover:bg-red-50/60 hover:text-red-700 active:scale-[0.97] sm:w-full sm:flex-none sm:px-4 sm:py-2.5 sm:text-sm"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-red-500" />
                    Is this for me?
                  </button>
                  {rec.ecampusAssured && (
                    <ApplyButton
                      applied={isAppliedTo(appliedKeys, toTarget(rec))}
                      onApply={() => setApplyFor(rec)}
                      className="flex-1 sm:w-full sm:flex-none"
                    />
                  )}
                </div>
                <AppliedBadge count={rec.applied} seed={rec.seed} />
              </div>
            </div>
          ))
        )}
      </div>

      {/* After the cards: go to the full matcher */}
      <div className="mt-5 flex justify-center">
        <Link
          href={
            resumeScan?.analysis?.recommendedDegrees?.length
              ? `/dashboard/matcher?degrees=${encodeURIComponent(
                resumeScan.analysis.recommendedDegrees.join(",")
              )}&qualification=${encodeURIComponent(
                resumeScan.analysis.highestQualification || ""
              )}`
              : "/dashboard/matcher"
          }
          className="group inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-6 py-2.5 text-sm font-bold text-red-700 transition-colors duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white"
        >
          View All Matches
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      <ApplyChoiceModal target={applyTarget} similar={applyFor ? similarTo(applyFor) : []} onClose={closeApply} />
    </div>
  );
}

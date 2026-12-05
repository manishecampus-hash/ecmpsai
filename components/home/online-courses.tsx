"use client";

import React, {
  useMemo,
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
  ArrowRight,
  Download,
  GraduationCap,
} from "lucide-react";
import { BrochureModal } from "@/components/form/apply-now-modal";
import { getFormCourses } from "@/data/form-courses";
import HighlightedText from "@/components/universities/HighlightedText";

// Phone carousel for the horizontal program list: which card is showing, a way to move to a card,
// and a gentle autoplay that runs only on phones, only while the list is on screen, never with
// reduced motion, and holds for a while after the visitor touches it. Only the list scrolls
// (horizontally); the page never moves.
const AUTOPLAY_MS = 3800;
const TOUCH_HOLD_MS = 8000;

function useMobileCarousel(
  containerRef: React.RefObject<HTMLDivElement | null>,
  count: number,
) {
  const [index, setIndex] = useState(0);
  const holdUntil = useRef(0);

  const cards = useCallback(
    () => Array.from(containerRef.current?.querySelectorAll<HTMLElement>(":scope > article") ?? []),
    [containerRef],
  );

  const goTo = useCallback(
    (i: number) => {
      const el = containerRef.current;
      const list = cards();
      if (!el || list.length === 0) return;
      const target = list[Math.max(0, Math.min(i, list.length - 1))];
      el.scrollTo({ left: target.offsetLeft - list[0].offsetLeft, behavior: "smooth" });
    },
    [containerRef, cards],
  );

  const hold = useCallback(() => {
    holdUntil.current = Date.now() + TOUCH_HOLD_MS;
  }, []);

  // Track the card in view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      const list = cards();
      if (list.length < 2) return setIndex(0);
      const step = list[1].offsetLeft - list[0].offsetLeft;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const i = atEnd ? list.length - 1 : Math.round(el.scrollLeft / step);
      setIndex(Math.max(0, Math.min(i, list.length - 1)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, [containerRef, cards, count]);

  // Autoplay (phones only)
  useEffect(() => {
    const el = containerRef.current;
    if (!el || count < 2) return;
    const phone = window.matchMedia("(max-width: 639px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    el.addEventListener("pointerdown", hold, { passive: true });
    el.addEventListener("touchstart", hold, { passive: true });

    const id = setInterval(() => {
      if (!phone.matches || reduced.matches || !visible || document.hidden || Date.now() < holdUntil.current) return;
      const list = cards();
      if (list.length < 2) return;
      const step = list[1].offsetLeft - list[0].offsetLeft;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      el.scrollTo({ left: atEnd ? 0 : (Math.round(el.scrollLeft / step) + 1) * step, behavior: "smooth" });
    }, AUTOPLAY_MS);

    return () => {
      clearInterval(id);
      io.disconnect();
      el.removeEventListener("pointerdown", hold);
      el.removeEventListener("touchstart", hold);
    };
  }, [containerRef, cards, count, hold]);

  return { index, goTo, hold };
}

const preventFocusScroll = (e: React.SyntheticEvent) => {
  e.preventDefault();
};

// Card buttons: shared shape + a light sweep that crosses the button on hover
const cardBtnBase =
  "relative flex h-9 flex-1 items-center justify-center gap-1.5 overflow-hidden rounded-lg px-2 text-xs font-bold transition-all duration-300 active:scale-[0.97]";
const cardBtnPrimary = `${cardBtnBase} group/cta bg-[#ff3b4f] text-white shadow-[0_4px_12px_-6px_rgba(255,59,79,0.7)] hover:bg-[#e02035] hover:shadow-[0_8px_20px_-6px_rgba(255,59,79,0.75)]`;
const cardBtnOutline = `${cardBtnBase} group/vp border border-slate-300 bg-white text-slate-900 hover:border-[#ff3b4f] hover:bg-[#fff5f6] hover:text-[#e11d2e]`;

const ButtonShine = () => (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-[left] duration-700 ease-out group-hover/cta:left-[150%]"
  />
);

interface ProgramCategory {
  id: string;
  name: string;
  slug?: string;
  sortOrder?: number;
  isUncategorized?: boolean;
}

interface ProgramItem {
  id: string | number;
  title?: string;
  name?: string;
  image?: string;
  thumbnail?: string;
  ribbon?: string;
  learners?: string;
  numberOfStudents?: string;
  duration?: string;
  tab?: string;
  categoryId?: string | null;
  slug?: string;
  isFree?: boolean;
  mode?: string;
  brochureUrl?: string;
  shortDescription?: string;
  description?: string;
  details?: string;
  highlights?: string[];
  deadline?: string;
}

interface ProgramDataProps {
  title?: string;
  categories?: ProgramCategory[];
  programs?: ProgramItem[];
}

export interface ProgramsSectionProps {
  programData?: ProgramDataProps;
}

// Mode chip colours: known modes get fixed colours, anything else the admin types gets a neutral blue
const getModeBadgeProps = (rawMode?: string) => {
  const mode = (rawMode || "Online").trim() || "Online";
  const normalized = mode.toLowerCase();
  const label = mode.charAt(0).toUpperCase() + mode.slice(1);

  if (normalized === "online") {
    return { label, chip: "bg-emerald-50 text-emerald-700 ring-emerald-200/70", dot: "bg-emerald-500" };
  }
  if (normalized === "offline") {
    return { label, chip: "bg-amber-50 text-amber-700 ring-amber-200/70", dot: "bg-amber-500" };
  }
  if (normalized === "hybrid") {
    return { label, chip: "bg-indigo-50 text-indigo-700 ring-indigo-200/70", dot: "bg-indigo-500" };
  }
  return { label, chip: "bg-sky-50 text-sky-700 ring-sky-200/70", dot: "bg-sky-500" };
};

interface CardProgram {
  id: string | number;
  title: string;
  image: string;
  learners: string;
  duration: string;
  slug: string;
  isFree: boolean;
  mode: string;
  brochureUrl: string;
}

// Compact, equal-height program card. Every value comes from the admin panel, so each field is optional:
// a missing image shows a placeholder, a missing duration/learners simply drops out of the meta row.
const ProgramCard = React.memo(function ProgramCard({
  program,
  onBrochure,
}: {
  program: CardProgram;
  onBrochure: (program: CardProgram) => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const badge = getModeBadgeProps(program.mode);
  const hasLink = Boolean(program.slug && program.slug !== "#");
  const showImage = Boolean(program.image) && !imageFailed;

  const media = (
    <>
      {showImage ? (
        <img
          src={program.image}
          alt={program.title}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-slate-50">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
            <GraduationCap className="h-6 w-6" strokeWidth={1.6} />
          </span>
        </div>
      )}
    </>
  );

  return (
    <article className="group flex w-[calc(100vw-88px)] max-w-[320px] flex-none snap-start flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-[box-shadow,border-color,transform] duration-200 sm:w-[268px] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-slate-300 [@media(hover:hover)]:hover:shadow-[0_12px_28px_-14px_rgba(15,23,42,0.28)]">
      {hasLink ? (
        <a href={program.slug} tabIndex={-1} aria-hidden className="block h-[168px] flex-shrink-0 overflow-hidden bg-slate-100 sm:h-[150px]">
          {media}
        </a>
      ) : (
        <div className="h-[168px] flex-shrink-0 overflow-hidden bg-slate-100 sm:h-[150px]">{media}</div>
      )}

      <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5">
        {/* Title — one line; anything longer ends in "…" (full title on hover) */}
        <h3 title={program.title} className="truncate text-[14px] font-bold leading-5 text-slate-900">
          {hasLink ? (
            <a href={program.slug} className="transition-colors hover:text-[#e11d2e]">
              {program.title}
            </a>
          ) : (
            program.title
          )}
        </h3>

        {/* Meta: mode on the left, duration (and learners, when set) on the right */}
        <div className="mt-2 flex items-center justify-between gap-2">
          <span
            className={`inline-flex flex-shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${badge.chip}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
            {badge.label}
          </span>
          <div className="flex min-w-0 items-center gap-3 text-xs text-slate-600">
            {program.learners && (
              <span className="flex min-w-0 items-center gap-1">
                <Users className="h-3.5 w-3.5 flex-shrink-0 text-slate-400" strokeWidth={1.8} />
                <span className="truncate">{program.learners}</span>
              </span>
            )}
            {program.duration && (
              <span className="flex min-w-0 items-center gap-1">
                <Clock className="h-3.5 w-3.5 flex-shrink-0 text-slate-400" strokeWidth={1.8} />
                <span className="truncate font-medium">{program.duration}</span>
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto flex gap-2 pt-2.5">
          {hasLink && (
            <a href={program.slug} className={cardBtnOutline}>
              View Program
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/vp:translate-x-1" strokeWidth={2.4} />
            </a>
          )}
          {program.isFree ? (
            hasLink && (
              <a href={program.slug} className={cardBtnPrimary}>
                <ButtonShine />
                <span className="relative">Enroll Now</span>
              </a>
            )
          ) : (
            <button type="button" onClick={() => onBrochure(program)} className={cardBtnPrimary}>
              <ButtonShine />
              <Download className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-y-0.5" strokeWidth={2.4} />
              <span className="relative">Get Brochure</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
});

export default function ProgramsSection({ programData }: ProgramsSectionProps = {}) {
  const [activeTab, setActiveTab] = useState("all");
  const [activeMode, setActiveMode] = useState("all");
  const [showBrochureForm, setShowBrochureForm] = useState(false);
  /** Programme whose "Get Brochure" was clicked — sets the popup title and course list */
  const [brochureProgram, setBrochureProgram] = useState<string>("");

  const carouselRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const validCategoryIds = useMemo(() => {
    if (
      !programData?.categories ||
      !Array.isArray(programData.categories) ||
      programData.categories.length === 0
    ) {
      return new Set<string>();
    }
    return new Set(
      programData.categories
        .filter(
          (c) =>
            Boolean(c.id || (c as any)._id) &&
            !c.isUncategorized &&
            String(c.id || (c as any)._id).trim().toLowerCase() !== "uncategorized" &&
            c.name?.trim().toLowerCase() !== "uncategorized"
        )
        .map((c) => String(c.id || (c as any)._id).trim())
    );
  }, [programData]);

  const courseTabs = useMemo(() => {
    if (
      programData?.categories &&
      Array.isArray(programData.categories) &&
      programData.categories.length > 0
    ) {
      return [
        { id: "all", label: "All Courses" },
        ...programData.categories
          .filter(
            (c) =>
              Boolean(c.id || (c as any)._id) &&
              !c.isUncategorized &&
              String(c.id || (c as any)._id).trim().toLowerCase() !== "uncategorized" &&
              c.name?.trim().toLowerCase() !== "uncategorized"
          )
          .map((c) => ({
            id: String(c.id || (c as any)._id).trim(),
            label: c.name,
            isUncategorized: c.isUncategorized,
          })),
      ];
    }
    return [{ id: "all", label: "All Courses" }];
  }, [programData]);

  const allPrograms = useMemo(() => {
    if (
      programData?.programs &&
      Array.isArray(programData.programs) &&
      programData.programs.length > 0
    ) {
      return programData.programs.map((p, idx) => ({
        id: p.id || `prog-${idx}`,
        title: p.title || p.name || "",
        image: p.thumbnail || p.image || "",
        ribbon: p.ribbon || "DEGREE",
        learners: p.numberOfStudents
          ? `${p.numberOfStudents} Students`
          : p.learners || "",
        duration: p.duration ? p.duration.trim() : "",
        categoryId: p.categoryId || null,
        tab: p.tab || (p.categoryId ? p.categoryId : "uncategorized"),
        slug: p.slug
          ? `/${p.slug.replace(/^\/+/, "").replace(/^programs?\//, "")}`
          : "#",
        isFree: p.isFree ?? false,
        mode: p.mode || "online",
        brochureUrl: p.brochureUrl || "",
        shortDescription: p.shortDescription || p.description || "",
        description: p.description || p.shortDescription || "",
        details: p.details || "",
        highlights:
          p.highlights && p.highlights.length > 0
            ? p.highlights
            : [],
        deadline: p.deadline || "",
      }));
    }
    return [];
  }, [programData]);

  // Helper: check if a program is properly categorized and belongs to an existing category
  const isProgramCategorized = useCallback(
    (p: any) => {
      const rawCatId = p.categoryId?._id || p.categoryId?.id || p.categoryId;
      const catIdStr =
        rawCatId !== null && rawCatId !== undefined ? String(rawCatId).trim() : "";

      // 1. If missing, empty, or explicitly "uncategorized"
      if (!catIdStr || catIdStr.toLowerCase() === "uncategorized") {
        return false;
      }

      // 2. If tab or isUncategorized is explicitly "uncategorized"
      if (
        (p.tab && String(p.tab).trim().toLowerCase() === "uncategorized") ||
        p.isUncategorized
      ) {
        return false;
      }

      // 3. If categories list is available, the category must exist among valid categories
      if (validCategoryIds.size > 0 && !validCategoryIds.has(catIdStr)) {
        return false;
      }

      return true;
    },
    [validCategoryIds]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    allPrograms.forEach((p) => {
      if (!isProgramCategorized(p)) return;

      counts.all = (counts.all || 0) + 1;

      const rawCatId =
        (p.categoryId as any)?._id ||
        (p.categoryId as any)?.id ||
        p.categoryId;
      const catIdStr =
        rawCatId !== null && rawCatId !== undefined ? String(rawCatId).trim() : "";
      if (catIdStr) {
        counts[catIdStr] = (counts[catIdStr] || 0) + 1;
      }
      const tabStr = p.tab ? String(p.tab).trim() : "";
      if (tabStr && tabStr !== catIdStr) {
        counts[tabStr] = (counts[tabStr] || 0) + 1;
      }
    });
    return counts;
  }, [allPrograms, isProgramCategorized]);

  const dynamicModeTabs = useMemo(() => {
    const standardModes = ["Online", "Offline", "Hybrid"];
    const foundModes = new Set<string>();

    allPrograms.forEach((p) => {
      if (isProgramCategorized(p) && p.mode && typeof p.mode === "string" && p.mode.trim()) {
        const raw = p.mode.trim();
        const formatted = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
        foundModes.add(formatted);
      }
    });

    const orderedList = ["Online", "Offline", "Hybrid"];
    foundModes.forEach((m) => {
      if (!orderedList.includes(m)) {
        orderedList.push(m);
      }
    });

    return [
      { id: "all", label: "All" },
      ...orderedList.map((m) => ({
        id: m.toLowerCase(),
        label: m,
      })),
    ];
  }, [allPrograms, isProgramCategorized]);

  const filteredPrograms = useMemo(
    () =>
      allPrograms.filter((p) => {
        const isCategorized = isProgramCategorized(p);

        // When a program is uncategorized or there is no category present for it,
        // it must NOT come in the 'All' filter (or any category filter)
        if (!isCategorized) {
          return false;
        }

        let tabMatch = true;
        if (activeTab !== "all") {
          const rawCatId =
            (p.categoryId as any)?._id ||
            (p.categoryId as any)?.id ||
            p.categoryId;
          const catIdStr =
            rawCatId !== null && rawCatId !== undefined ? String(rawCatId).trim() : "";
          tabMatch = catIdStr === activeTab || String(p.tab).trim() === activeTab;
        }

        const progMode = (p.mode || "").trim().toLowerCase();
        const modeMatch =
          activeMode === "all" || progMode === activeMode.toLowerCase();
        return tabMatch && modeMatch;
      }),
    [allPrograms, activeTab, activeMode, isProgramCategorized],
  );

  // Signed-out visitors sign up first; otherwise open the brochure (http/https links only) and the lead form
  const openBrochure = useCallback((program: CardProgram) => {
    let isAuth = false;
    try {
      const raw = localStorage.getItem("ecampus_student");
      if (raw) {
        const u = JSON.parse(raw);
        isAuth = Boolean(u && (u.id || u.phone || u.email));
      }
    } catch {}

    if (!isAuth) {
      window.dispatchEvent(new CustomEvent("open-signup"));
      return;
    }

    if (program.brochureUrl && /^https?:\/\//i.test(program.brochureUrl)) {
      window.open(program.brochureUrl, "_blank", "noopener,noreferrer");
    }
    setBrochureProgram(program.title || "");
    setShowBrochureForm(true);
  }, []);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setTimeout(() => {
      if (carouselRef.current) {
        carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 50);
  };

  const handleModeChange = (modeId: string) => {
    setActiveMode(modeId);
    setTimeout(() => {
      if (carouselRef.current) {
        carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 50);
  };

  const {
    index: slide,
    goTo: goToSlide,
    hold: holdAutoplay,
  } = useMobileCarousel(carouselRef, filteredPrograms.length);
  const slideTotal = filteredPrograms.length;
  const pad2 = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="w-full bg-white">
      <style>{`
        .__ps::-webkit-scrollbar { display: none; }

        @media (max-width: 640px) { .__modeToggle { display: none !important; } }

        /* ---- Tab label: reserve bold-text width so switching
           font-weight on the active tab does not resize the row and
           cause the whole tabs strip to visibly shift/jitter ---- */
        .__tabLabel {
          position: relative;
          display: inline-block;
        }
        .__tabLabel::before {
          content: attr(data-text);
          display: block;
          height: 0;
          overflow: hidden;
          visibility: hidden;
          font-weight: 700;
        }

        /* ---- Course Tab Buttons & Badges ---- */
        .__tabItem {
          position: relative;
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px 2px 14px 2px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14.5px;
          font-weight: 500;
          color: #64748b;
          white-space: nowrap;
          border-bottom: 2.5px solid transparent;
          margin-bottom: -1px;
          transition: color 0.18s ease, border-color 0.18s ease;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          letter-spacing: -0.01em;
        }

        .__tabItem:hover {
          color: #0f172a;
        }

        .__tabItem:hover .__tabBadge {
          background: #f1f5f9;
          color: #0f172a;
          border-color: #cbd5e1;
        }

        .__tabItemActive {
          color: #ff3b4f !important;
          font-weight: 700 !important;
          border-bottom: 2.5px solid #ff3b4f !important;
        }

        .__tabItemActive .__tabBadge {
          background: #fff1f2 !important;
          color: #e11d48 !important;
          border-color: #fecdd3 !important;
          box-shadow: 0 1px 3px rgba(225, 29, 72, 0.12);
        }

        /* ---- Tab Count Badge ---- */
        .__tabBadge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 20px;
          height: 20px;
          padding: 0 7px;
          font-size: 11px;
          font-weight: 700;
          line-height: 1;
          border-radius: 9999px;
          background: #f8fafc;
          color: #64748b;
          border: 1px solid #e2e8f0;
          transition: all 0.18s ease;
          letter-spacing: 0;
        }

        /* ---- Mode Toggle Capsule ---- */
        .__modePill {
          border: none;
          border-radius: 20px;
          padding: 4px 13px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          white-space: nowrap;
          color: #64748b;
          background: transparent;
        }
        .__modePill:hover {
          color: #0f172a;
          background: rgba(255, 255, 255, 0.85);
        }
        .__modePillActive {
          color: #ffffff !important;
          background: #ff3b4f !important;
          font-weight: 700 !important;
          box-shadow: 0 2px 8px rgba(255, 59, 79, 0.32);
        }

      `}</style>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-16">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 border border-slate-200/60 px-3 py-1 text-xs font-bold text-slate-900 uppercase tracking-wider">
            <GraduationCap className="h-3.5 w-3.5 text-red-500" />
            In-Demand Courses
          </span>

          <h2 className="mt-3 text-[23px] font-bold tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
            {programData?.title ? (
              <HighlightedText text={programData.title} className="text-red-500" defaultColor="#ef4444" />
            ) : (
              <>
                Find The Right <span className="text-red-500">Program</span>
              </>
            )}
          </h2>
        </div>

        {/* Tabs Row + Mode Toggle (same line) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "28px",
            borderBottom: "1px solid #e2e8f0",
            flexWrap: "wrap",
          }}
        >
          <div
            ref={tabsRef}
            className="__ps"
            style={{
              flex: 1,
              display: "flex",
              gap: "24px",
              overflowX: "auto",
              scrollbarWidth: "none",
              padding: "0 2px",
              alignItems: "center",
              justifyContent: "flex-start",
              minWidth: 0,
              WebkitOverflowScrolling: "touch",
            }}
          >
            {courseTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = categoryCounts[tab.id];
              return (
                <button
                  type="button"
                  key={tab.id}
                  onPointerDown={preventFocusScroll}
                  onClick={() => handleTabChange(tab.id)}
                  className={`__tabItem ${isActive ? "__tabItemActive" : ""}`}
                >
                  <span
                    className="__tabLabel"
                    data-text={tab.label}
                    style={{ fontWeight: isActive ? 700 : 500 }}
                  >
                    {tab.label}
                  </span>
                  {typeof count === "number" && (
                    <span className="__tabBadge">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="__modeToggle"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              paddingBottom: "10px",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: "11.5px",
                fontWeight: 700,
                color: "#64748b",
                whiteSpace: "nowrap",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Mode
            </span>
            <div
              style={{
                display: "flex",
                gap: "3px",
                background: "#f1f5f9",
                padding: "3px",
                borderRadius: "24px",
                border: "1px solid #e2e8f0",
              }}
            >
              {dynamicModeTabs.map((mode) => {
                const isActive = activeMode === mode.id;
                return (
                  <button
                    type="button"
                    key={mode.id}
                    onPointerDown={preventFocusScroll}
                    onClick={() => handleModeChange(mode.id)}
                    className={`__modePill ${isActive ? "__modePillActive" : ""}`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Carousel Row */}
        <div style={{ position: "relative" }}>
          <div
            ref={carouselRef}
            className="__ps"
            style={{
              display: "flex",
              gap: "16px",
              overflowX: "auto",
              scrollbarWidth: "none",
              scrollSnapType: "x mandatory",
              padding: "4px 0 12px 0",
              alignItems: "stretch",
              // offsetLeft of the cards is measured from here (phone carousel)
              position: "relative",
            }}
          >
            {filteredPrograms.length === 0 ? (
              <div
                style={{
                  flex: "0 0 100%",
                  borderRadius: "12px",
                  border: "1px dashed #e2e8f0",
                  padding: "48px",
                  textAlign: "center",
                  color: "#94a3b8",
                  fontSize: "14px",
                }}
              >
                No programs found for this category.
              </div>
            ) : (
              filteredPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} onBrochure={openBrochure} />
              ))
            )}
          </div>

          {/* Phone carousel controls: position, progress and prev / next */}
          {slideTotal > 1 && (
            <div className="mt-1 flex items-center gap-3 sm:hidden">
              <span className="w-[58px] flex-shrink-0 text-xs font-semibold tabular-nums text-slate-400" aria-live="polite">
                <span className="text-slate-900">{pad2(slide + 1)}</span> / {pad2(slideTotal)}
              </span>
              {slideTotal <= 6 ? (
                <div className="flex flex-1 items-center justify-center gap-1.5">
                  {filteredPrograms.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-label={`Go to program ${i + 1}`}
                      onClick={() => {
                        holdAutoplay();
                        goToSlide(i);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === slide ? "w-5 bg-[#ff3b4f]" : "w-1.5 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
              ) : (
                <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-[#ff3b4f] transition-[width] duration-300 ease-out"
                    style={{ width: `${((slide + 1) / slideTotal) * 100}%` }}
                  />
                </div>
              )}
              <div className="flex flex-shrink-0 gap-2">
                <button
                  type="button"
                  aria-label="Previous program"
                  disabled={slide === 0}
                  onClick={() => {
                    holdAutoplay();
                    goToSlide(slide - 1);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition active:scale-95 disabled:opacity-40 disabled:shadow-none"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={2.4} />
                </button>
                <button
                  type="button"
                  aria-label="Next program"
                  disabled={slide >= slideTotal - 1}
                  onClick={() => {
                    holdAutoplay();
                    goToSlide(slide + 1);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white shadow-sm transition active:scale-95 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <BrochureModal
        isOpen={showBrochureForm}
        onClose={() => setShowBrochureForm(false)}
        programName={brochureProgram || undefined}
        courses={getFormCourses(brochureProgram)}
      />
    </section>
  );
}

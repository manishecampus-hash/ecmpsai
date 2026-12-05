"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUp,
  Bot,
  BriefcaseBusiness,
  GraduationCap,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";

const suggestionChips = [
  { label: "Career Switch", icon: BriefcaseBusiness, color: "#5b21b6" },
  { label: "Get Promotion", icon: Zap, color: "#d97706" },
  { label: "MBA under ₹2 lakh", icon: GraduationCap, color: "#5b21b6" },
];

const placeholders = [
  "How do I reach ₹10 LPA?",
  "What's the smartest career for me?",
  "Help me figure out my future",
  "Which career has the best salary?",
  "I'm confused about my career",
];

const featureCardBase =
  "flex-1 rounded-2xl border p-4 text-left transition-colors duration-200";
const featureIconBase = "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl";

export default function HeroSearch() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const router = useRouter();

  useEffect(() => {
    if (query) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [query]);

  const search = (value: string) => {
    if (!value.trim()) return;
    router.push(`/search?q=${encodeURIComponent(value.trim())}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    search(query);
  };

  // Logged in (student saved by the login flow) → dashboard agent; otherwise open the login popup
  const openAgent = () => {
    if (localStorage.getItem("ecampus_student")) {
      router.push("/dashboard/agent");
    } else {
      window.dispatchEvent(new CustomEvent("open-signup"));
    }
  };

  return (
    <section className="relative flex w-full flex-col items-center justify-start bg-white px-4 pb-1">
      <div className="relative mt-1 flex w-full max-w-2xl flex-col items-center text-center sm:mt-2">
        {/* Heading */}
        <div className="mb-4 text-center sm:mb-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-red-50/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            <Sparkles className="h-3.5 w-3.5 text-red-500" />
            AI Overview
          </span>

          <h1 className="mt-2 whitespace-nowrap text-[22px] font-bold tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
            Explore. Learn.{" "}
            <span className="text-red-500">Advance.</span>
          </h1>
        </div>

        {/* Search box */}
        <form onSubmit={handleSearch} className="mx-auto mb-3.5 w-[92%] max-w-2xl sm:mb-4 sm:w-full">
          <div
            className={`flex h-11 w-full items-center gap-1 rounded-full border bg-white pl-4 pr-1.5 transition-[border-color,box-shadow] duration-200 md:h-[52px] md:pl-5 ${
              focused
                ? "border-red-400 shadow-[0_0_0_4px_rgba(239,68,68,0.10)]"
                : "border-slate-300 shadow-[0_1px_2px_rgba(15,23,42,0.06)] hover:border-slate-400"
            }`}
          >
            <Search className={`h-4 w-4 shrink-0 ${focused ? "text-red-500" : "text-slate-400"}`} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={placeholders[placeholderIndex]}
              className="h-full flex-1 border-none bg-transparent px-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0 md:text-base"
              style={{
                backgroundColor: "transparent",
                boxShadow: "none",
                WebkitAppearance: "none",
              }}
            />
            <button
              type="submit"
              disabled={!query.trim()}
              aria-label="Search"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-red-500 text-white transition-colors duration-200 hover:bg-red-600 disabled:cursor-default disabled:bg-slate-900 disabled:opacity-30 md:h-10 md:w-10"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </form>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {suggestionChips.map(({ label, icon: Icon, color }) => (
            <button
              key={label}
              type="button"
              onClick={() => search(label)}
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 text-[11px] font-semibold text-slate-600 transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <Icon size={13} style={{ color }} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Two Feature Cards */}
        <div className="mt-5 flex w-full flex-col justify-center gap-3 px-2 sm:mt-6 sm:flex-row sm:gap-4 sm:px-4">
          {/* Card 1 */}
          <Link
            href="/discover"
            className={`${featureCardBase} border-slate-200 bg-white no-underline shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:border-red-200 hover:bg-red-50/40`}
          >
            <div className="flex items-center gap-3">
              <span className={`${featureIconBase} bg-red-50 text-red-500 ring-1 ring-inset ring-red-100`}>
                <Search size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-slate-900">Discover</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
                  Get fast and accurate answers from the most trusted sources.
                </p>
              </div>
              <ArrowRight size={16} className="shrink-0 text-slate-400" />
            </div>
          </Link>

          {/* Card 2: AI agent — logged-in students go to their dashboard agent, others to login */}
          <button
            type="button"
            onClick={openAgent}
            className={`${featureCardBase} border-slate-900 bg-slate-900 hover:bg-slate-800`}
          >
            <div className="flex items-center gap-3">
              <span className={`${featureIconBase} bg-white/10 text-white ring-1 ring-inset ring-white/15`}>
                <Bot size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-white">Your AI Admission Agent</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-gray-300">
                  Shortlists programs, compares fees and tracks your applications for you.
                </p>
              </div>
              <ArrowRight size={16} className="shrink-0 text-gray-400" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

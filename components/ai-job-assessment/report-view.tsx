"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Check,
  Compass,
  Download,
  Gauge,
  GraduationCap,
  Info,
  Lightbulb,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Target,
  TrendingUp,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { REPORT_DISCLAIMER, type SkillToDevelop } from "@/data/ai-job-assessment";
import { withArticle, type CareerReport } from "@/lib/ai-job-assessment";
import { downloadCareerReport } from "./report-pdf";

const EASE = [0.22, 1, 0.36, 1] as const;
const COURSES_HREF = "/discover";

const PRIORITY: Record<SkillToDevelop["priority"], { label: string; className: string }> = {
  high: { label: "High priority", className: "bg-red-600 text-white" },
  medium: { label: "Medium", className: "bg-red-50 text-red-700 ring-1 ring-red-100" },
  future: { label: "Future advantage", className: "bg-slate-100 text-slate-700 ring-1 ring-slate-200" },
};

const BAND_PILL: Record<CareerReport["exposure"]["band"], string> = {
  low: "bg-slate-100 text-slate-700 ring-slate-200",
  moderate: "bg-red-50 text-red-700 ring-red-100",
  high: "bg-red-600 text-white ring-red-600",
};

/* ---------- Building blocks ---------- */

function ReportSection({
  icon: Icon,
  label,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  label: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: EASE }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.05)] sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-red-500">{label}</p>
          <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">{title}</h2>
          {description && <p className="mt-1 text-[13px] leading-5 text-slate-500 sm:text-sm">{description}</p>}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </motion.section>
  );
}

function ScoreGauge({ score }: { score: number }) {
  const arc = "M 20 100 A 80 80 0 0 1 180 100";
  return (
    <div className="relative mx-auto w-full max-w-[240px]">
      <svg viewBox="0 0 200 112" className="w-full" aria-hidden>
        <path d={arc} fill="none" stroke="#f1f5f9" strokeWidth="14" strokeLinecap="round" />
        <motion.path
          d={arc}
          fill="none"
          stroke="#dc2626"
          strokeWidth="14"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: score / 100 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="text-[44px] font-extrabold leading-none tracking-tight text-slate-900 tabular-nums">
          {score}
          <span className="text-lg font-bold text-slate-400">/100</span>
        </p>
      </div>
    </div>
  );
}

function ActionButtons({
  onDownload,
  downloading,
  onRetake,
  compact = false,
}: {
  onDownload: () => void;
  downloading: boolean;
  onRetake: () => void;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-2.5 sm:flex-row ${
        compact ? "flex-shrink-0 sm:flex-nowrap sm:justify-end" : "sm:flex-wrap sm:justify-center"
      }`}
    >
      <button
        type="button"
        onClick={onDownload}
        disabled={downloading}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-red-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 disabled:opacity-70"
      >
        {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        Download My Career Report
      </button>
      {!compact && (
        <Link
          href={COURSES_HREF}
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-800 transition-colors hover:border-red-200 hover:text-red-600"
        >
          Explore eCampus Courses
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
      <button
        type="button"
        onClick={onRetake}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 transition-colors hover:border-red-200 hover:text-red-600"
      >
        <RotateCcw className="h-4 w-4" />
        Retake Assessment
      </button>
    </div>
  );
}

/* ---------- Report ---------- */

export function ReportView({
  report,
  onRetake,
  preview = false,
}: {
  report: CareerReport;
  onRetake: () => void;
  /** Sample report shown behind the questions: no page heading */
  preview?: boolean;
}) {
  const Title = preview ? "p" : "h1";
  const [downloading, setDownloading] = useState(false);

  const download = async () => {
    setDownloading(true);
    try {
      await downloadCareerReport(report);
    } finally {
      setDownloading(false);
    }
  };

  const { exposure, readiness, automation } = report;

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            <ShieldCheck className="h-3.5 w-3.5 text-red-500" />
            Your AI Career Report
          </span>
          <Title className="font-heading mt-3 text-[24px] font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
            How AI may shape your work as {withArticle(report.profile.role).split(" ")[0]}{" "}
            <span className="text-red-500">{report.profile.role}</span>
          </Title>
          <p className="mt-1.5 text-sm text-slate-500">
            {report.profile.field}
            {report.profile.experience && ` · ${report.profile.experience} experience`}
          </p>
        </div>
        <ActionButtons compact onDownload={download} downloading={downloading} onRetake={onRetake} />
      </motion.div>

      {/* A. Career Exposure Score */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
        className="grid gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]"
      >
        <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-[0_2px_8px_rgba(15,23,42,0.05)]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-red-500">AI Exposure Score</p>
          <div className="mt-4 w-full">
            <ScoreGauge score={exposure.score} />
          </div>
          <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${BAND_PILL[exposure.band]}`}>
            {exposure.category}
          </span>
          <div className="mt-3 flex w-full justify-between px-2 text-[11px] font-medium text-slate-400">
            <span>Low</span>
            <span>Moderate</span>
            <span>High</span>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.05)] sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: Gauge, label: "Exposure category", value: exposure.category },
              { icon: TrendingUp, label: "Career outlook", value: exposure.outlook },
              { icon: Target, label: "Future readiness", value: readiness.label },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                <Icon className="h-4 w-4 text-red-500" />
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</p>
                <p className="mt-0.5 text-[15px] font-bold text-slate-900">{value}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-700">{exposure.summary}</p>

          {/* Readiness meter */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600">Future readiness</span>
              <span className="tabular-nums text-slate-900">{readiness.score}/100</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full rounded-full bg-red-600"
                initial={{ width: 0 }}
                animate={{ width: `${readiness.score}%` }}
                transition={{ duration: 1, ease: EASE, delay: 0.3 }}
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              Based on how you use AI tools today, your skills and your learning goals.
            </p>
          </div>

          <p className="mt-auto flex items-start gap-2 pt-4 text-xs leading-5 text-slate-500">
            <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
            Indicative score from your answers, not a prediction of job loss.
          </p>
        </div>
      </motion.section>

      {/* B. AI Automation Breakdown */}
      <ReportSection
        icon={Bot}
        label="Automation breakdown"
        title="Which parts of your work AI can take on"
        description="Based on the daily tasks you selected."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
            <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Bot className="h-4 w-4 text-red-500" /> More likely to be automated
            </p>
            {automation.automatable.length ? (
              <ul className="mt-3 space-y-3">
                {automation.automatable.map((t) => (
                  <li key={t.task}>
                    <div className="flex items-start justify-between gap-3 text-[13px]">
                      <span className="font-medium text-slate-800">{t.task}</span>
                      <span className="flex-shrink-0 font-semibold tabular-nums text-slate-500">~{t.automation}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white">
                      <motion.div
                        className="h-full rounded-full bg-red-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${t.automation}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: EASE }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[13px] leading-5 text-slate-500">
                None of your selected tasks are highly automatable. AI is more likely to assist you.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
            <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <UserRound className="h-4 w-4 text-red-500" /> Needs your human judgment
            </p>
            {automation.human.length ? (
              <ul className="mt-3 space-y-2.5">
                {automation.human.map((t) => (
                  <li key={t.task} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white text-red-600 ring-1 ring-red-100">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-slate-800">{t.task}</p>
                      <p className="text-xs text-slate-500">{t.humanTrait}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[13px] leading-5 text-slate-500">
                Your selected tasks lean routine. Adding judgment-heavy work, like planning or client
                conversations, makes your role more resilient.
              </p>
            )}
          </div>
        </div>
      </ReportSection>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        {/* C. Strengths */}
        <ReportSection icon={ShieldCheck} label="Your strengths" title="What already works in your favour">
          <ul className="grid gap-2 sm:grid-cols-2">
            {report.strengths.map((s) => (
              <li key={s.label} className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2.5">
                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" strokeWidth={2.5} />
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold leading-5 text-slate-900">{s.label}</p>
                  <p className="text-[11px] text-slate-500">{s.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </ReportSection>

        {/* D. Skills to develop */}
        <ReportSection icon={TrendingUp} label="Skills to develop" title="What to learn next">
          <ul className="divide-y divide-slate-100">
            {report.skillsToDevelop.map((s) => (
              <li key={s.name} className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{s.name}</p>
                  <p className="text-xs leading-5 text-slate-500">{s.why}</p>
                </div>
                <span
                  className={`mt-0.5 flex-shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${PRIORITY[s.priority].className}`}
                >
                  {PRIORITY[s.priority].label}
                </span>
              </li>
            ))}
          </ul>
        </ReportSection>
      </div>

      {/* E. Career opportunities */}
      <ReportSection
        icon={Compass}
        label="Future career opportunities"
        title="Roles you can grow into"
        description="Paths that build on your field and the skills you already have."
      >
        <div className={`grid gap-3 sm:grid-cols-2 ${report.careerPaths.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {report.careerPaths.map((p) => (
            <div
              key={p.title}
              className="flex flex-col rounded-xl border border-slate-200 p-4 transition-colors hover:border-red-200"
            >
              <h3 className="text-[15px] font-bold text-slate-900">{p.title}</h3>
              <p className="mt-1 text-[13px] leading-5 text-slate-600">{p.why}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.skills.map((skill) => (
                  <span key={skill} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
              {p.buildsOn && (
                <p className="mt-auto pt-3 text-xs font-medium text-red-600">Builds on your {p.buildsOn}</p>
              )}
            </div>
          ))}
        </div>
      </ReportSection>

      {/* F. 90-day roadmap */}
      <ReportSection
        icon={CalendarCheck}
        label="Personalized 90-day roadmap"
        title="Your next three months"
      >
        <ol className="grid gap-3 md:grid-cols-3">
          {report.roadmap.map((m, i) => (
            <li key={m.month} className="relative rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-red-500">{m.month}</span>
              </div>
              <h3 className="mt-2.5 text-[15px] font-bold text-slate-900">{m.theme}</h3>
              <ul className="mt-2.5 space-y-2">
                {m.tasks.map((task) => (
                  <li key={task} className="flex items-start gap-2 text-[13px] leading-5 text-slate-600">
                    <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400" />
                    {task}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </ReportSection>

      {/* G. Final recommendations */}
      <ReportSection icon={Lightbulb} label="Final recommendation" title="Your career summary">
        <p className="text-sm leading-7 text-slate-700 sm:text-[15px]">{report.summary}</p>

        {report.courses.length > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-5">
            <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <GraduationCap className="h-4 w-4 text-red-500" /> Recommended eCampus programs
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {report.courses.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-red-200 hover:text-red-600"
                >
                  {c.label}
                  <ArrowRight className="h-4 w-4 flex-shrink-0 text-red-500 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-slate-100 pt-5">
          <ActionButtons onDownload={download} downloading={downloading} onRetake={onRetake} />
        </div>
      </ReportSection>

      <p className="flex items-start justify-center gap-2 px-2 text-center text-xs leading-5 text-slate-500">
        <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
        {REPORT_DISCLAIMER}
      </p>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Sparkles, X } from "lucide-react";
import { ASSESSMENT_STEPS, FIELD_QUESTION_ID, PREVIEW_ANSWERS } from "@/data/ai-job-assessment";
import {
  FIELD_DEPENDENT_QUESTION_IDS,
  buildCareerReport,
  getFieldProfile,
  isQuestionVisible,
  labelFor,
  validateStep,
  type Answers,
  type CareerReport,
} from "@/lib/ai-job-assessment";
import { ProgressHeader } from "./progress-header";
import { QuestionField } from "./question-field";
import { AnalysisScreen } from "./analysis-screen";
import { ReportView } from "./report-view";

type Phase = "questions" | "analyzing" | "report";

const TOTAL = ASSESSMENT_STEPS.length;
const EASE = [0.22, 1, 0.36, 1] as const;
const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

/* Report in the page, questions in a popup on top of it */
export function AssessmentFlow() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("questions");
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [report, setReport] = useState<CareerReport | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Sample report behind the popup until the user's own report is ready
  const previewReport = useMemo(() => buildCareerReport(PREVIEW_ANSWERS), []);

  const open = phase !== "report";
  const step = ASSESSMENT_STEPS[stepIndex];
  const isLast = stepIndex === TOTAL - 1;

  // Stop the page behind the popup from scrolling
  useEffect(() => {
    if (!open) return;
    const { body } = document;
    const previous = body.style.overflow;
    body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      body.style.overflow = previous;
    };
  }, [open]);

  // Each new step starts at the top of the popup
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [stepIndex]);

  const setAnswer = (questionId: string, values: string[]) => {
    setAnswers((prev) => {
      const next = { ...prev, [questionId]: values };
      // A new field means new roles, tasks and skills: clear the old picks
      if (questionId === FIELD_QUESTION_ID && prev[FIELD_QUESTION_ID]?.[0] !== values[0]) {
        const fieldChanged = getFieldProfile(prev).id !== getFieldProfile(next).id;
        if (fieldChanged) FIELD_DEPENDENT_QUESTION_IDS.forEach((id) => delete next[id]);
      }
      return next;
    });
    if (errors[questionId]) setErrors((prev) => ({ ...prev, [questionId]: "" }));
  };

  const goNext = () => {
    const stepErrors = validateStep(step, answers);
    if (Object.keys(stepErrors).length) {
      setErrors(stepErrors);
      bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
      return;
    }
    setErrors({});
    setDirection(1);
    if (isLast) setPhase("analyzing");
    else setStepIndex((i) => i + 1);
  };

  const goBack = () => {
    if (stepIndex === 0) return;
    setErrors({});
    setDirection(-1);
    setStepIndex((i) => i - 1);
  };

  const finishAnalysis = useCallback(() => {
    setReport(buildCareerReport(answers));
    setPhase("report");
    window.scrollTo({ top: 0 });
  }, [answers]);

  const retake = () => {
    setAnswers({});
    setErrors({});
    setStepIndex(0);
    setDirection(-1);
    setPhase("questions");
    window.scrollTo({ top: 0 });
  };

  // Closing the popup leaves the page: go back if the user came from this site
  const close = () => {
    const sameSite = document.referrer.startsWith(window.location.origin);
    if (sameSite && window.history.length > 1) router.back();
    else router.push("/");
  };

  // Keep keyboard focus inside the popup; Escape closes it
  const onPanelKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const roleLabel = useMemo(() => {
    const roleQuestion = ASSESSMENT_STEPS.flatMap((s) => s.questions).find((q) => q.id === "role");
    const value = answers.role?.[0];
    return roleQuestion && value ? labelFor(roleQuestion, value, answers) : "professional";
  }, [answers]);

  const Heading = stepIndex === 0 ? "h1" : "h2";

  return (
    <MotionConfig reducedMotion="user">
      {/* Report: a sample while the popup is open, then the user's own */}
      <section className="bg-slate-50/70 py-6 sm:py-10" aria-hidden={open || undefined}>
        <div className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${open ? "pointer-events-none select-none" : ""}`}>
          <ReportView
            key={report ? "own" : "preview"}
            report={report ?? previewReport}
            preview={!report}
            onRetake={retake}
          />
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            key="assessment-popup"
            className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* See-through backdrop: the report shows faintly behind */}
            <div aria-hidden className="absolute inset-0 bg-slate-900/40 backdrop-blur-[6px]" />

            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="assessment-dialog-title"
              tabIndex={-1}
              onKeyDown={onPanelKeyDown}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE }}
              style={{ height: "min(660px, calc(100dvh - 1.5rem))" }}
              className="relative flex w-full max-w-[680px] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgba(15,23,42,0.5)] outline-none ring-1 ring-slate-900/5"
            >
              {phase === "questions" ? (
                <>
                  {/* Header: title, step, close, progress */}
                  <div className="flex-shrink-0 border-b border-slate-100 px-4 pb-4 pt-4 sm:px-7 sm:pt-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                        <Sparkles className="h-[18px] w-[18px]" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-bold leading-tight text-slate-900">AI Career Check</p>
                        <p className="mt-0.5 truncate text-xs font-medium leading-tight text-slate-500">
                          Step {stepIndex + 1} of {TOTAL}
                          <span className="mx-1.5 text-slate-300">·</span>
                          {step.title}
                        </p>
                      </div>
                      <span className="hidden items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-500 sm:inline-flex">
                        <Clock className="h-3 w-3" /> About 2 min
                      </span>
                      <button
                        type="button"
                        onClick={close}
                        aria-label="Close and leave the assessment"
                        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                      >
                        <X className="h-[18px] w-[18px]" />
                      </button>
                    </div>
                    <div className="mt-4">
                      <ProgressHeader current={stepIndex + 1} total={TOTAL} />
                    </div>
                  </div>

                  {/* Question area: scrolls inside the popup */}
                  <div ref={bodyRef} className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
                    <AnimatePresence mode="wait" initial={false} custom={direction}>
                      <motion.div
                        key={step.id}
                        initial={{ opacity: 0, x: direction * 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: direction * -24 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="px-4 py-5 sm:px-7 sm:py-6"
                      >
                        <Heading
                          id="assessment-dialog-title"
                          className="text-[20px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[24px]"
                        >
                          {step.heading}
                        </Heading>
                        <p className="mt-1 text-[13px] leading-5 text-slate-500 sm:text-sm">{step.description}</p>

                        <div className="mt-5 space-y-6">
                          {step.questions
                            .filter((q) => isQuestionVisible(q, answers))
                            .map((q) => (
                              <QuestionField
                                key={q.id}
                                question={q}
                                answers={answers}
                                error={errors[q.id] || undefined}
                                onChange={(values) => setAnswer(q.id, values)}
                              />
                            ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                    {/* Soft fade at the bottom edge hints that the step scrolls */}
                    <div
                      aria-hidden
                      className="pointer-events-none sticky bottom-0 -mt-6 h-6 bg-gradient-to-t from-white to-transparent"
                    />
                  </div>

                  {/* Footer: navigation stays in place */}
                  <div className="flex flex-shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3 sm:px-7 sm:py-4">
                    <button
                      type="button"
                      onClick={goBack}
                      disabled={stepIndex === 0}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:pointer-events-none disabled:opacity-0"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="group inline-flex h-11 items-center gap-2 rounded-full bg-red-600 px-6 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(220,38,38,0.7)] transition-colors hover:bg-red-700"
                    >
                      {isLast ? "See My Report" : "Continue"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-1 items-center justify-center overflow-y-auto">
                  <AnalysisScreen role={roleLabel} onDone={finishAnalysis} />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

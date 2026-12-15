"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Plus, X } from "lucide-react";
import type { AnswerOption, Question } from "@/data/ai-job-assessment";
import {
  CUSTOM_PREFIX,
  customText,
  getQuestionOptions,
  isCustom,
  type Answers,
} from "@/lib/ai-job-assessment";
import { ASSESSMENT_ICONS } from "./icons";

const OTHER_ID = "__other";

/* ---------- Single option renderers (one per layout) ---------- */

interface OptionProps {
  option: AnswerOption;
  selected: boolean;
  disabled?: boolean;
  multi: boolean;
  onClick: () => void;
}

function Indicator({ selected, multi }: { selected: boolean; multi: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex h-5 w-5 flex-shrink-0 items-center justify-center border-2 transition-colors ${
        multi ? "rounded-md" : "rounded-full"
      } ${selected ? "border-red-600 bg-red-600 text-white" : "border-slate-300 bg-white"}`}
    >
      {selected &&
        (multi ? (
          <Check className="h-3 w-3" strokeWidth={3.5} />
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        ))}
    </span>
  );
}

const optionBase =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 transition-all duration-200";

function OptionCard({ option, selected, multi, onClick }: OptionProps) {
  const Icon = ASSESSMENT_ICONS[option.icon ?? "Shapes"];
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onClick}
      className={`${optionBase} group flex h-full min-h-[56px] w-full items-center gap-2.5 rounded-xl border p-2 pr-2.5 text-left sm:gap-3 sm:p-2.5 sm:pr-3 ${
        selected
          ? "border-red-500 bg-red-50/60 shadow-[0_0_0_1px_rgb(239,68,68)]"
          : "border-slate-200 bg-white hover:border-red-200 hover:bg-red-50/30"
      }`}
    >
      <span
        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-colors sm:h-9 sm:w-9 ${
          selected ? "bg-red-600 text-white" : "bg-slate-100 text-slate-500 group-hover:bg-red-50 group-hover:text-red-600"
        }`}
      >
        <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
      </span>
      <span className="min-w-0 flex-1 text-[13px] font-semibold leading-[1.3] text-slate-900 sm:text-sm">
        {option.label}
      </span>
    </button>
  );
}

function OptionRow({ option, selected, disabled, multi, onClick }: OptionProps) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      aria-disabled={disabled}
      onClick={onClick}
      className={`${optionBase} flex h-full min-h-[52px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left ${
        selected
          ? "border-red-500 bg-red-50/60 shadow-[0_0_0_1px_rgb(239,68,68)]"
          : disabled
            ? "cursor-not-allowed border-slate-200 opacity-50"
            : "border-slate-200 bg-white hover:border-red-200 hover:bg-red-50/30"
      }`}
    >
      <Indicator selected={selected} multi={multi} />
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold leading-5 text-slate-900 sm:text-sm">{option.label}</span>
        {option.description && (
          <span className="mt-0.5 block text-xs leading-[18px] text-slate-500">{option.description}</span>
        )}
      </span>
    </button>
  );
}

function OptionChip({ option, selected, disabled, multi, onClick }: OptionProps) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      aria-disabled={disabled}
      onClick={onClick}
      className={`${optionBase} inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold ${
        selected
          ? "border-red-500 bg-red-600 text-white"
          : disabled
            ? "cursor-not-allowed border-slate-200 bg-white text-slate-400"
            : "border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:bg-red-50/40"
      }`}
    >
      {selected ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <Plus className="h-3.5 w-3.5 text-slate-400" />}
      {option.label}
    </button>
  );
}

const RENDERERS = { cards: OptionCard, list: OptionRow, chips: OptionChip } as const;

const LAYOUT_CLASS = {
  cards: "grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5",
  list: "grid gap-2 sm:grid-cols-2 sm:gap-2.5",
  chips: "flex flex-wrap gap-2",
} as const;

const inputClass =
  "h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-red-500 focus:ring-2 focus:ring-red-100";

/* ---------- Question ---------- */

export function QuestionField({
  question,
  answers,
  error,
  onChange,
}: {
  question: Question;
  answers: Answers;
  error?: string;
  onChange: (values: string[]) => void;
}) {
  const [draft, setDraft] = useState("");
  const options = getQuestionOptions(question, answers);
  const values = answers[question.id] ?? [];
  const multi = question.type === "multi";
  const layout = question.layout ?? "list";
  const Renderer = RENDERERS[layout];
  const atMax = multi && question.max !== undefined && values.length >= question.max;

  const otherSelected = !multi && values[0] !== undefined && isCustom(values[0]);
  const customValues = multi ? values.filter(isCustom) : [];

  const toggle = (id: string) => {
    if (!multi) return onChange([id]);
    if (values.includes(id)) return onChange(values.filter((v) => v !== id));
    if (!atMax) onChange([...values, id]);
  };

  const addCustom = () => {
    const text = draft.trim();
    if (text.length < 2 || atMax) return;
    const exists = values.some((v) => isCustom(v) && customText(v).toLowerCase() === text.toLowerCase());
    if (!exists) onChange([...values, CUSTOM_PREFIX + text]);
    setDraft("");
  };

  const body: ReactNode = options.map((option) => (
    <Renderer
      key={option.id}
      option={option}
      multi={multi}
      selected={values.includes(option.id)}
      disabled={atMax && !values.includes(option.id)}
      onClick={() => toggle(option.id)}
    />
  ));

  return (
    <fieldset>
      {question.label && (
        <legend className="mb-2.5 text-sm font-bold text-slate-900">{question.label}</legend>
      )}

      <div role={multi ? "group" : "radiogroup"} className={LAYOUT_CLASS[layout]}>
        {body}
        {/* "Other" choice for single-select questions that accept a typed answer */}
        {!multi && question.allowCustom && (
          <Renderer
            option={{ id: OTHER_ID, label: "Other", icon: "Shapes" }}
            multi={false}
            selected={otherSelected}
            onClick={() => !otherSelected && onChange([CUSTOM_PREFIX])}
          />
        )}
      </div>

      {/* Typed answer for "Other" */}
      <AnimatePresence initial={false}>
        {otherSelected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <input
              autoFocus
              type="text"
              maxLength={60}
              aria-label={question.customPlaceholder ?? "Your answer"}
              value={customText(values[0])}
              onChange={(e) => onChange([CUSTOM_PREFIX + e.target.value])}
              placeholder={question.customPlaceholder ?? "Type your answer"}
              className={`mt-3 ${inputClass}`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add-your-own for multi-select questions */}
      {multi && question.allowCustom && (
        <div className="mt-4">
          {customValues.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {customValues.map((v) => (
                <span
                  key={v}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-red-600 bg-red-600 pl-3.5 pr-1.5 text-[13px] font-semibold text-white"
                >
                  {customText(v)}
                  <button
                    type="button"
                    onClick={() => onChange(values.filter((x) => x !== v))}
                    aria-label={`Remove ${customText(v)}`}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/20"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={60}
              value={draft}
              disabled={atMax}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustom();
                }
              }}
              aria-label={question.customPlaceholder ?? "Add your own"}
              placeholder={question.customPlaceholder ?? "Add your own"}
              className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-50`}
            />
            <button
              type="button"
              onClick={addCustom}
              disabled={draft.trim().length < 2 || atMax}
              className="inline-flex h-10 flex-shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-red-300 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
        </div>
      )}

      {multi && (question.max || question.min) && (
        <p className="mt-3 text-xs font-medium text-slate-500">
          {values.length} selected
          {question.max ? ` · up to ${question.max}` : question.min ? ` · at least ${question.min}` : ""}
        </p>
      )}

      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-center gap-1.5 text-[13px] font-medium text-red-600"
          >
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </fieldset>
  );
}

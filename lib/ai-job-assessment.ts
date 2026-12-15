/**
 * Logic for the "Will AI Take My Job?" assessment: answer helpers, validation
 * and the sample report builder. The report is computed in the browser from the
 * data file. Swap buildCareerReport() for an API call later; the CareerReport
 * shape is the contract the UI renders.
 */
import {
  ASSESSMENT_STEPS,
  EXPOSURE_BANDS,
  FIELD_PROFILES,
  FIELD_QUESTION_ID,
  GOAL_OPTIONS,
  GOAL_PHRASES,
  READINESS_LEVELS,
  SCORING,
  EXPERIENCE_OPTIONS,
  type AnswerOption,
  type AssessmentStep,
  type CareerPath,
  type CourseLink,
  type FieldProfile,
  type Question,
  type SkillToDevelop,
} from "@/data/ai-job-assessment";

/** Selected option ids per question; typed answers are stored as "custom:<text>" */
export type Answers = Record<string, string[]>;

export const CUSTOM_PREFIX = "custom:";

export const isCustom = (value: string) => value.startsWith(CUSTOM_PREFIX);
export const customText = (value: string) => value.slice(CUSTOM_PREFIX.length);

/* ---------------- Options & visibility ---------------- */

export function getFieldProfile(answers: Answers): FieldProfile {
  const field = answers[FIELD_QUESTION_ID]?.[0];
  const known = field && !isCustom(field) ? FIELD_PROFILES.find((f) => f.id === field) : undefined;
  return known ?? FIELD_PROFILES.find((f) => f.id === "other")!;
}

export function getQuestionOptions(question: Question, answers: Answers): AnswerOption[] {
  if (Array.isArray(question.options)) return question.options;
  return getFieldProfile(answers)[question.options.fromField];
}

/** Questions whose options come from the field and must reset when the field changes */
export const FIELD_DEPENDENT_QUESTION_IDS = ASSESSMENT_STEPS.flatMap((s) => s.questions)
  .filter((q) => !Array.isArray(q.options))
  .map((q) => q.id);

export function isQuestionVisible(question: Question, answers: Answers) {
  if (!question.hideWhen) return true;
  const current = answers[question.hideWhen.questionId] ?? [];
  return !current.some((v) => question.hideWhen!.values.includes(v));
}

/** Label for a stored value of a question (option label or the typed text) */
export function labelFor(question: Question, value: string, answers: Answers) {
  if (isCustom(value)) return customText(value).trim();
  return getQuestionOptions(question, answers).find((o) => o.id === value)?.label ?? value;
}

/* ---------------- Validation ---------------- */

export function validateQuestion(question: Question, answers: Answers): string | null {
  if (!isQuestionVisible(question, answers)) return null;
  const values = answers[question.id] ?? [];
  if (values.some((v) => isCustom(v) && customText(v).trim().length < 2)) {
    return "Please type your answer, or pick one of the options.";
  }
  if (!question.required) return null;
  if (question.type === "single") return values.length ? null : "Please choose an option to continue.";
  const min = question.min ?? 1;
  if (values.length < min) return `Please select at least ${min} option${min > 1 ? "s" : ""}.`;
  return null;
}

export function validateStep(step: AssessmentStep, answers: Answers): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const q of step.questions) {
    const error = validateQuestion(q, answers);
    if (error) errors[q.id] = error;
  }
  return errors;
}

/* ---------------- Report ---------------- */

export interface AutomationItem {
  task: string;
  automation: number;
  humanTrait?: string;
}

export interface CareerReport {
  generatedAt: string;
  profile: { field: string; role: string; experience: string; goals: string[] };
  exposure: {
    score: number;
    band: "low" | "moderate" | "high";
    category: string;
    outlook: string;
    summary: string;
  };
  readiness: { score: number; label: string };
  automation: { automatable: AutomationItem[]; human: AutomationItem[] };
  strengths: { label: string; note: string }[];
  skillsToDevelop: SkillToDevelop[];
  careerPaths: (CareerPath & { buildsOn?: string })[];
  roadmap: { month: string; theme: string; tasks: string[] }[];
  summary: string;
  courses: CourseLink[];
  disclaimer?: string;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

const isAcronym = (word: string) => word.length > 1 && word === word.toUpperCase() && /[A-Z]/.test(word);

/** Lower-cases the first letter for use mid-sentence, leaving acronyms like "AI" or "SEO" alone */
export function lowerFirst(text: string) {
  const first = text.split(/[\s/-]/)[0];
  return isAcronym(first) ? text : text.charAt(0).toLowerCase() + text.slice(1);
}

/** "a" or "an" for a noun phrase, reading acronyms by letter name ("an SEO Specialist") */
export function withArticle(text: string) {
  const first = text.split(/\s/)[0];
  const vowelSound = isAcronym(first) ? /^[AEFHILMNORSX]/.test(first) : /^[aeiou]/i.test(first);
  return `${vowelSound ? "an" : "a"} ${text}`;
}
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function questionById(id: string) {
  return ASSESSMENT_STEPS.flatMap((s) => s.questions).find((q) => q.id === id)!;
}

function labelsOf(id: string, answers: Answers) {
  const q = questionById(id);
  return (answers[id] ?? []).map((v) => labelFor(q, v, answers)).filter(Boolean);
}

export function buildCareerReport(answers: Answers): CareerReport {
  const profile = getFieldProfile(answers);
  const fieldValue = answers[FIELD_QUESTION_ID]?.[0] ?? "";
  const fieldLabel = isCustom(fieldValue) ? customText(fieldValue).trim() : profile.label;
  const role = labelsOf("role", answers)[0] ?? "Professional";
  const experienceId = answers.experience?.[0] ?? "3-5";
  const experience = EXPERIENCE_OPTIONS.find((o) => o.id === experienceId)?.label ?? "";
  const complexity = answers.complexity?.[0] ?? "analytical";
  const frequency = answers.aiFrequency?.[0] ?? "never";
  const toolsUsed = frequency === "never" ? [] : answers.aiTools ?? [];
  const goalIds = answers.goals ?? [];
  const goals = labelsOf("goals", answers);

  // Tasks with their automation level
  const tasks: AutomationItem[] = (answers.responsibilities ?? []).map((value) => {
    if (isCustom(value)) return { task: customText(value).trim(), automation: SCORING.customTaskAutomation };
    const r = profile.responsibilities.find((x) => x.id === value);
    return { task: r?.label ?? value, automation: r?.automation ?? SCORING.customTaskAutomation, humanTrait: r?.humanTrait };
  });
  const avgTask = tasks.length ? tasks.reduce((s, t) => s + t.automation, 0) / tasks.length : profile.baseExposure;

  // Exposure score (illustrative weights)
  const score = Math.round(
    clamp(
      0.35 * profile.baseExposure +
        0.65 * avgTask +
        (SCORING.complexityAdjust[complexity] ?? 0) +
        (SCORING.experienceAdjust[experienceId] ?? 0),
      8,
      92,
    ),
  );
  const band = EXPOSURE_BANDS.find((b) => score <= b.upTo) ?? EXPOSURE_BANDS[EXPOSURE_BANDS.length - 1];

  // Skills the person already has
  const skillValues = answers.skills ?? [];
  const knownSkills = skillValues
    .filter((v) => !isCustom(v))
    .map((v) => profile.skills.find((s) => s.id === v))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const customSkills = skillValues.filter(isCustom).map((v) => customText(v).trim());
  const highValueCount = knownSkills.filter((s) => s.futureValue === "high").length;

  // Readiness: AI habits + future-proof skills + learning intent
  const learningGoal = goalIds.some((g) => ["ai-role", "degree", "switch"].includes(g)) ? 8 : 0;
  const readinessScore = Math.round(
    clamp(
      (SCORING.aiFrequencyReadiness[frequency] ?? 0) +
        Math.min(toolsUsed.length * 5, 20) +
        Math.min(highValueCount * 8, 24) +
        learningGoal +
        8,
      10,
      96,
    ),
  );
  const readinessLabel = READINESS_LEVELS.find((l) => readinessScore <= l.upTo)!.label;

  // Automation breakdown
  const byAutomation = [...tasks].sort((a, b) => b.automation - a.automation);
  const automatable = byAutomation.filter((t) => t.automation >= 50);
  const human = byAutomation
    .filter((t) => t.automation < 50)
    .reverse()
    .map((t) => ({ ...t, humanTrait: t.humanTrait ?? "Human oversight" }));

  // Strengths: future-proof skills first, then human-centred tasks
  const strengths = [
    ...knownSkills
      .filter((s) => s.futureValue !== "low")
      .sort((a, b) => Number(b.futureValue === "high") - Number(a.futureValue === "high"))
      .map((s) => ({ label: s.label, note: s.futureValue === "high" ? "In high demand" : "Valuable skill" })),
    ...customSkills.map((label) => ({ label, note: "Your skill" })),
    ...human.slice(0, 3).map((t) => ({ label: t.task, note: t.humanTrait ?? "Human strength" })),
  ].slice(0, 8);

  // Skills to develop, skipping ones already covered
  const owned = new Set([...knownSkills.map((s) => norm(s.label)), ...customSkills.map(norm)]);
  const develop = profile.skillsToDevelop.filter(
    (s) => !owned.has(norm(s.name)) && !Array.from(owned).some((o) => o.length > 3 && norm(s.name).includes(o)),
  );
  if (["rarely", "never", "occasionally"].includes(frequency) && !develop.some((s) => /ai/i.test(s.name))) {
    develop.unshift({ name: "Everyday AI tools", why: `Start with ${profile.aiToolHint} for routine work`, priority: "high" });
  }
  const order = { high: 0, medium: 1, future: 2 } as const;
  const skillsToDevelop = develop.sort((a, b) => order[a.priority] - order[b.priority]).slice(0, 6);

  // Career paths, noting which current skill each builds on
  const allSkillLabels = [...knownSkills.map((s) => s.label), ...customSkills];
  const careerPaths = profile.careerPaths.map((p) => ({
    ...p,
    buildsOn: allSkillLabels.find((label) =>
      p.skills.some((ps) => norm(label).includes(norm(ps)) || norm(ps).includes(norm(label))),
    ),
  }));
  if (goalIds.includes("leadership") && !careerPaths.some((p) => /manager|lead|director|head/i.test(p.title))) {
    careerPaths.push({
      title: `${fieldLabel} Team Lead`,
      why: "Matches your goal of moving into leadership",
      skills: ["People management", "Planning", "Decision-making"],
      buildsOn: undefined,
    });
  }

  // 90-day roadmap
  const high = skillsToDevelop.filter((s) => s.priority === "high");
  const first = high[0]?.name ?? skillsToDevelop[0]?.name ?? "AI productivity tools";
  const second = high[1]?.name ?? skillsToDevelop.find((s) => s.priority === "medium")?.name ?? first;
  const future = skillsToDevelop.find((s) => s.priority === "future")?.name ?? "AI fundamentals";
  const topTask = automatable[0] ? lowerFirst(automatable[0].task) : "a routine task";
  const course = profile.courses[0];
  const roadmap = [
    {
      month: "Month 1",
      theme: "Build your AI foundation",
      tasks: [
        `Use ${profile.aiToolHint} for ${topTask}`,
        `Start a beginner course in ${lowerFirst(first)}`,
        "List which of your weekly tasks AI could speed up",
      ],
    },
    {
      month: "Month 2",
      theme: "Apply it to real work",
      tasks: [
        `Complete a hands-on project using ${lowerFirst(second)}`,
        "Automate or shorten one repetitive task and track the time saved",
        "Share what you built with your manager or team",
      ],
    },
    {
      month: "Month 3",
      theme: "Show your growth",
      tasks: [
        `Explore ${lowerFirst(future)} to stay ahead`,
        `Write a short case study that shows your progress toward ${careerPaths[0]?.title ?? "your next role"}`,
        course ? `Look into a structured programme such as the ${course.label}` : "Plan your next qualification",
      ],
    },
  ];

  // Final summary
  const strength = strengths[0] ? lowerFirst(strengths[0].label) : "your experience";
  const goalPhrase = GOAL_PHRASES[goalIds.find((g) => GOAL_PHRASES[g]) ?? ""] ?? "keep growing in your career";
  const summary =
    `As ${withArticle(role)}${experience ? ` with ${experience.toLowerCase()} of experience` : ""}, your work shows ` +
    `${band.label.toLowerCase()} to AI. ` +
    (automatable[0]
      ? `Tasks like ${lowerFirst(automatable[0].task)} are likely to get faster with AI, `
      : "AI is likely to support your work rather than replace it, ") +
    `while your strength in ${strength} stays hard to replace. ` +
    `Focus on ${lowerFirst(first)} over the next 90 days to ${goalPhrase}.`;

  return {
    generatedAt: new Date().toISOString(),
    profile: { field: fieldLabel, role, experience, goals: goals.length ? goals : GOAL_OPTIONS.slice(0, 1).map((g) => g.label) },
    exposure: { score, band: band.id, category: band.label, outlook: band.outlook, summary: band.summary },
    readiness: { score: readinessScore, label: readinessLabel },
    automation: { automatable, human },
    strengths,
    skillsToDevelop,
    careerPaths: careerPaths.slice(0, 4),
    roadmap,
    summary,
    courses: profile.courses,
  };
}

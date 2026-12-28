import type { UniversityPageConfig } from "../shared/types";

// Content of /lp/atlas-online, as published on atlasonline.edu.in (checked December 2026).
// No fee section for now: the university's own pages list different totals for the same programme.

export interface AtlasProgram {
  id: string;
  type: "degree" | "short";
  title: string;
  text: string;
  duration: string;
  format: string;
  gain: string;
}

export const ATLAS_PROGRAMS: AtlasProgram[] = [
  { id: "mba", type: "degree", title: "Online MBA", text: "Pursue a UGC-recognised MBA with industry-aligned learning and future-ready business skills.", duration: "2 Years", format: "Blended", gain: "Leadership-Ready Management Expertise" },
  { id: "bba", type: "degree", title: "Online BBA", text: "Build strong business foundations with a UGC-recognised degree and future-ready skills.", duration: "3 Years", format: "Blended", gain: "Core Business & Management Foundations" },
  { id: "ai-wealth-builder", type: "short", title: "AI Wealth Builder", text: "Build smarter financial strategies with the power of AI insights and modern wealth tools.", duration: "5 Hours", format: "Self-Paced", gain: "Future-Ready Wealth Strategies with AI" },
];

export const ATLAS_LP: UniversityPageConfig = {
  key: "atlas",
  shortName: "ATLAS Online",
  themeClass: "lp-theme-atlas",
  formCourses: ["MBA", "BBA", "AI Wealth Builder"],
};

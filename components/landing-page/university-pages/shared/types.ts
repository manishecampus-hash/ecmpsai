import type { MbaFeePlan } from "../../lp-mba-fee-data";

export type UniversityKey = "lpu" | "amity" | "atlas";

/** Page-level settings of a university-styled landing page. Section content lives in the <university>-data.ts files. */
export interface UniversityPageConfig {
  key: UniversityKey;
  /** e.g. "LPU Online" */
  shortName: string;
  /** Partner disclosure shown first in the disclaimer */
  disclosure: string;
  /** Short form of it, shown above the H1 */
  heroDisclosure: string;
  /** Colour theme class (app/globals.css) */
  themeClass: string;
  /** Course dropdown of every form on the page. Sent to the CRM as-is. */
  formCourses: string[];
  /** Shorter course dropdown for the hero form only; defaults to `formCourses` */
  heroCourses?: string[];
  /** Fee section; pages without it leave this out */
  fees?: { plans: MbaFeePlan[]; description: string };
  /** Admission section; pages without it leave this out */
  admission?: { steps: { title: string; description: string }[]; description: string };
}

import { AMITY_LP } from "./amity/amity-data";
import { ATLAS_LP } from "./atlas/atlas-data";
import type { UniversityPageConfig } from "./shared/types";
import { LPU_LP } from "./lpu/lpu-data";

/** Admin-panel slug → page. The second spelling is the one used in the pages' canonical URLs. */
const UNIVERSITY_PAGES: Record<string, UniversityPageConfig> = {
  "online-lpu": LPU_LP,
  lpuonline: LPU_LP,
  "amity-online": AMITY_LP,
  amityonline: AMITY_LP,
  "atlas-online": ATLAS_LP,
  atlasonline: ATLAS_LP,
};

export function getUniversityPage(slug?: string | null): UniversityPageConfig | null {
  return UNIVERSITY_PAGES[(slug ?? "").trim().toLowerCase()] ?? null;
}

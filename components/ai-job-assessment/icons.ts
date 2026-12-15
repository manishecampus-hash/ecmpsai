import {
  Code,
  GraduationCap,
  Handshake,
  Headphones,
  Landmark,
  Megaphone,
  Palette,
  Shapes,
  Stethoscope,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/ai-job-assessment";

/* Maps the icon names used in the assessment data file to Lucide components */
export const ASSESSMENT_ICONS: Record<IconName, LucideIcon> = {
  Code,
  Megaphone,
  Landmark,
  Users,
  GraduationCap,
  Stethoscope,
  Palette,
  Handshake,
  Truck,
  Headphones,
  Shapes,
};

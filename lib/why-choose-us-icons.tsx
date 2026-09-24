import { GraduationCap, Target, Satellite, Users, Award, type LucideIcon } from "lucide-react";
import { WHY_CHOOSE_US } from "./content";

// Icons keyed by array position — must stay in sync with WHY_CHOOSE_US in
// content.ts. Shared between the home teaser and the About page.
const WHY_CHOOSE_US_ICONS: LucideIcon[] = [
  GraduationCap, // Local expertise with international training and qualifications
  Target, // Precision-driven deliverables aligned to international standards
  Satellite, // Advanced survey, GIS, drone, and 3D scanning technology
  Users, // Client-focused, transparent, and cost-conscious service delivery
  Award, // Proven track record across public and private sector projects
];

export const WHY_CHOOSE_US_WITH_ICONS = WHY_CHOOSE_US.map((point, i) => ({
  point,
  Icon: WHY_CHOOSE_US_ICONS[i],
}));

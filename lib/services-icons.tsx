import {
  Mountain,
  Map,
  HardHat,
  Plane,
  Layers,
  Database,
  Box,
  Scan,
  Cable,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "./content";

// Icons keyed by array position — must stay in sync with SERVICES in
// content.ts. Kept as a lookup rather than inline in each page so the home
// teaser (Prompt 6) and the full services page (Prompt 8) render the same
// icon per service.
export const SERVICE_ICONS: LucideIcon[] = [
  Mountain, // Topographic Survey
  Map, // Cadastral Survey
  HardHat, // Engineering / Construction Survey
  Plane, // Aerial Survey / Drone Mapping
  Layers, // Geographic Information Systems (GIS)
  Database, // Spatial Data Management
  Box, // Volumetric Survey
  Scan, // 3D Laser Scanning
  Cable, // Surface & Underground Utility Mapping
  MapPin, // Base Mapping
];

export const SERVICES_WITH_ICONS = SERVICES.map((title, i) => ({
  title,
  Icon: SERVICE_ICONS[i],
}));

// Verbatim company content, sourced from /docs/site-content.md — itself a
// direct extract of "3 - Company Profile 2026.pdf". Do not add statistics,
// client names, or claims not present there. Shared across the home,
// about, services, projects, and team pages so copy is typed once.

export const COMPANY = {
  legalName: "Giri Group (Pty) Ltd",
  tradingAs: "Giri Consultants",
  tagline: "Our Duty And Obligation To You",
  strapline: "Surveying · GIS · Spatial Solutions",
  regNo: "83011",
  tradeNo: "A2022/1646",
  tinNo: "200126588-9",
  phones: ["+266 5034 9190", "+266 6234 9190"],
  email: "girigroup@outlook.com",
  address: "Thaba Bosiu, Boiketlo, Lesotho",
};

export const ABOUT_PARAGRAPH =
  "Giri Consultants is a proudly Basotho-owned firm specialising in Surveying and GIS services across Lesotho. Our mission is to provide accurate, innovative, and reliable spatial solutions that empower infrastructure development, land management, and environmental planning.";

export const WHY_CHOOSE_US = [
  "Local expertise with international training and qualifications",
  "Precision-driven deliverables aligned to international standards",
  "Advanced survey, GIS, drone, and 3D scanning technology",
  "Client-focused, transparent, and cost-conscious service delivery",
  "Proven track record across public and private sector projects",
];

export const VISION =
  "To be Lesotho's leading provider of innovative, accurate, and sustainable surveying and GIS solutions, guided by international standards and a commitment to quality, safety, and development.";

export const MISSION =
  "To deliver precise and professional surveying, mapping, and spatial data services that support infrastructure, land use, and environmental planning. We achieve this through expert personnel, advanced technology, and continuous skills development.";

export const CORE_VALUES = [
  "Integrity",
  "Accuracy",
  "Innovation",
  "Quality",
  "Safety",
  "Client-Centred Service",
];

export const PULL_QUOTE = "Our duty and obligation to you, delivered with precision.";

export const PROMISE = {
  quality: {
    title: "Quality Management Commitment",
    paragraphs: [
      "At Giri Consultants, we recognise the critical importance of Quality Management in delivering reliable and professional services. Our team members are currently enrolled in a Quality Management short course to further enhance our capabilities.",
      "The company is actively developing its Quality Assurance Policy to ensure consistency, accountability, and continuous improvement. We are committed to aligning with international standards and aim to achieve ISO 9001 certification by 2027.",
    ],
  },
  ohs: {
    title: "Occupational Health & Safety Commitment",
    paragraphs: [
      "Giri Consultants is committed to maintaining a safe and healthy work environment for all personnel. We are developing a formal Occupational Health and Safety Policy, with staff training and risk management measures already in place.",
      "All field operations adhere to safety protocols, and continuous improvement in safety practices is a core company priority.",
    ],
  },
};

export const SERVICES_INTRO =
  "We combine technical expertise with advanced technology to deliver services meeting international standards, supporting both public and private sector clients across Lesotho.";

export const SERVICES = [
  "Topographic Survey",
  "Cadastral Survey",
  "Engineering / Construction Survey",
  "Aerial Survey / Drone Mapping",
  "Geographic Information Systems (GIS)",
  "Spatial Data Management",
  "Volumetric Survey",
  "3D Laser Scanning",
  "Surface & Underground Utility Mapping",
  "Base Mapping",
] as const;

export type Project = {
  id: string;
  title: string;
  client: string;
  year: string;
  principal: string;
  description: string;
  image: string;
};

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "GIS Catchment Area Mapping — Ministry of Health",
    client: "GDI Advisors / Ministry of Health, Lesotho",
    year: "2023–2025",
    principal: "Tieho Lara (Director)",
    image: "/projects/catchment-mapping-ministry-of-health.jpeg",
    description:
      "Led national GIS pre-analysis and health catchment delineation using HMIS village lists and Master Facility List (MFL) datasets. Designed catchment area modelling workflows, produced Catchment Area Maps (CAMs), RED-aligned Digital Microplans, and developed WebGIS platforms for the Ministry of Health.",
  },
  {
    id: "02",
    title: "Geospatial Standards & NSDI Advisory — GIZ / Ministry of Local Government",
    client: "Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ) GmbH",
    year: "Feb–Mar 2026",
    principal: "Tieho Lara (Director)",
    image: "/projects/geospatial-standards-nsdi-giz.jpeg",
    description:
      "Supported national geospatial assignment to strengthen Lesotho's NSDI foundations covering data standards, UAV governance, and coordinate reference systems. Produced technical recommendations aligned to ISO, OGC, ICAO, and AFREF; developed implementation roadmaps and governance models for government and development partners.",
  },
  {
    id: "03",
    title: "Environmental Sensitivity Mapping — Polihali Dam (LHDA/SUN-JV)",
    client: "Subcontracted via T-Square Designs (on behalf of SUN-JV & LHDA)",
    year: "July 2023",
    principal: "Delivered by Giri Consultants",
    image: "/projects/environmental-sensitivity-polihali-dam.jpeg",
    description:
      "Produced Method Statements, Identification & Verification Reports, and an Environmental Sensitivity Map for the Polihali Dam project under the Lesotho Highlands Development Authority. Work was executed as subcontractor to T-Square Designs, appointed by the SUN-JV main contractor.",
  },
  {
    id: "04",
    title: "Topographic Survey — Five-Star Hotel, Thaba-Chitja",
    client: "Subcontracted via Land Surveying & Engineering Co. (on behalf of LTDC)",
    year: "June 2025",
    principal: "Delivered by Giri Consultants",
    image: "/projects/topographic-survey.jpeg",
    description:
      "Topographic survey for a proposed five-star hotel development at Thaba-Chitja. Deliverables included a Topographic Map and CAD files required for architectural and development design, supporting the Lesotho Tourism Development Corporation (LTDC).",
  },
  {
    id: "05",
    title: "Topographic Survey — Proposed Filling Station, Makhoakhoeng",
    client: "Dr. Thabane",
    year: "July 2024",
    principal: "Delivered by Giri Consultants",
    image: "/projects/topographic-survey.jpeg",
    description:
      "Topographic survey for a proposed filling station. Deliverables included a Topographic Map and CAD files for architectural design.",
  },
  {
    id: "06",
    title: "Feasibility Study & Flood Modelling",
    client: "Mr. Makoti",
    year: "June 2024",
    principal: "Delivered by Giri Consultants",
    image: "/projects/feasibility-study-flood-modelling.jpeg",
    description:
      "Flood modelling study to assess risk and inform infrastructure planning. Deliverables included a Flood Modelling Map and a Proposed Flood Distribution Plan.",
  },
  {
    id: "07",
    title: "GIS Mapping — Environmental Sensitivity Map for Polihali Dam",
    client: "T-Squared Designs",
    year: "July 2024",
    principal: "Delivered by Giri Consultants",
    image: "/projects/environmental-sensitivity-polihali-dam.jpeg",
    description:
      "GIS mapping assignment to develop an Environmental Sensitivity Map for the Polihali Dam area. Deliverables included a Sensitivity Map and CAD files for design use.",
  },
  {
    id: "08",
    title: "ArcGIS Online Implementation — Ministry of Health",
    client: "Ministry of Health, Lesotho",
    year: "July 2026",
    principal: "Tieho Lara (Director)",
    image: "/projects/arcgis-online-implementation-moh.jpeg",
    description:
      "Enterprise licence supply, named-user allocation, installation and configuration, system commissioning, and formal user acceptance, with ongoing support and subscription terms, delivered as contractor to the Ministry of Health.",
  },
  {
    id: "09",
    title: "Mixed-Use Development — Survey & Approvals Strategy",
    client: "Private client (confidential)",
    year: "2026, in progress",
    principal: "Delivered by Giri Consultants",
    image: "/projects/mixed-use-development-layout.jpeg",
    description:
      "Survey lead alongside the project architect on a large mixed-use site combining a filling station, shopping facilities and entertainment venues. Producing the integrated survey, design and approvals workflow — lease structuring under the Land Act 2010, cadastral strategy and subdivision, project spatial reference framework, and the full statutory approvals critical path through to occupancy.",
  },
];

export const FEATURED_PROJECT_IDS = ["01", "02", "03"];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};

export const TEAM_INTRO =
  "Professionals with internationally recognised qualifications and hands-on experience, combining global knowledge with deep understanding of the Lesotho landscape.";

export const TEAM: TeamMember[] = [
  {
    name: "Tieho Lara",
    role: "Director / Survey & GIS Expert",
    bio: "BSc Geomatics Engineering (UCT) · Diploma Civil Engineering · PGD MEAL · 8+ years experience in Land Surveying, GIS, UAV photogrammetry, and spatial analytics. Lead consultant on national GIS assignments for Ministry of Health and GIZ.",
  },
  {
    name: "Isaac Leeuw",
    role: "Land Surveying Technician",
    bio: "Civil Engineering Diploma · Certified in Land Surveying & ISO 9001:2015. Highly proficient in Civil 3D, ModelMaker, RoadMaker, and ArcGIS. Strong field and data processing skills.",
  },
  {
    name: "Teboho Ramarikhoane",
    role: "Commercial Manager",
    bio: "MSc Quantity Surveying & Commercial Management (UK) · BSc Construction Studies · Diploma Architectural Technology. Oversees financial and contractual aspects of all projects.",
  },
];

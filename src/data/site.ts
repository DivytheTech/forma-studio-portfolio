export const site = {
  name: "FORMA Studio",
  shortName: "FORMA",
  description:
    "FORMA is an architecture and interior design studio working on houses, interiors and public buildings. A fictional concept practice designed and built by DivytheTech.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://forma-studio.example",
  email: "studio@forma-studio.example",
  cities: ["Zürich", "Lisbon"],
  builtBy: "DivytheTech",
  /** Hardcoded so pages can be prerendered (no Date() during render). */
  year: 2026,
} as const;

export const navigation = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export interface Service {
  id: string;
  name: string;
  summary: string;
  description: string;
  scope: string[];
  deliverables: string[];
}

export const services: Service[] = [
  {
    id: "residential-architecture",
    name: "Residential architecture",
    summary: "New houses, extensions and the careful renovation of existing homes.",
    description:
      "We design houses from the ground up, starting with the site, its orientation and how the household lives day to day. We take projects from first sketch to handover and stay involved on site until the last detail is right.",
    scope: ["New-build houses", "Extensions and additions", "Renovation of listed and older houses", "Landscape and outdoor rooms"],
    deliverables: ["Site and feasibility study", "Concept and planning drawings", "Technical and construction drawings", "Site supervision"],
  },
  {
    id: "interior-design",
    name: "Interior design",
    summary: "Apartments and houses planned as a whole, down to joinery, lighting and furniture.",
    description:
      "Good interiors start with the plan, not the finishes. We rethink how rooms connect and where light falls, then design the joinery, lighting and furniture that make a space work for the people in it.",
    scope: ["Apartment reconfiguration", "Kitchens and bathrooms", "Bespoke joinery and furniture", "Lighting design"],
    deliverables: ["Measured survey", "Layout options", "Material and furniture schedules", "Joinery and lighting drawings"],
  },
  {
    id: "commercial-spaces",
    name: "Commercial spaces",
    summary: "Galleries, retail, hospitality and workplaces that serve a business and its visitors.",
    description:
      "We work with owners and operators on spaces that have to perform commercially and still feel generous. Many of our projects reuse existing buildings, which is often faster, cheaper and lower in carbon than building new.",
    scope: ["Galleries and showrooms", "Hotels and retreats", "Restaurants and retail", "Workplaces and studios"],
    deliverables: ["Brief development", "Adaptive reuse studies", "Full architectural service", "Fit-out coordination"],
  },
  {
    id: "architectural-consultation",
    name: "Architectural consultation",
    summary: "Short, focused advice before you commit to a site, a builder or a design.",
    description:
      "Not every question needs a full commission. We offer fixed-scope consultations for buyers assessing a property, owners planning a renovation and organisations testing whether a building can hold a new use.",
    scope: ["Pre-purchase site visits", "Feasibility and capacity studies", "Design reviews", "Planning strategy"],
    deliverables: ["Written assessment", "Annotated sketches", "Indicative budget range", "Recommended next steps"],
  },
];

export const processSteps = [
  {
    name: "Conversation",
    duration: "1–2 weeks",
    body: "We meet, visit the site together and talk through what you need, what you have and what you can spend. You leave with a clear brief and a proposal for our fee.",
  },
  {
    name: "Site and brief",
    duration: "2–4 weeks",
    body: "We survey the site or building, study light, access and planning constraints, and test the brief against them. Sometimes the brief changes here, and that is useful.",
  },
  {
    name: "Concept",
    duration: "4–6 weeks",
    body: "We develop two or three spatial ideas through drawings and physical models, then refine one with you into a concept design with an early cost check.",
  },
  {
    name: "Design development",
    duration: "6–10 weeks",
    body: "The concept becomes a coordinated design: structure, services, materials and details. Where needed, we prepare and submit the planning application.",
  },
  {
    name: "Documentation",
    duration: "6–12 weeks",
    body: "We produce the technical drawings and specifications contractors price and build from, and help you choose a builder.",
  },
  {
    name: "On site",
    duration: "Duration of build",
    body: "We visit regularly, answer questions, check quality and approve each stage. We stay until the last snag is closed.",
  },
];

export const principles = [
  {
    name: "Start with the site",
    body: "Before we draw, we spend time where the building will stand: how the sun moves, where the wind comes from, what the neighbours see. The best ideas usually come from there.",
  },
  {
    name: "Fewer, better materials",
    body: "A short list of honest materials, used consistently, ages better than a long one. We prefer materials that can be repaired, and we reuse what is already on site whenever we can.",
  },
  {
    name: "Daylight first",
    body: "We plan rooms around natural light before thinking about fittings. A room that is well lit by day needs less of everything else.",
  },
  {
    name: "Design for change",
    body: "Families grow, businesses move, uses shift. We design structures and plans that can adapt, and we detail new work so it can be taken apart.",
  },
];

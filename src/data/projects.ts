export const CATEGORIES = ["Residential", "Interiors", "Cultural", "Commercial"] as const;
export type Category = (typeof CATEGORIES)[number];

export type SequenceBlock =
  | { kind: "full"; image: string; caption?: string }
  | { kind: "pair"; images: [string, string]; caption?: string }
  | { kind: "offset"; image: string; align: "left" | "right"; caption: string }
  | { kind: "note"; heading: string; body: string };

export interface Spec {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  location: string;
  country: string;
  year: number;
  categories: Category[];
  typology: string;
  /** One sentence used in listings */
  summary: string;
  overview: string[];
  concept: { statement: string; body: string[] };
  specs: Spec[];
  materials: string[];
  cover: string;
  /** Second image revealed on hover in the project index */
  alternate: string;
  sequence: SequenceBlock[];
}

export const projects: Project[] = [
  {
    slug: "hollow-field-retreat",
    name: "Hollow Field Retreat",
    location: "Anji County",
    country: "China",
    year: 2024,
    categories: ["Commercial"],
    typology: "Retreat with eight guest rooms",
    summary:
      "Two low pavilions in a bamboo valley, clad in slate salvaged from the village houses they replace.",
    overview: [
      "The site is a former tea terrace at the foot of a bamboo valley, cleared decades ago and left to meadow. The brief asked for eight guest rooms, a shared kitchen and a room for quiet work, built without importing the materials or the climate control of a city hotel.",
      "We split the programme into two long, low pavilions that follow the old terrace lines. Between them a still pond collects water from both roofs and cools the air drawn through the rooms on summer evenings.",
    ],
    concept: {
      statement: "A roof that bends to the ground, and walls made from what was already here.",
      body: [
        "Each roof is a single concrete shell that dips towards the pond, so rain runs one way and the eaves sit low enough to shade the glazing at midday. Where the shell lifts, it opens a covered passage into the bamboo.",
        "The walls are clad in slate and clay tile recovered from four village houses demolished for a new road. Laid in an irregular bond, the salvaged pieces read as one surface from a distance and as many histories up close. Perforated concrete screens on the west faces let wind through and keep low sun out.",
      ],
    },
    specs: [
      { label: "Location", value: "Anji County, Zhejiang, China" },
      { label: "Completed", value: "2024" },
      { label: "Typology", value: "Retreat with eight guest rooms" },
      { label: "Gross area", value: "1,240 m²" },
      { label: "Site", value: "2.1 ha former tea terrace" },
      { label: "Structure", value: "In-situ concrete shells, masonry cross-walls" },
      { label: "Energy", value: "Ground-source heat pump, rainwater harvesting" },
      { label: "Scope", value: "Architecture, landscape, interiors" },
    ],
    materials: [
      "Salvaged slate and clay tile",
      "Board-marked in-situ concrete",
      "Perforated concrete screens",
      "Local bamboo for ceilings and shutters",
      "Lime plaster",
    ],
    cover: "hollow-field",
    alternate: "hollow-curve",
    sequence: [
      { kind: "full", image: "hollow-field", caption: "The two pavilions follow the lines of the old tea terrace." },
      {
        kind: "pair",
        images: ["hollow-passage", "hollow-frame"],
        caption: "Where the roof shell lifts, a covered passage opens into the bamboo.",
      },
      {
        kind: "note",
        heading: "Built from the village",
        body: "Around 38,000 slates and tiles were recovered, sorted by thickness and relaid by the same masons who took them down. Nothing on the facades was bought new.",
      },
      {
        kind: "offset",
        image: "hollow-curve",
        align: "right",
        caption: "The guest-room wing. A single rust-coloured door marks each room.",
      },
      { kind: "full", image: "hollow-screen", caption: "The western screen wall filters wind and late sun into the shared kitchen." },
      {
        kind: "pair",
        images: ["hollow-path", "hollow-lattice"],
        caption: "The cantilevered wing and a lattice wall framing the grove.",
      },
      {
        kind: "offset",
        image: "hollow-pond",
        align: "left",
        caption: "Roof water collects in the pond between the pavilions.",
      },
    ],
  },
  {
    slug: "kade-apartment",
    name: "Kade Apartment",
    location: "Rotterdam",
    country: "Netherlands",
    year: 2024,
    categories: ["Interiors", "Residential"],
    typology: "Apartment interior",
    summary:
      "A 74\u00a0m² flat reorganised around one grey kitchen block, with glass walls that pass daylight to every room.",
    overview: [
      "The apartment sits on the fourteenth floor of a new tower facing the river. As delivered, it was divided into small rooms off a dark corridor, and only the living room had direct light for most of the day.",
      "Our client works from home and wanted one generous room rather than several small ones. We removed every partition that was not structural and rebuilt the plan around a single object: a grey kitchen block that also holds storage, services and the bedroom wardrobe.",
    ],
    concept: {
      statement: "One solid object, everything else made of light.",
      body: [
        "With the kitchen block carrying every function that needs a wall, the remaining enclosures could be glass. The bedroom is separated by a full-height partition in a slim aluminium frame, with a curtain for privacy, so the morning sun reaches the far end of the flat.",
        "The palette is deliberately narrow: warm grey resin floors, white joinery and soft ivory upholstery. Colour comes only from a few pieces of lacquered furniture in burnt orange, which we designed and had made by a local workshop.",
      ],
    },
    specs: [
      { label: "Location", value: "Rotterdam, Netherlands" },
      { label: "Completed", value: "2024" },
      { label: "Typology", value: "Apartment interior" },
      { label: "Floor area", value: "74\u00a0m²" },
      { label: "Floor", value: "14th of 22" },
      { label: "Scope", value: "Interior architecture, joinery, furniture, lighting" },
      { label: "Duration", value: "11 weeks on site" },
    ],
    materials: [
      "Seamless grey resin floor",
      "Matt lacquered MDF joinery",
      "Clear glass in anodised aluminium frames",
      "Orange lacquered ash furniture",
      "Bouclé upholstery",
    ],
    cover: "kade-living",
    alternate: "kade-kitchen",
    sequence: [
      { kind: "full", image: "kade-living", caption: "The living room, now open to the full width of the facade." },
      {
        kind: "pair",
        images: ["kade-open-plan", "kade-kitchen"],
        caption: "The kitchen block holds cooking, storage and services in a single grey volume.",
      },
      {
        kind: "note",
        heading: "Fewer walls, more room",
        body: "Six internal doors became one. The plan gained no floor area, but every part of it now receives daylight at some point in the day.",
      },
      {
        kind: "offset",
        image: "kade-bedroom-glass",
        align: "left",
        caption: "A full-height glass partition separates the bedroom without darkening it.",
      },
      {
        kind: "pair",
        images: ["kade-table", "kade-desk"],
        caption: "Furniture in lacquered ash, designed for the apartment and made locally.",
      },
      {
        kind: "pair",
        images: ["kade-washroom", "kade-shower"],
        caption: "The washroom and the shower room, finished in the same quiet whites and greys.",
      },
    ],
  },
  {
    slug: "bamboo-court-house",
    name: "Bamboo Court House",
    location: "Galle District",
    country: "Sri Lanka",
    year: 2023,
    categories: ["Residential"],
    typology: "Family house",
    summary:
      "A family house entered across a reflecting pool, with a gabled living hall that looks into a bamboo grove.",
    overview: [
      "The house sits on a narrow plot inland from the coast, bordered on its long side by a mature stand of bamboo the family wanted to keep. The brief was for a home for five that stays cool without relying on air conditioning, and that feels open to the garden from every room.",
      "Visitors arrive across a shallow reflecting pool and enter directly into the dining hall. From there the plan steps down into a double-height living room whose gable end is entirely glazed, so the bamboo becomes the room's fourth wall.",
    ],
    concept: {
      statement: "A tall room for air, a low roof for shade, and the garden as a wall.",
      body: [
        "Height does the cooling. Warm air rises into the gable and leaves through high openings, drawing cooler air across the pool and through the house. Deep eaves keep the midday sun off the glass.",
        "Inside, the finishes are kept simple so the furniture and the planting carry the warmth: white lime plaster, a grey terrazzo floor, and joinery and tables made from reclaimed teak found through a local salvage yard.",
      ],
    },
    specs: [
      { label: "Location", value: "Galle District, Sri Lanka" },
      { label: "Completed", value: "2023" },
      { label: "Typology", value: "Family house" },
      { label: "Floor area", value: "410 m²" },
      { label: "Site", value: "1,800 m²" },
      { label: "Structure", value: "Reinforced concrete frame, steel glazing" },
      { label: "Scope", value: "Architecture, interiors, landscape" },
    ],
    materials: [
      "White lime plaster",
      "Grey terrazzo",
      "Reclaimed teak",
      "Black steel window frames",
      "Woven rattan",
    ],
    cover: "bamboo-entrance",
    alternate: "bamboo-gable",
    sequence: [
      { kind: "full", image: "bamboo-facade", caption: "The entrance elevation, approached across the reflecting pool." },
      {
        kind: "pair",
        images: ["bamboo-gable", "bamboo-table"],
        caption: "The glazed gable end turns the bamboo grove into the living hall's fourth wall.",
      },
      {
        kind: "note",
        heading: "Cooling by section",
        body: "The living hall is 8.4 metres to the ridge. High openings in the gable let warm air escape, so the room draws a steady breeze across the pool on still afternoons.",
      },
      {
        kind: "offset",
        image: "bamboo-pool",
        align: "right",
        caption: "The pool runs along the house and ends at the edge of the grove.",
      },
      {
        kind: "pair",
        images: ["bamboo-kitchen", "bamboo-alcove"],
        caption: "Reclaimed teak in the kitchen and the breakfast alcove.",
      },
      {
        kind: "offset",
        image: "bamboo-lounge",
        align: "left",
        caption: "A sunken lounge under the timber pergola, screened from the lane by banana plants.",
      },
    ],
  },
  {
    slug: "terrace-library",
    name: "Terrace Library",
    location: "Hsinchu",
    country: "Taiwan",
    year: 2022,
    categories: ["Cultural"],
    typology: "Public library",
    summary:
      "A public library where timber reading terraces climb through a single daylit atrium.",
    overview: [
      "The library replaces a closed stack building on a busy street corner. The municipal brief asked for space for 180,000 volumes, study places for 600 readers and rooms for local groups, on a site barely larger than the old footprint.",
      "Instead of stacking separate floors, we arranged the reading rooms as a series of timber terraces that climb around one tall atrium. From almost anywhere in the building you can see other people reading, and the way up is always in view.",
    ],
    concept: {
      statement: "A hillside of reading rooms, lit from above.",
      body: [
        "The atrium is wrapped in folded white planes that bounce daylight from the roof deep into the plan, so most reading places need no artificial light until late afternoon. The planes also hide the structure, ducts and acoustic absorbers.",
        "Every surface people touch is timber: stair treads, balustrade rails, the terrace floors and the long reading tables. Against the white, the wood marks out where to walk, sit and pause.",
      ],
    },
    specs: [
      { label: "Location", value: "Hsinchu, Taiwan" },
      { label: "Completed", value: "2022" },
      { label: "Typology", value: "Public library" },
      { label: "Gross area", value: "6,800 m²" },
      { label: "Capacity", value: "180,000 volumes, 600 study places" },
      { label: "Structure", value: "Steel frame, concrete cores" },
      { label: "Scope", value: "Architecture, interiors, wayfinding" },
    ],
    materials: [
      "Oiled oak terraces and stairs",
      "White painted acoustic plasterboard",
      "Low-iron glass balustrades",
      "Steel and glass rooflight",
    ],
    cover: "terrace-atrium",
    alternate: "terrace-stairs",
    sequence: [
      { kind: "full", image: "terrace-atrium", caption: "The atrium, with reading terraces rising beneath the rooflight." },
      {
        kind: "pair",
        images: ["terrace-stairs", "terrace-walkway"],
        caption: "Timber stairs and terraces mark the route up through the building.",
      },
      {
        kind: "note",
        heading: "Daylight as wayfinding",
        body: "The brightest parts of the building are always the next level up. Readers find the quieter rooms by walking towards the light.",
      },
      {
        kind: "offset",
        image: "terrace-gallery",
        align: "left",
        caption: "An upper gallery looks down into the reading hall through a timber balustrade.",
      },
      {
        kind: "offset",
        image: "terrace-skylight",
        align: "right",
        caption: "White planes reflect daylight from the roof deep into the plan.",
      },
    ],
  },
  {
    slug: "hall-nine",
    name: "Hall Nine",
    location: "Leipzig",
    country: "Germany",
    year: 2023,
    categories: ["Commercial", "Cultural", "Interiors"],
    typology: "Gallery and event space",
    summary:
      "A 1970s exhibition hall converted into a commercial gallery by removing more than was added.",
    overview: [
      "Hall Nine was built in 1974 as part of a trade fair complex and had been used for storage since the early 2000s. A gallery group wanted to turn it into exhibition space that could also host fairs, talks and dinners.",
      "The building's qualities were already there: a long column-free hall, an upper gallery behind a board-marked concrete parapet and a sawtooth roof. Decades of suspended ceilings, partitions and boarded-up rooflights had hidden all of them.",
    ],
    concept: {
      statement: "Take away until the hall can be seen again.",
      body: [
        "We stripped the interior back to its structure, reopened the rooflights with new double glazing and ground the original screed into a polished floor. The concrete parapet was cleaned but not repaired, keeping its marks and patches.",
        "New work is limited to free-standing white hanging walls, a stair connecting the two levels and a lighting grid that can be reconfigured without a ladder. Everything added could be removed without trace.",
      ],
    },
    specs: [
      { label: "Location", value: "Leipzig, Germany" },
      { label: "Completed", value: "2023" },
      { label: "Typology", value: "Gallery and event space, adaptive reuse" },
      { label: "Floor area", value: "1,150 m²" },
      { label: "Original building", value: "1974" },
      { label: "Scope", value: "Architecture, interiors, lighting" },
    ],
    materials: [
      "Existing board-marked concrete",
      "Ground and sealed original screed",
      "White free-standing hanging walls",
      "Folded steel and precast stair",
    ],
    cover: "hall-main",
    alternate: "hall-gallery",
    sequence: [
      { kind: "full", image: "hall-main", caption: "The main hall after the suspended ceilings were removed." },
      {
        kind: "pair",
        images: ["hall-stair", "hall-skylight"],
        caption: "The new stair between the two levels, and a reopened rooflight.",
      },
      {
        kind: "note",
        heading: "Reversible by design",
        body: "Every new element is bolted, not cast. If the hall changes use again, the walls, stair and lighting can be taken out and reused elsewhere.",
      },
      { kind: "full", image: "hall-parapet", caption: "The original concrete parapet, cleaned but left unrepaired." },
      {
        kind: "pair",
        images: ["hall-corner", "hall-detail"],
        caption: "The upper gallery and the stair landing.",
      },
      {
        kind: "offset",
        image: "hall-floor",
        align: "right",
        caption: "The original screed, ground and sealed.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}

export function countByCategory(category: Category): number {
  return projects.filter((p) => p.categories.includes(category)).length;
}

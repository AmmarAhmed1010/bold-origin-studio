export const studio = {
  name: "Bold Origin Design Studio",
  tagline: "Where Bold Ideas Take Shape.",
  email: "boldoriginstudio@gmail.com",
  description:
    "Independent creative studio building distinctive brands and visual experiences for ambitious businesses.",
  social: [] as { label: string; url: string }[],
};

export const navigation = [
  { label: "Work", url: "/work" },
  { label: "Services", url: "/services" },
  { label: "Studio", url: "/studio" },
  { label: "Contact", url: "/contact" },
];

export const categories = [
  "Brand Identity",
  "Packaging Design",
  "Art Direction",
  "Graphic Design",
  "Digital Design",
  "Visual Systems",
] as const;

type Project = {
  slug: string;
  title: string;
  year: string;
  status: "Concept work" | "Client work";
  categories: (typeof categories)[number][];
  summary: string;
  overview: string;
  challenge: string;
  direction: string;
  logo: string;
  typography: { name: string; description: string; font: string };
  palette: { name: string; hex: string }[];
  applications: string;
  hero: { src: string; alt: string };
  gallery: { src: string; alt: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "form-and-field",
    title: "Form & Field",
    year: "2026",
    status: "Concept work",
    categories: ["Brand Identity", "Graphic Design", "Visual Systems"],
    summary: "A measured identity for an architecture practice shaped by landscape.",
    overview: "Form & Field imagines an architecture practice working at the edge of built space and landscape. The identity carries the quiet precision of its drawings into the materials people actually touch.",
    challenge: "The studio needed an identity that could sit comfortably on the cover of a planning document, on a site sign, and beside a finished building.",
    direction: "Plans and elevations informed the grid. Broad margins echo the open spaces in the practice’s work, while angles and measured strokes give each layout structure.",
    logo: "Two nested open angles suggest a plan and its surrounding site. The mark can sit beside the full name or stand alone on small applications.",
    typography: {
      name: "Manrope",
      description: "Measured geometry and open letterforms carry detail from stationery to signage.",
      font: "var(--font-body)",
    },
    palette: [{ name: "Limestone", hex: "#E9DECB" }, { name: "Sand", hex: "#B19878" }, { name: "Carbon", hex: "#22211D" }],
    applications: "Embossed proposal covers and restrained stationery establish the system at close range. On site, the same angles and generous spacing carry over to wayfinding.",
    hero: { src: "/images/form.webp", alt: "Form & Field architecture stationery, floor plan and black mark on warm stone" },
    gallery: [
      { src: "/images/form.webp", alt: "Embossed Form & Field folio with printed architectural plans", caption: "Stationery and proposal materials" },
      { src: "/images/form-field-signage.webp", alt: "Black Form & Field blade sign mounted on limestone", caption: "Exterior wayfinding" },
    ],
  },
  {
    slug: "nocturne",
    title: "Nocturne",
    year: "2026",
    status: "Concept work",
    categories: ["Packaging Design", "Art Direction", "Brand Identity"],
    summary: "An after-dark identity and packaging system for a fragrance house.",
    overview: "Nocturne is a fragrance concept built around the way a room changes after dusk. Smoked glass, oxblood paper and ivory type give the scent a distinct physical presence.",
    challenge: "The project needed a design that could create intrigue on a crowded shelf and preserve the intimacy of discovering a fragrance up close.",
    direction: "We paired broad fields of dark color with shallow highlights, using material and light to bring the bottle into view slowly.",
    logo: "Carefully spaced serif capitals anchor the bottle and carton. A fine crescent gives the packaging a secondary mark for embossing and small details.",
    typography: {
      name: "Baskerville",
      description: "Fine serifs and widely spaced capitals give the wordmark room against dark glass.",
      font: "Baskerville, Georgia, serif",
    },
    palette: [{ name: "Ivory", hex: "#F1DBCB" }, { name: "Oxblood", hex: "#551321" }, { name: "Black Cherry", hex: "#1C0A11" }],
    applications: "The visual system spans glass bottles, embossed cartons and campaign photography. The color deepens from outer packaging to the bottle itself.",
    hero: { src: "/images/nocturne.webp", alt: "Two Nocturne fragrance bottles in smoked glass against deep burgundy" },
    gallery: [
      { src: "/images/nocturne.webp", alt: "Burgundy Nocturne bottles under directional studio lighting", caption: "Fragrance campaign" },
      { src: "/images/nocturne-carton.webp", alt: "Embossed Nocturne perfume carton in an oxblood finish", caption: "Carton and bottle finishes" },
    ],
  },
  {
    slug: "offbeat",
    title: "Offbeat",
    year: "2026",
    status: "Concept work",
    categories: ["Art Direction", "Graphic Design", "Digital Design", "Visual Systems"],
    summary: "A festival identity with its own rhythm, from the street to the screen.",
    overview: "Offbeat is a concept identity for a festival of experimental electronic music. Its visual language borrows the shifting rhythm and repetition found in the sets themselves.",
    challenge: "The identity had to grab attention on the street and organize a dense program on a phone, while still feeling like one event.",
    direction: "A strict grid sets the tempo. Oversized type, offset poster layouts and waveform graphics break that rhythm at deliberate intervals.",
    logo: "The name stacks into two beats. The two lines can shift along the grid, allowing the wordmark to adapt to narrow posters and mobile screens.",
    typography: {
      name: "Space Grotesk",
      description: "Compact headline layouts hold attention, with open text sizes for the timetable and wayfinding.",
      font: "var(--font-display)",
    },
    palette: [{ name: "Signal Lime", hex: "#D7FA27" }, { name: "Asphalt", hex: "#161814" }, { name: "Paper", hex: "#E9E8DB" }],
    applications: "Street posters, wristbands and a mobile program share the same grid and two-color print palette. The digital program uses the grid to make set times quick to scan.",
    hero: { src: "/images/offbeat.webp", alt: "Chartreuse and black Offbeat music festival posters on concrete" },
    gallery: [
      { src: "/images/offbeat.webp", alt: "Offbeat street posters with large stacked lettering and waveform graphics", caption: "Street poster series" },
      { src: "/images/offbeat-digital.webp", alt: "Two phones showing Offbeat festival branding and the mobile timetable", caption: "Mobile festival program" },
    ],
  },
];

export const services = [
  {
    title: "Brand Strategy",
    description: "Find the position your brand can own. We turn what we learn about your audience, your business and your competition into a direction your team can put to work.",
    deliverables: ["Brand discovery", "Positioning", "Audience definition", "Messaging framework"],
    related: "form-and-field",
  },
  {
    title: "Brand Identity",
    description: "Build a visual identity that holds together wherever people find you, from a small screen to a sign across the street.",
    deliverables: ["Visual identity system", "Color and type systems", "Brand guidelines", "Launch assets"],
    related: "form-and-field",
  },
  {
    title: "Logo Design",
    description: "Create a distinctive mark that captures the character of your business and works across sizes, materials and formats.",
    deliverables: ["Primary and secondary marks", "Lockups", "Production-ready files", "Usage guidance"],
    related: "nocturne",
  },
  {
    title: "Graphic Design",
    description: "Give the things your audience reads, keeps and uses a clear visual language, from a single poster to a full set of publication templates.",
    deliverables: ["Editorial layouts", "Posters and campaign assets", "Stationery", "Templates"],
    related: "offbeat",
  },
  {
    title: "Packaging Design",
    description: "Bring the brand into someone’s hands. We consider shelf presence, legibility and the experience of opening a package.",
    deliverables: ["Packaging concepts", "Print-ready artwork", "Material and finish direction", "Product range system"],
    related: "nocturne",
  },
  {
    title: "Art Direction",
    description: "Set the visual direction for a shoot or campaign, from the quality of the light to how the final images fit together.",
    deliverables: ["Creative concept", "Image direction", "Moodboards", "Campaign guidelines"],
    related: "nocturne",
  },
  {
    title: "Digital Brand Experiences",
    description: "Translate your identity into a digital experience with clear hierarchy, accessible interactions and a visual system that can grow.",
    deliverables: ["Website design", "Digital design system", "Responsive layouts", "Interaction direction"],
    related: "offbeat",
  },
];

export const values = [
  { title: "Originality", detail: "Find the idea only this brand could own." },
  { title: "Clarity", detail: "Make the important things easy to recognize and understand." },
  { title: "Craft", detail: "Care as much about the smallest detail as the first impression." },
];

export const process = [
  { title: "Discover", detail: "Understand the business, audience, and objectives." },
  { title: "Define", detail: "Develop the strategic and creative direction." },
  { title: "Design", detail: "Create and refine the visual identity." },
  { title: "Deliver", detail: "Provide production-ready assets and guidelines." },
];

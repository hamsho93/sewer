/**
 * Single source of truth for every piece of copy on the site.
 *
 * Anything listed in `pendingConfirmation` below is a placeholder that must be
 * verified with the client before launch. Insurance and compliance claims are
 * the highest-risk items: this audience vets vendors on exactly these strings,
 * so none of them may go live unverified.
 */

export const pendingConfirmation = [
  "Phone number and business email",
  "Insurance limits and endorsement wording (general liability, pollution coverage, COI turnaround)",
  "Same-day COI turnaround — confirm the client can operationally honor this",
  "Final domain",
  "Buildings-served figure (or drop the stat, see trustBar)",
  "References/testimonials, with written permission to publish",
  "Real photography to replace the generated placeholder imagery",
] as const;

export const site = {
  name: "Mainline Sewer & Drain",
  shortName: "Mainline",
  tagline: "Sewer & drain services for NYC buildings",
  /** @pending domain not yet confirmed (alt: mainlinesewernyc.com) */
  url: "https://mainlinesewerdrain.com",
  /** @pending placeholder — 555 numbers are intentionally non-working */
  phone: {
    display: "(212) 555-0140",
    href: "tel:+12125550140",
  },
  /** @pending placeholder address */
  email: "office@mainlinesewerdrain.com",
  serviceArea: "All five boroughs of New York City",
  boroughs: ["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island"],
} as const;

/** Root-relative hashes so the header and footer also work from /thank-you. */
export const nav = [
  { label: "Services", href: "/#services" },
  { label: "How We Work", href: "/#how-we-work" },
  { label: "Insurance", href: "/#insurance" },
  { label: "Contact", href: "/#contact" },
] as const;

export const contactHref = "/#contact";

export const cta = {
  primary: "Request a Quote",
  secondary: "Schedule a Building Assessment",
} as const;

export const hero = {
  eyebrow: "NYC Sewer & Drain — For Buildings",
  heading: "Sewer & Drain Services for NYC Buildings, Co-ops & Property Managers",
  subhead:
    "Fully insured, COI-ready, and camera-documented — the drain contractor your board can trust.",
  /** @pending every item here is an unverified insurance claim */
  trustStrip: [
    "$2M Insured",
    "COI Same-Day",
    "Additional Insured & Waiver of Subrogation",
    "All 5 Boroughs",
  ],
} as const;

export const trustBar = [
  { icon: "shield", label: "Fully Insured" },
  { icon: "document", label: "COI Same-Day" },
  { icon: "camera", label: "Camera-Documented" },
  /**
   * @pending The design doc specified "Buildings Served: [X]". A real count is
   * only worth showing if it is impressive; a small or invented number costs
   * more credibility than it buys. Swap in "Buildings Served: N" once the
   * client confirms a figure they are happy to publish.
   */
  { icon: "building", label: "Co-ops, Condos & Rentals" },
  { icon: "map", label: "Serving All NYC" },
] as const;

export const insurance = {
  heading: "Insurance that clears your requirements — same day.",
  body:
    "We carry $2M general liability plus contractors pollution coverage, and we issue certificates of insurance naming your building and managing agent as additional insured, with waiver of subrogation and primary & non-contributory wording. Send us your requirements; we turn COIs around same-day.",
  /** @pending exact limits and endorsement wording must be confirmed */
  checklist: [
    "$2M general liability",
    "Contractors pollution coverage",
    "Additional insured — building & managing agent",
    "Waiver of subrogation",
    "Primary & non-contributory wording",
    "Same-day COI turnaround",
  ],
} as const;

export const services = {
  heading: "Full sewer & drain capability, in-house.",
  items: [
    {
      icon: "drain",
      title: "Drain Cleaning",
      body: "Kitchen, bath, laundry, and floor drains cleared without disrupting tenants.",
    },
    {
      icon: "pipe",
      title: "Main Sewer Line Cleaning",
      body: "Building laterals and house traps cleared back to the city connection.",
    },
    {
      icon: "jet",
      title: "Hydro Jetting",
      body: "High-pressure scouring that removes grease and scale instead of punching through it.",
    },
    {
      icon: "camera",
      title: "Camera Inspection & Locating",
      body: "Video inspection with depth and location marked for planning or repair scope.",
    },
    {
      icon: "root",
      title: "Root Removal",
      body: "Mechanical cutting and jetting for root intrusion, with follow-up footage.",
    },
    {
      icon: "calendar",
      title: "Recurring Building Maintenance",
      body: "Scheduled jetting programs that keep backups off your work order queue.",
    },
  ],
} as const;

export const howWeWork = {
  heading: "Built for buildings, not one-off calls.",
  intro:
    "Managing a portfolio means you need a vendor who fits your process — not one you have to manage.",
  points: [
    {
      icon: "person",
      title: "Single point of contact",
      body: "One number, one person who knows your buildings and their history.",
    },
    {
      icon: "calendar",
      title: "Scheduled maintenance programs",
      body: "Preventive jetting on a set cadence so problems surface on your schedule, not a tenant's.",
    },
    {
      icon: "invoice",
      title: "Clean, itemized invoicing",
      body: "Line-item detail per building and unit, ready for your accounting and your board.",
    },
    {
      icon: "person",
      title: "Tenant-considerate crews",
      body: "Uniformed, on-time, and tidy — drop cloths down and common areas left clean.",
    },
  ],
} as const;

export const cameraDocs = {
  eyebrow: "Documentation",
  heading: "Every job comes with proof.",
  body:
    "We start with a camera, not a guess. You get video footage and a written report you can hand straight to your board — so the spend is documented and the problem is clear.",
  points: [
    "Video footage of the line before and after the work",
    "Written findings with location and depth noted",
    "A board-ready summary of what was done and why",
  ],
} as const;

export type Reference = { quote: string; attribution: string };

export const references = {
  heading: "Trusted across NYC portfolios.",
  /**
   * @pending Placeholder testimonials. Do not launch with these — replace with
   * real references and written permission, or empty the array entirely: the
   * section falls back to the building-types strip when it is empty, which is
   * far better than a proof section that reads as invented.
   */
  quotes: [
    {
      quote:
        "They handle every backup across our portfolio and the COI is in my inbox before I have to ask twice.",
      attribution: "Managing agent, 60-unit co-op, Park Slope",
    },
    {
      quote:
        "The camera report is what sold the board on the repair. We had video, a scope, and a number in one meeting.",
      attribution: "Board treasurer, prewar condo, Upper West Side",
    },
    {
      quote:
        "Preventive jetting cut our emergency calls to almost nothing. That is the whole value for us.",
      attribution: "Property manager, 9-building portfolio, Queens",
    },
  ] as Reference[],
  buildingTypes: [
    "Pre-war co-ops",
    "New-construction condos",
    "Rent-stabilized walk-ups",
    "Mixed-use buildings",
    "Multi-building portfolios",
  ],
} as const;

export const contact = {
  eyebrow: "Request a Quote",
  heading: "Tell us what you need.",
  body:
    "Send your requirements and we will come back with scope, pricing, and a certificate of insurance made out to your building.",
  reassurance: "We respond same business day.",
  submitLabel: "Send Request",
  /** Proof placed beside the form, where vendor hesitation peaks. */
  proofLine: "$2M insured · COIs issued same-day · Serving all five boroughs",
  intents: [
    {
      value: "quote",
      label: "Request a quote",
      body: "You have a specific job or building that needs pricing.",
    },
    {
      value: "assessment",
      label: "Book an assessment",
      body: "You want the lines inspected and documented before deciding.",
    },
    {
      value: "general",
      label: "General inquiry",
      body: "Vendor onboarding, insurance requirements, or anything else.",
    },
  ],
} as const;

export type IntentValue = (typeof contact.intents)[number]["value"];

export const thankYou = {
  heading: "Request received.",
  body:
    "We have your details and will respond same business day. If it is urgent, call and ask for the service desk.",
} as const;

export const footer = {
  /** @pending unverified compliance claims */
  complianceLine: "Licensed & Fully Insured · $2M General Liability · COI Same-Day",
  blurb:
    "Sewer and drain contracting for New York City buildings — co-ops, condos, and managed residential portfolios.",
} as const;

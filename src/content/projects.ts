/**
 * /projects — the renovation portfolio.
 *
 * Every word, project, caption, alt text and link label below is copied
 * from the client's previous portfolio page (sacred-innovations.com/portfolio,
 * captured 10 Dec 2026), in the same order. Line breaks the old page set with
 * <br> are kept as `lead` / `tail` pairs; its "↗" link glyphs are drawn as an
 * icon beside the label instead of being part of it.
 *
 * Photographs and video posters are the client's own, downloaded from that
 * page into /public/images/projects (WebP, longest side ≤ 2400px).
 */

export type Img = { src: string; alt: string; width: number; height: number };
export type Phase = "before" | "progress" | "after";
export type Heading = { lead: string; tail: string };
export type Cta = { label: string; href: string; external?: boolean };

const img = (name: string, alt: string, width: number, height: number): Img => ({
  src: `/images/projects/${name}.webp`,
  alt,
  width,
  height,
});

/**
 * Pages the old site linked to that the new site does not have yet. They
 * point at the original pages until each one is rebuilt here; change the
 * path in this one place and every link follows.
 */
const LEGACY = "https://sacred-innovations.com";
export const legacyLinks = {
  bedford: `${LEGACY}/portfolio/bedford-rehabilitation/`,
  meadowside: `${LEGACY}/portfolio/meadowside-rehabilitation/`,
  garden: `${LEGACY}/portfolio/conroe-terraced-garden/`,
  accessibility: `${LEGACY}/services/accessibility-home-modifications/`,
  deck: `${LEGACY}/case-study-wrap-around-deck-design-execution/`,
  medical: `${LEGACY}/case-study-operating-medical-facility-construction-coordination/`,
  grocery: `${LEGACY}/case-study-overnight-grocery-store-plumbing-retrofit/`,
} as const;

/**
 * The walkthrough films are still served from the old site's media library
 * (its server refuses direct downloads), streamed only once a visitor
 * presses play. Self-host them before that site is retired.
 */
const MEDIA = `${LEGACY}/wp-content/uploads/2026/09`;

const HOMESTRETCH: Cta = {
  label: "Our partner: HOMEstretch Greater North Houston",
  href: "https://www.home-stretch.com/locations/tx/greater-northhouston/",
  external: true,
};

export const hero = {
  topic: "Renovation portfolio & case studies",
  title: { lead: "Good work.", tail: "A story behind it." },
  lede: "The finish gets the attention. The thinking behind it deserves a closer look. Explore how scope, materials, timing, and the conditions on site shape the work.",
  /**
   * The Executive Alcove's finished photo, cropped to 16:10 for the hero.
   * A file of its own, not the gallery's copy: Next.js tracks images by URL,
   * and a lazy gallery copy of the same file would be mistaken for the
   * hero when it checks the page's largest paint.
   */
  image: img(
    "command-center-hero",
    "Custom white office cabinetry, a wraparound desktop, blue walls, and gold library lights",
    1800,
    1125,
  ),
} as const;

export const pathways = {
  eyebrow: "Full-home transformations",
  heading: { lead: "See the potential.", tail: "Then see the work." },
  items: [
    {
      image: img("bedford-after-living", "Completed Bedford living room", 1800, 1350),
      title: "Bedford. Brought back.",
      body: "Explore the before photographs and completed walkthrough of a full-home rehabilitation for an investor's rental property.",
      cta: { label: "Explore Bedford", href: legacyLinks.bedford },
    },
    {
      image: img("meadowside-arches-living", "Meadowside living room with custom arches and dark trim", 1800, 1350),
      title: "Meadowside. Reimagined.",
      body: "A reshaped floor plan, custom arches, smart access, and a new outdoor experience at an older Garland property.",
      cta: { label: "Explore Meadowside", href: legacyLinks.meadowside },
    },
  ],
} as const;

export const garden = {
  image: img(
    "conroe-garden-final-wall",
    "Completed timber retaining wall, gravel drainage edge, and cedar privacy fence at the Conroe garden",
    1350,
    1800,
  ),
  eyebrow: "Our work · Conroe, Texas",
  heading: { lead: "A backyard.", tail: "On another level." },
  paragraphs: [
    "A failing fence and a steep change in elevation became the starting point for a bi-level garden. A 50-foot timber retaining wall, custom wooden steps, and cedar fencing give the space structure—and room for its next chapter.",
    "Explore the original condition, the crew in action, and the completed construction. Then picture the homeowners' future planting vision.",
  ],
  cta: { label: "Explore the garden transformation", href: legacyLinks.garden },
} as const;

export type GalleryPhoto = Img & { phase: Phase; title: string };

export type Film = {
  src: string;
  poster: Img;
  label: string;
  duration?: string;
  /** Shown by browsers that cannot play the film (defaults to a link to it). */
  fallback?: string;
};

export type FeaturedProject = {
  id: string;
  /** Label in the "Explore the details" jump links. */
  short: string;
  eyebrow: string;
  topic: string;
  headline: string;
  paragraphs: readonly string[];
  cta: Cta;
  /** Most photographs portrait: the stage gets a taller frame on phones. */
  portrait?: boolean;
  photos: readonly GalleryPhoto[];
  detail?: {
    eyebrow: string;
    title: string;
    body: string;
    film: Film;
  };
};

export const jumpLabel = "Explore the details";

export const featured: readonly FeaturedProject[] = [
  {
    id: "command-center",
    short: "Executive Alcove",
    eyebrow: "Custom home office · The Woodlands",
    topic: "The Executive Alcove",
    headline: "A vision. Built to work.",
    paragraphs: [
      "This custom home office was designed with presence, practical storage, and a place for every part of the working day. Sacred Innovations brought the concept to life with custom built-ins and a complete room refresh.",
      "White cabinetry and a wraparound desktop meet deep blue walls and gold library-style lighting. Concealed pull-out shelves keep the printer close at hand, while recessed AC and USB power ports put connections right where they are needed.",
      "We fabricated and installed the cabinetry, removed the chair rail, repainted the room, rewired for the library lights, and replaced the original chandelier with the drum-style ceiling fixture shown here.",
    ],
    cta: { label: "Explore Sacred Innovations services", href: "/services" },
    photos: [
      {
        ...img("command-center-finished", "Custom white office cabinetry, a wraparound desktop, blue walls, and gold library lights", 1800, 1350),
        phase: "after",
        title: "The Executive Alcove, finished",
      },
      {
        ...img("command-center-wide", "Wide view of the completed custom home office", 1600, 1200),
        phase: "after",
        title: "A workspace with room to think",
      },
      {
        ...img("command-center-details", "Built-in shelving, cabinetry, and coordinated gold lighting", 1600, 1200),
        phase: "after",
        title: "Every detail earns its place",
      },
      {
        ...img("command-center-in-progress", "Unfinished custom cabinetry during fabrication and installation", 1600, 1200),
        phase: "progress",
        title: "The cabinetry takes shape",
      },
    ],
    detail: {
      eyebrow: "A small detail. A better working day.",
      title: "The printer, tucked away.",
      body: "A concealed shelf slides out when needed and disappears behind the cabinet front when the work is done. Press play to see the mechanism in motion.",
      film: {
        src: `${MEDIA}/sacred-command-center-hidden-printer.mp4`,
        poster: img("command-center-printer-poster", "", 540, 960),
        label: "Demonstration of the Executive Alcove pull-out printer shelf with an instrumental soundtrack",
        fallback: "Your browser does not support embedded video.",
      },
    },
  },
  {
    id: "onyx-shower",
    short: "Statement Shower",
    eyebrow: "Tub-to-shower conversion & whole-home re-pipe · The Woodlands",
    topic: "The Statement Shower",
    headline: "A little drama. Down to the grout.",
    paragraphs: [
      "A dated jetted tub gave way to a dramatic walk-in shower with richly textured dark tile, warm gold accents, a built-in bench, and a recessed niche. Glitter-infused grout catches the light between the tiles, giving the space a detail worth looking at twice.",
      "The transformation also included a whole-house re-pipe and an overhead bathroom heater installed to add warmth and help reduce the chill from bathroom drafts during a hot shower. The visible finish is only one part of the story; the work behind the walls—and above the ceiling—mattered just as much.",
    ],
    cta: { label: "Explore bathroom remodeling", href: "/bathroom-remodeling-worldwide" },
    portrait: true,
    photos: [
      {
        ...img("onyx-shower-finished", "Dark tiled walk-in shower with warm gold fixtures, a built-in bench, and a recessed niche", 1350, 1800),
        phase: "after",
        title: "The Statement Shower, revealed",
      },
      {
        ...img("onyx-shower-before", "White jetted tub and older tiled surround before the shower conversion", 1200, 1600),
        phase: "before",
        title: "The original tub area",
      },
      {
        ...img("onyx-shower-niche", "Recessed storage niche and textured dark tile", 1200, 1600),
        phase: "after",
        title: "A niche with presence",
      },
      {
        ...img("onyx-shower-ceiling", "Upper shower tile and ceiling details", 1050, 1400),
        phase: "after",
        title: "Details overhead",
      },
      {
        ...img("onyx-shower-nightlight", "The finished shower in softer lighting", 1050, 1400),
        phase: "after",
        title: "A different mood in the light",
      },
    ],
  },
  {
    id: "stone-kitchen",
    short: "Stone Kitchen",
    eyebrow: "Kitchen accent stonework",
    topic: "The Wraparound Stone Kitchen",
    headline: "Texture that turns the corner.",
    paragraphs: [
      "An accent wall does not have to stop at one wall. Here, a wraparound faux-stone installation gives the kitchen a continuous layer of texture, carrying the eye around windows, corners, and the existing cabinetry.",
      "The warm, pale stone creates a striking counterpoint to the darker wood finishes. These views show the installed stonework as the space approaches its final cleanup.",
    ],
    cta: { label: "Explore kitchen remodeling", href: "/kitchen-remodeling-usa" },
    photos: [
      {
        ...img("stone-kitchen-range", "Pale faux-stone kitchen walls around the existing cabinetry and range area", 1800, 1350),
        phase: "after",
        title: "The wraparound stone installation",
      },
      {
        ...img("stone-kitchen-window-wall", "Faux-stone wall surrounding the kitchen windows and sink", 1800, 1350),
        phase: "after",
        title: "Texture across the window wall",
      },
    ],
  },
  {
    id: "open-access-bath",
    short: "Dual-Zone Wet Room",
    eyebrow: "Curbless wet-room renovation designed around limited mobility",
    topic: "The Dual-Zone Wet Room",
    headline: "Room to move. Support within reach.",
    paragraphs: [
      "This bathroom began with a tub and a separate enclosed shower. We removed and reconfigured that layout to create a larger, open wet area with a curbless entrance, a new tub, and grab bars throughout.",
      "The layout and support points were chosen around the homeowner’s mobility needs. Handheld showers, a wide entry, and carefully placed grab bars make the way the room is used central to its design.",
      "Follow the original layout through tile installation to the open wet area during finishing.",
    ],
    cta: { label: "Explore accessibility modifications", href: legacyLinks.accessibility },
    photos: [
      {
        ...img("open-access-bath", "Curbless wet area with a new tub, handheld showers, and grab bars throughout", 1688, 1801),
        phase: "progress",
        title: "The open wet area during finishing",
      },
      {
        ...img("open-access-bath-before", "Original bathroom with a separate tub and enclosed shower", 1200, 900),
        phase: "before",
        title: "The original divided layout",
      },
      {
        ...img("open-access-bath-tile-installation", "Tile installation during the accessible bathroom renovation", 1200, 900),
        phase: "progress",
        title: "The new room takes shape",
      },
    ],
  },
];

export type Walkthrough = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  note: string;
  cta?: Cta;
  film: Film;
};

export const films: {
  eyebrow: string;
  heading: string;
  meta: string;
  items: readonly Walkthrough[];
} = {
  eyebrow: "Sacred Innovations · In motion",
  heading: "Step inside the work.",
  meta: "Press play · Sound on",
  items: [
    {
      id: "alden-bridge",
      eyebrow: "Pre-sale preparation · The Woodlands",
      title: "Alden Bridge. Ready for its next chapter.",
      body: "The local HOMEstretch team developed the vision for this Alden Bridge home. We helped bring it to life with careful preparation and craftsmanship, creating a polished finish ready to welcome prospective buyers.",
      note: "The home is shown staged for prospective buyers.",
      cta: HOMESTRETCH,
      film: {
        src: `${MEDIA}/sacred-alden-scored.mp4`,
        poster: img("alden-bridge-presale-walkthrough-poster", "", 1600, 899),
        label: "Alden Bridge. Ready for its next chapter.",
        duration: "1:05",
      },
    },
    {
      id: "bryan",
      eyebrow: "Pre-sale preparation · HOMEstretch partnership",
      title: "Bryan. A full-home pre-sale transformation.",
      body: "A homeowner preparing to sell needed more than a cosmetic refresh. HOMEstretch brought Sacred Innovations in as a construction partner for a full-home renovation designed to help the property show at its best before listing. This jobsite walkthrough captures the transformation in progress.",
      note: "Pre-sale renovation in progress, with an instrumental soundtrack.",
      cta: HOMESTRETCH,
      film: {
        src: `${MEDIA}/sacred-bryan-scored.mp4`,
        poster: img("bryan-renovation-in-progress-poster", "", 899, 1600),
        label: "Bryan. A full-home pre-sale transformation.",
        duration: "1:52",
      },
    },
    {
      id: "bedford",
      eyebrow: "Full-home rehabilitation · Investor rental",
      title: "Bedford. A full-home resurrection.",
      body: "A real estate investor saw the potential. Sacred Innovations carried out the full-home rehabilitation, preparing the Bedford property for its next chapter as a rental home. Walk from the driveway, through the opening garage door, and into the finished rooms.",
      note: "Completed project walkthrough.",
      cta: { label: "Explore the before-and-after gallery", href: legacyLinks.bedford },
      film: {
        src: `${MEDIA}/sacred-bedford-scored.mp4`,
        poster: img("bedford-completed-walkthrough-poster", "", 899, 1600),
        label: "Bedford. A full-home resurrection.",
        duration: "2:54",
      },
    },
    {
      id: "condo",
      eyebrow: "Condominium · Pergo flooring",
      title: "Warm wood tones. A whole new flow.",
      body: "New wood-look Pergo flooring throughout gave this condominium a fresh foundation. Follow the finished floors from room to room and see how one considered material choice brings the spaces together.",
      note: "Completed flooring project.",
      film: {
        src: `${MEDIA}/sacred-condo-scored.mp4`,
        poster: img("condo-pergo-flooring-walkthrough-poster", "", 1600, 899),
        label: "Warm wood tones. A whole new flow.",
        duration: "0:35",
      },
    },
  ],
};

export type DrawingId = "deck" | "medical" | "grocery";

export const caseStudies: readonly {
  drawing: DrawingId;
  drawingLabel: string;
  title: string;
  body: string;
  cta: Cta;
}[] = [
  {
    drawing: "deck",
    drawingLabel: "Deck geometry — conceptual architectural illustration",
    title: "Built for gathering.",
    body: "A 1,200+ square-foot freestanding wrap-around deck with rolled-edge pressure-treated decking, 125 linear feet of wood-framed welded-wire railing, metal stair handrails, and plumbing planned around everyday access and a future pool.",
    cta: { label: "Read the project story", href: legacyLinks.deck },
  },
  {
    drawing: "medical",
    drawingLabel: "Conceptual floor plan and coordination study",
    title: "Work around the working day.",
    body: "Inside an operating medical facility, access, existing utilities, and coordination shape the construction plan. Read how those constraints were approached.",
    cta: { label: "Read the project story", href: legacyLinks.medical },
  },
  {
    drawing: "grocery",
    drawingLabel: "Conceptual routing and project sequence",
    title: "Ready before the doors open.",
    body: "An overnight grocery-store plumbing retrofit: a planned water shutdown, approximately 500 feet of routing, and a fixed reopening deadline.",
    cta: { label: "Read the project story", href: legacyLinks.grocery },
  },
];

export const approach = {
  eyebrow: "Your project deserves its own approach",
  heading: { lead: "Different spaces.", tail: "The same care." },
  paragraphs: [
    "A home renovation asks one set of questions. Work inside an active business asks another. We consider the people who use the space, the conditions already there, and the work required to bring your plans together.",
    "From a focused improvement to a coordinated build-out, the details should make sense for your project.",
  ],
  cta: { label: "Explore our services", href: "/services" },
} as const;

export const closing = {
  eyebrow: "Make your space, Sacred.",
  heading: { lead: "Let's make", tail: "your next chapter." },
  body: "Tell us what you have in mind, what matters to you, and where you would like the project to take you.",
  cta: { label: "Talk about your project", href: "/contact#estimate" },
} as const;

export const meta = {
  title: "Renovation Projects & Case Studies — Sacred Innovations",
  description: hero.lede,
} as const;

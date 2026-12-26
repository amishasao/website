// To add a case study: add an entry here, then copy
// src/app/work/_template/page.tsx to src/app/work/<slug>/page.tsx.
// The homepage tile, /work page and "Next" links pick it up automatically.

export type CaseStudyTile = {
  // Text band under the cover image
  band: string;
  ink: string;
  roleChip: { bg: string; ink: string };
  highlightChip: { bg: string; ink: string };
  // Heading style for the tile title; defaults to the site's heading font
  font?: "heading" | "instrument" | "lilita" | "advent";
};

export type CaseStudy = {
  slug: string;
  // Short name for the homepage tile, e.g. "Inner Hues"
  name: string;
  title: string;
  summary: string;
  dates: string;
  // Cover image: used on the tile and for link previews
  image: string;
  // Link in the footer: a deck, prototype or repo. Leave it out to hide the link.
  deck?: string;
  // Footer text for that link; defaults to the original presentation
  deckLabel?: string;
  // One line about the product itself, for the homepage tile
  tagline: string;
  role: string;
  // Full outcome for the case study header; highlight is the short chip version
  outcome: string;
  highlight: string;
  // Optional tile colors, borrowed from the project's own deck
  tile?: CaseStudyTile;
};

// Sage band with plum and coral chips, from the Design Portfolio palette
export const DEFAULT_TILE: CaseStudyTile = {
  band: "#f4f5e7",
  ink: "#2d2a31",
  roleChip: { bg: "#2d2a31", ink: "#faf6ec" },
  highlightChip: { bg: "#c94f37", ink: "#ffffff" },
  font: "heading",
};

// Order matches the tiles on the homepage
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "blank-slate",
    name: "Blank Slate",
    title: "Blank Slate: Connecting Small Food Businesses with Student Designers",
    summary:
      "A semester-long HCI project at Georgia Tech, taking a two-sided design marketplace from interviews and task analysis to a tested high-fidelity prototype.",
    dates: "Fall 2026",
    image: "/case-studies/blank-slate/cover.jpg",
    deck: "https://www.figma.com/design/vHIGfpAnUepC43XXKuKSy7/Prototypes?node-id=204-566",
    tagline: "Matching small food businesses with student designers.",
    role: "UX designer & researcher",
    outcome:
      "Research with 6 interviews and 10 surveys led to a high-fidelity prototype, tested with 3 participants and revised around their feedback.",
    highlight: "6 interviews · 10 surveys · 3 tests",
    // Periwinkle from the Blank Slate deck
    tile: {
      band: "#eef0ff",
      ink: "#16162a",
      roleChip: { bg: "#16162a", ink: "#f4f4fd" },
      highlightChip: { bg: "#5b5fe9", ink: "#ffffff" },
    },
  },
  {
    slug: "hackgt-13",
    name: "HackGT 13 Website",
    title: "HackGT 13: Designing a Seaside Market Website",
    summary:
      "Taking the HackGT 13 website from information architecture to a high-fidelity seaside market design, and then into code.",
    dates: "2026",
    image: "/case-studies/hackgt13/hero.jpg",
    deck: "https://www.figma.com/deck/GyR0cH0kPIuDZaXX7ETj7d/HackGT-13-Website-Project?node-id=13-447",
    tagline:
      "A seaside-market site for Georgia Tech's largest hackathon, from information architecture to React.",
    role: "Design Engineer",
    outcome:
      "Launched at hack.gt and drew thousands of applicants for a 1,500+ hacker event.",
    highlight: "Thousands of applicants",
    tile: {
      band: "#efcfa8",
      ink: "#5a2e14",
      roleChip: { bg: "#8a4b24", ink: "#fff3e4" },
      highlightChip: { bg: "#2f6f86", ink: "#ffffff" },
    },
  },
  {
    slug: "job-scam-detection",
    name: "Fraudulent Job Detection",
    title: "Fraudulent Job Detection: When the Best Model Stops Being the Best",
    summary:
      "A machine learning project at Georgia Tech on spotting fake job postings from their wording and metadata, and on what changed when we scored our models on postings they had never seen.",
    dates: "Fall 2026",
    image: "/case-studies/job-scam-detection/cover.jpg",
    // TODO: once the repo is open source, add
    //   deck: "<GitHub URL>",
    //   deckLabel: "View the code on GitHub",
    tagline: "Teaching a model to flag fake job postings, and testing whether it holds up.",
    role: "Data pipeline & ML modeling",
    outcome:
      "On 3,511 unseen postings, our best model caught 121 of 172 scams with 21 false alarms. Average precision was 0.847 and F1 was 0.771, just short of our goals of 0.85 and 0.80.",
    highlight: "85% precision · 70% recall",
    // Gold and coral from the site palette, under a plum dot-field cover
    tile: {
      band: "#f3e3bd",
      ink: "#2d2a31",
      roleChip: { bg: "#2d2a31", ink: "#faf6ec" },
      highlightChip: { bg: "#c94f37", ink: "#ffffff" },
    },
  },
  {
    slug: "copycat",
    name: "CopyCat",
    title: "Modernizing CopyCat: Accessible ASL Learning Game Onboarding",
    summary:
      "A Mobile & Ubiquitous Computing project at Georgia Tech, taking ASL-first onboarding from wireframes to a working Unity build, so young Deaf children can set up a camera-based sign language game without relying on text.",
    dates: "Fall 2026",
    image: "/case-studies/copycat/cover.jpg",
    deck: "https://www.figma.com/proto/oqFUaUefQaJLs84WJWW74S/Onboarding-Figma-Prototype?node-id=22-3291&viewport=705%2C175%2C0.21&t=mYIj1lJGS3507Dug-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=22%3A3291&page-id=0%3A1",
    deckLabel: "Try the Figma prototype",
    tagline: "ASL-first onboarding for a sign language learning game for kids 5-10.",
    role: "Mid-fi UI & usability testing",
    outcome:
      "Took the onboarding from a Figma prototype to a working Unity build with live face, hand and body tracking. 4/4 participants completed the Figma onboarding (average SUS score of 75.6, against a benchmark of 68), and Unity testers completed 23 of 24 tracking tasks.",
    highlight: "SUS 75.6 · Built in Unity",
    // Cream, navy and teal from the CopyCat deck
    tile: {
      band: "#fff6e3",
      ink: "#02283a",
      roleChip: { bg: "#02283a", ink: "#fff6e3" },
      highlightChip: { bg: "#68b8b4", ink: "#02283a" },
      font: "lilita",
    },
  },
  {
    slug: "attune",
    name: "ATTUNE",
    title: "ATTUNE: A Sixth Sense for Conversation",
    summary:
      "Designing a real-time conversational awareness app inspired by nunchi, the Korean art of reading the room, at FigBuild 2026.",
    dates: "March 2026",
    image: "/case-studies/attune/cover.jpg",
    deck: "https://www.figma.com/design/ZCfR7YM7K8049JRZOArAqJ/Nunchi-Prototype?node-id=56-426",
    tagline: "Reading the room, in real time",
    role: "User researcher & product designer",
    outcome:
      "Presented at FigBuild 2026. Feedback from the popular vote now shapes my newer projects.",
    highlight: "FigBuild 2026",
    // ATTUNE has its own hand-built tile in work-bento.tsx
  },
  {
    slug: "inner-hues",
    name: "Inner Hues",
    title: "Inner Hues: Making Art a Judgment-Free Form of Self-Care",
    summary:
      "A user research and prototyping case study from the Bits of Good Design Bootcamp, exploring how to lower the barriers that stop people from making art.",
    dates: "Jan 2026 - Apr 2026",
    image: "/case-studies/inner-hues/cover.jpg",
    deck: "https://www.figma.com/deck/HMI3kdMZ9WiTGYcFp7GaxW",
    tagline:
      "A judgment-free digital art space that makes creative self-care feel approachable.",
    role: "User researcher & product designer",
    outcome:
      "Research with 15 survey responses and 4 interviews led to 3 usability-driven iterations, presented as a live demo at the Bits of Good bootcamp.",
    highlight: "15 surveys · 4 interviews · 3 tested iterations",
    tile: {
      band: "#f3f1e6",
      ink: "#2d2a31",
      roleChip: { bg: "#2d2a31", ink: "#faf6ec" },
      highlightChip: { bg: "#c94f37", ink: "#ffffff" },
      font: "instrument",
    },
  },
  {
    slug: "lot-recommender",
    name: "Level of Theory Recommender",
    title: "Level of Theory Recommender: A Science Gateway for Quantum Chemistry",
    summary:
      "My Georgia Tech undergraduate thesis project: an interactive gateway that helps chemists pick a quantum-chemistry method that fits an accuracy threshold and compute budget, built on a public benchmark of 3,816 molecule pairs.",
    dates: "Spring - Fall 2026",
    image: "/case-studies/lot-recommender/cover.jpg",
    // TODO: once the gateway is on GitHub Pages, add
    //   deck: "<GitHub Pages URL>",
    //   deckLabel: "Try the gateway",
    tagline: "Choosing a quantum-chemistry method by accuracy and cost, with every number labeled.",
    role: "Researcher & gateway developer",
    outcome:
      "A gateway that recommends one of 78 methods for a given error limit and time budget, and explains why. On new chemistry, a search that started from the other benchmarks picked a method that was truly accurate enough in 81% of runs, against 46% for testing the cheapest methods first.",
    highlight: "78 methods · 3,816 molecule pairs",
    // Navy, ice blue and cyan from the Level of Theory Recommender deck
    tile: {
      band: "#1a2847",
      ink: "#e6edf7",
      roleChip: { bg: "#e6edf7", ink: "#1a2847" },
      highlightChip: { bg: "#7fe3f5", ink: "#0e182e" },
      font: "advent",
    },
  },
];

export function getCaseStudy(slug: string) {
  const study = CASE_STUDIES.find((s) => s.slug === slug);
  if (!study) {
    throw new Error(
      `No case study with slug "${slug}". Add it to CASE_STUDIES in src/data/case-studies.ts.`
    );
  }
  return study;
}

export function caseStudyHref(slug: string) {
  return `/work/${slug}`;
}

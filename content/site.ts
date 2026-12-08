// ─────────────────────────────────────────────────────────────────────────────
// SITE SETTINGS — the main file to edit. See docs/ADMIN-GUIDE.md.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  // REVIEW MODE
  // true  → items still awaiting confirmation are shown with an amber
  //         "[CONFIRM BEFORE PUBLISHING]" tag, and a review banner appears.
  // false → those items are hidden. Set to false before sharing the site.
  reviewMode: true,

  name: "AgriSentry",
  legalName: "AgriSentry (Pty) Ltd",
  tagline: "Better farm decisions today. Credibility to grow tomorrow.",
  description:
    "AgriSentry is a Cape Town AgriTech company building affordable, modular farm monitoring for smallholder and emerging farmers: practical guidance from field conditions, and a digital farm record that grows over time.",

  // Fallback address used for canonical links and sitemap when building
  // locally. On GitHub the workflow supplies the real address automatically.
  url: "https://phemel01.github.io/agrisentry-website",

  location: { city: "Cape Town", region: "Western Cape", country: "South Africa" },
  sector: "AgriTech",

  // Company registration (team-supplied). Keep the CIPC certificate on file.
  registeredYear: 2026,

  // Founding year: LinkedIn says 2024, registration was 2026. Confirm which
  // to publish, then set foundedYear and foundedConfirmed: true.
  foundedYear: 2024,
  foundedConfirmed: false,

  linkedin: "https://za.linkedin.com/company/agrisentry",

  // Public email addresses. Leave empty until the address is set up and
  // tested. (The pitch deck's "agrisenrty@gmail.com" looks misspelled.)
  emails: {
    general: "", // e.g. hello@agrisentry.co.za
    partnerships: "", // e.g. partnerships@agrisentry.co.za
    media: "", // e.g. media@agrisentry.co.za
  },
  phone: "",

  // FORMS — paste your Formspree endpoint, e.g. "https://formspree.io/f/abcdwxyz".
  // Until this is set, forms explain that online enquiries are not switched on.
  formEndpoint: "",

  // Technology readiness wording. Only shown once confirmed for publication.
  trl: { text: "approximately TRL 5–6", confirmed: false },

  // Customer discovery count. Only shown once re-confirmed.
  customerEngagements: {
    text: "15 early customer engagements, including interviews and surveys",
    confirmed: false,
  },

  // Optional hero photograph (put the file in public/images/).
  // Must be approved, show no device internals, and have consent from anyone shown.
  heroImage: null as null | { src: string; alt: string },

  // Optional official logo (put the file in public/brand/). Until set, a
  // typeset wordmark is used.
  logo: null as null | { src: string; alt: string },

  // Shown on the Journey and Awards pages. Update whenever you change them.
  lastUpdated: "2026-12-08",
};

export type Site = typeof site;

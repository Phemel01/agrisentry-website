// AWARDS AND RECOGNITION
// status: "verified" → shown on the live site.
//         "pending"  → shown only in review mode, with a confirmation tag.
// Every verified entry needs at least one source link from the organiser or a university.

export type SourceLink = { label: string; url: string };

export type Award = {
  id: string;
  name: string;
  year: string;
  result: string;
  organiser: string;
  significance: string;
  details?: string[];
  sources: SourceLink[];
  status: "verified" | "pending";
  pendingNote?: string;
  // Only add a photo if AgriSentry holds the rights to it.
  image?: { src: string; alt: string };
};

export const awards: Award[] = [
  {
    id: "tcs-sustainathon-2025",
    name: "TCS Sustainathon South Africa 2025",
    year: "2025",
    result: "Winner of the R30,000 grand prize",
    organiser: "Tata Consultancy Services (TCS) South Africa",
    significance:
      "First place in a national student innovation competition on sustainable agriculture and food security, for an affordable crop-monitoring concept built for small-scale farmers.",
    details: [
      "Team (as named by TCS): Phemelo Maile, Mnelisi Mabuza and Mohlomi Mahlomola.",
      "Chosen from ten finalist teams at the grand finale, held at Wits University in September 2025.",
    ],
    sources: [
      {
        label: "TCS announcement",
        url: "https://www.tcs.com/who-we-are/worldwide/mea/article/tcs-sustainathon-south-africa-2025",
      },
      { label: "UCT coverage", url: "https://ebe.uct.ac.za/node/578848" },
    ],
    status: "verified",
  },
  {
    id: "edhe-innovarsity-2026",
    name: "EDHE Absa Entrepreneurship InnoVarsity 2026",
    year: "2026",
    result: "Selected to represent UCT at the Western Cape regional round (Existing Business: Tech)",
    organiser:
      "Entrepreneurship Development in Higher Education (EDHE), a programme of Universities South Africa",
    significance:
      "Chosen in UCT's internal round as one of two ventures to represent the university in the tech category of South Africa's national student entrepreneurship competition.",
    details: [
      "The UCT source lists the venture as “AgreSentry”, a spelling variant of AgriSentry.",
    ],
    sources: [
      {
        label: "UCT News",
        url: "https://www.news.uct.ac.za/article/-2026-07-02-eight-students-progress-to-regional-entrepreneurship-innovarsity-competition-round",
      },
      { label: "UCT Careers Service", url: "https://careers.uct.ac.za/node/633880" },
    ],
    status: "verified",
  },
  {
    id: "hult-prize-uct",
    name: "Hult Prize UCT OnCampus Finals",
    year: "2026",
    result: "1st runner-up",
    organiser: "Hult Prize Foundation (Cape Town / UCT OnCampus programme)",
    significance:
      "Recognised at UCT's campus round of the Hult Prize, a global student competition for social-impact ventures.",
    sources: [],
    status: "pending",
    pendingNote: "Add the year and a link to the official Hult Prize or UCT post, then set status to \"verified\".",
  },
  {
    id: "ieee-r8-ieeeduino",
    name: "IEEE Region 8 IEEEDuino, Poland",
    year: "—",
    result: "Result to be confirmed",
    organiser: "IEEE Region 8",
    significance: "Description to be supplied with the official result.",
    sources: [],
    status: "pending",
    pendingNote:
      "Needs the certificate, official result, category, date, correct spelling and event URL before it can be shown.",
  },
];

// NEWS AND MEDIA
// kind: "press"  → coverage by another publisher (must link to the original).
//       "update" → AgriSentry's own news.
// status: "verified" → live; "pending" → review mode only.

export type PressItem = {
  id: string;
  kind: "press" | "update";
  title: string;
  publisher: string;
  date: string; // ISO date, used for sorting
  displayDate: string;
  summary: string;
  url?: string;
  status: "verified" | "pending";
  pendingNote?: string;
};

export const press: PressItem[] = [
  {
    id: "uct-innovarsity-2026",
    kind: "press",
    title: "Eight students progress to regional Entrepreneurship Innovarsity competition round",
    publisher: "UCT News",
    date: "2026-07-02",
    displayDate: "2 July 2026",
    summary:
      "UCT names Phemelo Maile and AgriSentry (listed as “AgreSentry”) among the ventures going through to the regional round, in the existing business tech category.",
    url: "https://www.news.uct.ac.za/article/-2026-07-02-eight-students-progress-to-regional-entrepreneurship-innovarsity-competition-round",
    status: "verified",
  },
  {
    id: "uct-ebe-sustainathon",
    kind: "press",
    title: "UCT students tackle food insecurity with groundbreaking tech solutions",
    publisher: "UCT Faculty of Engineering & the Built Environment",
    date: "2025-10-31",
    displayDate: "31 October 2025",
    summary:
      "UCT's account of the Sustainathon win, and of how AgriSentry's low-cost sensors are meant to help small-scale farmers decide when to water and build a record of farm performance.",
    url: "https://ebe.uct.ac.za/node/578848",
    status: "verified",
  },
  {
    id: "daily-maverick-sustainathon",
    kind: "press",
    title: "SA students tackle food insecurity with groundbreaking tech solutions",
    publisher: "Daily Maverick",
    date: "2025-09-23",
    displayDate: "23 September 2025",
    summary:
      "Coverage of the TCS Sustainathon finale, where the UCT team took first prize with AgriSentry.",
    url: "https://www.dailymaverick.co.za/article/2025-09-23-sa-students-tackle-food-insecurity-with-groundbreaking-tech-solutions/",
    status: "verified",
  },
  {
    id: "tcs-sustainathon-2025",
    kind: "press",
    title: "TCS Sustainathon South Africa 2025",
    publisher: "Tata Consultancy Services",
    date: "2025-09-08",
    displayDate: "September 2025",
    summary:
      "The organiser's announcement of the 2025 results, naming the UCT team behind AgriSentry as winners of the R30,000 grand prize.",
    url: "https://www.tcs.com/who-we-are/worldwide/mea/article/tcs-sustainathon-south-africa-2025",
    status: "verified",
  },
  {
    id: "uct-sdg-zero-hunger",
    kind: "press",
    title: "UCT and the UN SDGs: Goal 2, Zero Hunger",
    publisher: "University of Cape Town",
    date: "2025-10-01",
    displayDate: "2025",
    summary:
      "UCT cites AgriSentry as an example of student work towards food security and accessible precision agriculture.",
    url: "https://mig-ebe.uct.ac.za/research-innovation-uct-and-un-sdgs/goal-2-zero-hunger/2-5-1",
    status: "verified",
  },
  {
    id: "hult-uct",
    kind: "press",
    title: "Hult Prize UCT OnCampus Finals",
    publisher: "Hult Prize Foundation",
    date: "2026-03-01",
    displayDate: "2026",
    summary: "Recognition as 1st runner-up at the UCT campus round.",
    status: "pending",
    pendingNote: "Add the official post's link and date.",
  },
  {
    id: "update-pilot-prep",
    kind: "update",
    title: "Pilot testing has started",
    publisher: "AgriSentry",
    date: "2026-12-08",
    displayDate: "December 2026",
    summary:
      "Our first field nodes are installed at our pilot site, in beds, planters and pots. We are now looking for more farms and partner organisations to join the pilot through our Partner page.",
    status: "verified",
  },
];

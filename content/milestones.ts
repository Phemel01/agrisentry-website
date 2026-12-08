// JOURNEY / TRACTION
// stage:  "achieved" | "in-progress" | "next"
// status: "verified" → shown on the live site; "pending" → review mode only.
// Never list a target, estimate or planned feature as "achieved".

import type { SourceLink } from "./awards";

export type Milestone = {
  id: string;
  date: string;
  title: string;
  detail?: string;
  stage: "achieved" | "in-progress" | "next";
  status: "verified" | "pending";
  showOnHome?: boolean;
  sources?: SourceLink[];
  pendingNote?: string;
};

export const milestones: Milestone[] = [
  {
    id: "tcs-win",
    date: "September 2025",
    title: "Won the TCS Sustainathon South Africa 2025 grand prize of R30,000",
    detail: "National recognition for an affordable crop-monitoring concept for small-scale farmers.",
    stage: "achieved",
    status: "verified",
    showOnHome: true,
    sources: [
      {
        label: "TCS",
        url: "https://www.tcs.com/who-we-are/worldwide/mea/article/tcs-sustainathon-south-africa-2025",
      },
    ],
  },
  {
    id: "prototype",
    date: "2025",
    title: "Working concept and prototype development advanced",
    detail: "Field monitoring nodes and guidance platform built to working-prototype stage.",
    stage: "achieved",
    status: "verified",
    showOnHome: true,
  },
  {
    id: "registered",
    date: "2026",
    title: "AgriSentry (Pty) Ltd registered in South Africa",
    stage: "achieved",
    status: "verified",
    showOnHome: true,
  },
  {
    id: "edhe",
    date: "June 2026",
    title: "Progressed to the Western Cape regional round of the EDHE Absa Entrepreneurship InnoVarsity",
    detail: "Selected in UCT's internal round for the Existing Business: Tech category.",
    stage: "achieved",
    status: "verified",
    showOnHome: true,
    sources: [
      {
        label: "UCT News",
        url: "https://www.news.uct.ac.za/article/-2026-07-02-eight-students-progress-to-regional-entrepreneurship-innovarsity-competition-round",
      },
    ],
  },
  {
    id: "pilot-started",
    date: "2026",
    title: "Pilot testing started at our first site",
    detail: "Field nodes installed in beds, planters and pots, and tested on real crops.",
    stage: "achieved",
    status: "verified",
    showOnHome: true,
  },
  {
    id: "hult",
    date: "2026",
    title: "1st runner-up at the Hult Prize UCT OnCampus Finals",
    stage: "achieved",
    status: "pending",
    showOnHome: true,
    pendingNote: "Confirm the year and add the official source link.",
  },
  {
    id: "discovery",
    date: "2025–2026",
    title: "15 early customer engagements, including interviews and surveys",
    stage: "achieved",
    status: "pending",
    pendingNote: "Re-confirm that this number is still correct.",
  },
  {
    id: "field-validation",
    date: "Now",
    title: "Field validation",
    detail: "Measuring how the nodes and guidance perform at our first pilot site.",
    stage: "in-progress",
    status: "verified",
  },
  {
    id: "enclosure",
    date: "Now",
    title: "Enclosure refinement",
    detail: "Making field nodes durable and easy to maintain outdoors.",
    stage: "in-progress",
    status: "verified",
  },
  {
    id: "pilot-recruitment",
    date: "Now",
    title: "Pilot recruitment",
    detail: "Finding more farmers and partner organisations to join the pilot.",
    stage: "in-progress",
    status: "verified",
  },
  {
    id: "pricing",
    date: "Now",
    title: "Pricing validation",
    detail: "Working out the full cost of delivery, installation and support.",
    stage: "in-progress",
    status: "verified",
  },
  {
    id: "validation-farms",
    date: "Next",
    title: "3–5 validation farms",
    stage: "next",
    status: "verified",
  },
  {
    id: "outcome",
    date: "Next",
    title: "One measurable farmer outcome",
    stage: "next",
    status: "verified",
  },
  {
    id: "wtp",
    date: "Next",
    title: "Evidence of willingness to pay",
    stage: "next",
    status: "verified",
  },
  {
    id: "deployments",
    date: "Next",
    title: "A route toward 10–15 deployments",
    stage: "next",
    status: "verified",
  },
];

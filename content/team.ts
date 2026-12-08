// TEAM
// photo: put approved portraits in public/images/team/ (square, at least 600×600, WebP).
// confirmed: set to true once the person has approved their title, bio, photo and LinkedIn link.
// Do not mention employers or universities unless the person has approved it.

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  linkedin?: string;
  confirmed: boolean;
  note?: string;
};

export const team: TeamMember[] = [
  {
    id: "phemelo-maile",
    name: "Phemelo Maile",
    role: "Co-Founder; Product, Hardware & Technical Strategy",
    bio: "Leads AgriSentry's product direction and hardware, and sets the technical roadmap from working prototype to field validation.",
    confirmed: false,
  },
  {
    id: "nikhil-bejrajh",
    name: "Nikhil Bejrajh",
    role: "Embedded Systems & Field Deployment",
    bio: "Develops the embedded systems inside AgriSentry's field nodes and leads how they are installed and maintained on farms.",
    confirmed: false,
  },
  {
    id: "mnelisi-mabuza",
    name: "Mnelisi Mabuza",
    role: "Business & Customer Growth",
    bio: "Leads conversations with farmers, cooperatives and partners, and shapes how AgriSentry reaches the people it is built for.",
    confirmed: false,
  },
  {
    id: "mohlomi-mahlomola",
    name: "Mohlomi Mahlomola",
    role: "App & Platform Development",
    bio: "Builds the app and platform that turn field readings into guidance and farm records.",
    confirmed: false,
    note: "TCS writes “Mohlomi Mahlomola”; UCT and Daily Maverick write “Mahlomola Mohlomi”. Confirm the order to publish.",
  },
];

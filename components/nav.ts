export type NavItem = { label: string; href: string };

/** Main navigation (kept short on purpose). */
export const mainNav: NavItem[] = [
  { label: "Solution", href: "/solution/" },
  { label: "Impact", href: "/impact/" },
  { label: "Journey", href: "/journey/" },
  { label: "About", href: "/about/" },
  { label: "News", href: "/news/" },
  { label: "Contact", href: "/contact/" },
];

/** Extra pages shown in the mobile menu and footer. */
export const moreNav: NavItem[] = [
  { label: "Who we serve", href: "/who-we-serve/" },
  { label: "Awards and recognition", href: "/awards/" },
  { label: "Team", href: "/team/" },
];

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Company",
    items: [
      { label: "About", href: "/about/" },
      { label: "Team", href: "/team/" },
      { label: "Journey", href: "/journey/" },
      { label: "Awards and recognition", href: "/awards/" },
      { label: "News and media", href: "/news/" },
    ],
  },
  {
    heading: "Work with us",
    items: [
      { label: "Partner with us", href: "/partner/#organisations" },
      { label: "Join a pilot", href: "/partner/#farmers" },
      { label: "Investors and funders", href: "/partner/#investors" },
      { label: "Who we serve", href: "/who-we-serve/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    heading: "The solution",
    items: [
      { label: "How it works", href: "/solution/" },
      { label: "Impact and vision", href: "/impact/" },
      { label: "Questions", href: "/solution/#faq" },
    ],
  },
];

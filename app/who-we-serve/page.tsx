import { pageMetadata } from "@/lib/seo";
import { ButtonLink, PageHero, Section } from "@/components/ui";
import { IconBank, IconBuilding, IconFlask, IconGov, IconHandshake, IconSprout } from "@/components/Icons";

export const metadata = pageMetadata({
  title: "Who we serve: AgriTech for smallholder and emerging farmers",
  description:
    "AgriSentry is built for smallholder and emerging farmers, and for the cooperatives, NGOs, programmes, researchers and future financial partners who support them.",
  path: "/who-we-serve/",
});

const groups = [
  {
    id: "farmers",
    title: "Smallholder and emerging farmers",
    Icon: IconSprout,
    lead: "The people AgriSentry is built for. It is designed to help you:",
    points: [
      "Know when crops need water and when irrigation can wait.",
      "Spend less time checking conditions by hand.",
      "Build a record of farm activity you can show to others.",
    ],
    cta: { label: "Join a pilot", href: "/partner/#farmers" },
  },
  {
    id: "cooperatives",
    title: "Farmer cooperatives",
    Icon: IconHandshake,
    lead: "Support many members with one approach.",
    points: [
      "Offer members practical, data-informed guidance.",
      "Start with a few farms and expand as results come in.",
      "See conditions across member farms in a consistent way.",
    ],
    cta: { label: "Partner with us", href: "/partner/#organisations" },
  },
  {
    id: "ngos",
    title: "NGOs and agricultural development organisations",
    Icon: IconBuilding,
    lead: "Add affordable monitoring to farmer-support programmes.",
    points: [
      "Pilot alongside existing extension and training work.",
      "Gather evidence on what changes for farmers.",
      "Design deployments around your communities' conditions.",
    ],
    cta: { label: "Partner with us", href: "/partner/#organisations" },
  },
  {
    id: "government",
    title: "Government and food-security programmes",
    Icon: IconGov,
    lead: "Practical tools for programmes that back emerging farmers.",
    points: [
      "Support better resource use on small farms.",
      "Help programme participants keep consistent records.",
      "Explore pilots linked to food-security objectives.",
    ],
    cta: { label: "Partner with us", href: "/partner/#organisations" },
  },
  {
    id: "research",
    title: "Research and university partners",
    Icon: IconFlask,
    lead: "Field validation benefits from careful study.",
    points: [
      "Collaborate on measuring farmer outcomes.",
      "Study usability, reliability and adoption in real conditions.",
      "Co-design evaluation methods for pilots.",
    ],
    cta: { label: "Partner with us", href: "/partner/#organisations" },
  },
  {
    id: "finance",
    title: "Future financial and insurance partners",
    Icon: IconBank,
    lead: "A longer-term conversation about farm records.",
    points: [
      "Farm records may help farmers demonstrate activity and performance.",
      "We want to understand what evidence matters to lenders and insurers.",
      "Records support conversations; they don't guarantee credit or cover.",
    ],
    cta: { label: "Start a conversation", href: "/partner/#organisations" },
  },
];

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        title="Who we hope to work with"
        crumbs={[{ name: "Who we serve", path: "/who-we-serve/" }]}
        intro={
          <p>
            AgriSentry is built first for smallholder and emerging farmers. Reaching them well means working with the
            organisations around them. We are not naming partners until relationships are confirmed.
          </p>
        }
      />
      <Section tone="field" labelledBy="groups-title">
        <h2 id="groups-title" className="sr-only">
          Groups we serve
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map(({ id, title, Icon, lead, points, cta }, i) => (
            <article
              key={id}
              id={id}
              className={`flex flex-col rounded-[var(--radius-panel)] p-7 md:p-9 ${
                i === 0 ? "on-dark bg-forest text-field md:col-span-2 md:grid md:grid-cols-[1fr_1.2fr] md:gap-10" : "border border-line bg-white"
              }`}
            >
              <div>
                <Icon size={32} className={i === 0 ? "text-ochre" : "text-sentry"} />
                <h3 className={`display-soft mt-5 text-[1.5rem] ${i === 0 ? "text-field" : ""}`}>{title}</h3>
                <p className={`mt-2 text-[1.08rem] ${i === 0 ? "text-leaf" : "text-muted"}`}>{lead}</p>
              </div>
              <div className="flex flex-col">
                <ul className={`mt-5 space-y-2.5 ${i === 0 ? "text-field md:mt-0" : "text-ink"}`}>
                  {points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-ochre" : "bg-sentry"}`} />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <ButtonLink href={cta.href} variant={i === 0 ? "ochre" : "outline"}>
                    {cta.label}
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

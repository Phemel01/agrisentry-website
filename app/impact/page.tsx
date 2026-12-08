import { pageMetadata } from "@/lib/seo";
import { ButtonLink, PageHero, Section, SectionHeading } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Impact and vision",
  description:
    "How AgriSentry intends to contribute to food security, decent work, innovation and responsible resource use, and what we will measure during pilots.",
  path: "/impact/",
});

const sdgs = [
  {
    n: 2,
    name: "Zero Hunger",
    body: "Helping smaller farms make better crop-management decisions supports more reliable production by the farmers who feed their communities.",
  },
  {
    n: 8,
    name: "Decent Work and Economic Growth",
    body: "Farm records may help emerging farmers demonstrate their activity and performance when they approach cooperatives, funders and insurers.",
  },
  {
    n: 9,
    name: "Industry, Innovation and Infrastructure",
    body: "Locally developed, affordable technology designed for the conditions smallholder farms actually face.",
  },
  {
    n: 12,
    name: "Responsible Consumption and Production",
    body: "Better information about soil moisture can help farmers use water and other inputs more deliberately.",
  },
];

const measures = [
  { t: "Decisions", b: "Changes in irrigation or farm-management decisions." },
  { t: "Water use", b: "Water-use indicators, where they can be measured reliably." },
  { t: "Time", b: "Time saved on monitoring and record keeping." },
  { t: "Reliability", b: "How reliable and usable the system is in the field." },
  { t: "Understanding", b: "Whether farmers understand the guidance and stay engaged with it." },
  { t: "Willingness to pay", b: "What farmers and organisations would pay, and how." },
  { t: "Cost to serve", b: "The real cost of hardware, delivery and support." },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        title="The impact we are working towards"
        crumbs={[{ name: "Impact and vision", path: "/impact/" }]}
        intro={
          <p>
            Our vision is a future where any farmer, at any scale, can make decisions with good information and show
            the results of their work. We describe our intended contribution here. We will report measured impact only
            once pilots have produced it.
          </p>
        }
      />

      <Section tone="white" labelledBy="sdg-title">
        <SectionHeading
          id="sdg-title"
          title="Where AgriSentry connects to the Sustainable Development Goals"
          intro="These are the goals our work is designed to support. They describe intent, not measured outcomes."
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {sdgs.map((g) => (
            <li key={g.n} className="flex gap-6 rounded-[var(--radius-card)] border border-line bg-field p-7">
              <span className="display flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-forest text-[1.6rem] text-ochre">
                {g.n}
              </span>
              <div>
                <h3 className="text-[1.2rem] font-bold">
                  <span className="sr-only">SDG {g.n}: </span>
                  {g.name}
                </h3>
                <p className="mt-2 text-ink">{g.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sage" labelledBy="measure-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="measure-title" className="display text-[clamp(1.75rem,3.6vw,2.6rem)]">
              What we will measure during pilots
            </h2>
            <p className="mt-5 max-w-[44ch] text-[1.1rem] text-ink">
              Each pilot is designed to test whether AgriSentry delivers on its promise, and what it really costs to
              deliver. We will share what we learn, including what doesn’t work.
            </p>
          </div>
          <dl className="divide-y divide-sage-2 border-y border-sage-2">
            {measures.map((m) => (
              <div key={m.t} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-bold text-forest">{m.t}</dt>
                <dd className="text-ink">{m.b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="field" labelledBy="impact-cta">
        <h2 id="impact-cta" className="display-soft max-w-[30ch] text-[1.7rem]">
          Want to help us measure what matters?
        </h2>
        <p className="mt-4 max-w-[58ch] text-ink">
          We are looking for farmers, cooperatives, programmes and research partners to take part in field validation.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/partner/#organisations">Partner with us</ButtonLink>
          <ButtonLink href="/partner/#farmers" variant="outline">
            Join a pilot
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}

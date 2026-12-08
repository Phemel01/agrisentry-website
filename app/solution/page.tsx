import Link from "next/link";
import { Photo } from "@/components/Photo";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink, ConfirmTag, JsonLd, PageHero, Section, SectionHeading } from "@/components/ui";
import {
  IconAdvise,
  IconCoins,
  IconDroplet,
  IconLayers,
  IconLocal,
  IconMonitor,
  IconRecord,
  IconSignal,
  IconSprout,
  IconWrench,
  IconAnalyse,
  IconThermo,
  IconCloud,
  IconSun,
} from "@/components/Icons";

export const metadata = pageMetadata({
  title: "Our solution: affordable, modular farm monitoring",
  description:
    "How AgriSentry works: modular field nodes monitor soil moisture, temperature, humidity and light, and turn readings into simple guidance and a digital farm record.",
  path: "/solution/",
});

const parts = [
  { title: "Field monitoring nodes", body: "Small, modular units placed in the field to observe growing conditions.", Icon: IconMonitor },
  { title: "Connection hub", body: "Gathers readings from the nodes and passes them on.", Icon: IconSignal },
  { title: "Information and guidance platform", body: "Organises readings and turns them into recommendations.", Icon: IconAnalyse },
  { title: "Alerts and records", body: "Practical guidance for the farmer, and a history that builds over time.", Icon: IconRecord },
];

const conditions = [
  { title: "Affordability", body: "Priced for smallholder and emerging farms, not large commercial operations.", Icon: IconCoins },
  { title: "Modular growth", body: "Start with a small installation and add nodes as needs and budgets grow.", Icon: IconLayers },
  { title: "Simple guidance", body: "Clear next steps instead of raw numbers and charts.", Icon: IconAdvise },
  { title: "Maintainability", body: "Designed to be installed, checked and serviced without specialist skills.", Icon: IconWrench },
  {
    title: "Low-connectivity environments",
    body: "Low-data, offline-friendly communication is a design objective we are testing during field validation.",
    Icon: IconSignal,
  },
  { title: "Local relevance", body: "Shaped by conversations with South African farmers and their growing conditions.", Icon: IconLocal },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Is AgriSentry commercially available yet?",
    a: "Not yet. AgriSentry has a working prototype and pilot testing has started at our first site. Farmers and organisations can register interest in joining the pilot or seeing a demonstration.",
  },
  {
    q: "What conditions can the system monitor?",
    a: "The prototype monitors soil moisture, temperature, humidity and light. The exact set used at each pilot site is being finalised during field validation.",
  },
  {
    q: "Does it require constant internet access?",
    a: "It is being designed for places with limited connectivity, and low-data, offline-friendly communication is a design goal. This is being finalised during field validation; contact us to discuss your use case.",
  },
  {
    q: "Can a farmer start with a small installation?",
    a: "Yes. The system is modular, so a farm can start with a small number of nodes and add more as it grows. Final configurations are being set during validation.",
  },
  {
    q: "How can a farmer or organisation join a pilot?",
    a: "Use the forms on our Partner page. Tell us about your farm or network, and we will contact you to discuss whether it suits the next round of pilot sites.",
  },
  {
    q: "Who owns the farm data?",
    a: "This is being finalised during field validation; contact us to discuss your use case.",
  },
];

export default function SolutionPage() {
  return (
    <>
      <PageHero
        title="Practical guidance from your field, and a record that grows with your farm"
        crumbs={[{ name: "Our solution", path: "/solution/" }]}
        intro={
          <p>
            AgriSentry is an affordable, modular farm-monitoring system. Low-cost field sensors observe soil moisture,
            temperature, humidity and light. The system turns those readings into simple, actionable guidance and builds
            a digital farm-performance record over time.
          </p>
        }
      />

      <Section tone="white" labelledBy="status-title">
        <div className="grid gap-8 rounded-[var(--radius-panel)] border border-line bg-field p-7 md:grid-cols-[auto_1fr_16rem] md:items-start md:p-10">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sentry text-white">
            <IconSprout size={28} />
          </span>
          <div>
            <h2 id="status-title" className="display-soft text-[1.5rem]">
              Where we are today
            </h2>
            <p className="mt-3 max-w-[64ch] text-ink">
              We have a working prototype, and pilot testing has started: field nodes are installed at our first
              pilot site. AgriSentry is not yet on general sale. The pilot will help us confirm performance, pricing
              and support before a wider launch.
            </p>
            {site.trl.confirmed ? (
              <p className="mt-3 text-ink">The prototype is at {site.trl.text}.</p>
            ) : site.reviewMode ? (
              <p className="mt-3 text-ink">
                The prototype is at {site.trl.text}. <ConfirmTag note="Confirm this wording is approved for publication." />
              </p>
            ) : null}
          </div>
          <figure>
            <Photo
              name="beds-wide"
              alt="Field node probes in the soil between young plants at the pilot site"
              sizes="(min-width: 768px) 16rem, 100vw"
              className="aspect-[4/3] rounded-[var(--radius-card)]"
            />
            <figcaption className="mt-2 text-[0.92rem] text-muted">Nodes in the ground at our pilot site</figcaption>
          </figure>
        </div>
      </Section>

      <Section tone="white" labelledBy="parts-title" className="pt-0 md:pt-0">
        <SectionHeading
          id="parts-title"
          title="Four parts working together"
          intro="A public overview of how the system fits together. We keep engineering detail private while the product is in development."
        />
        <ol className="grid gap-4 md:grid-cols-4">
          {parts.map(({ title, body, Icon }, i) => (
            <li key={title} className="relative rounded-[var(--radius-card)] bg-sage p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ochre">
                  <Icon />
                </span>
                <span className="text-[0.95rem] font-bold text-soil">Part {i + 1}</span>
              </div>
              <h3 className="mt-5 text-[1.2rem] font-bold">{title}</h3>
              <p className="mt-2 text-ink">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="field" labelledBy="monitors-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="monitors-title" className="display text-[clamp(1.75rem,3.6vw,2.6rem)]">
              What the prototype monitors
            </h2>
            <p className="mt-5 max-w-[50ch] text-[1.1rem] text-ink">
              Readings are combined into guidance on questions farmers already ask: does this bed need water today, or
              can irrigation wait?
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {[
              { t: "Soil moisture", Icon: IconDroplet },
              { t: "Temperature", Icon: IconThermo },
              { t: "Humidity", Icon: IconCloud },
              { t: "Light", Icon: IconSun },
            ].map(({ t, Icon }) => (
              <li key={t} className="flex items-center gap-3 rounded-[var(--radius-card)] border border-line bg-white p-5 text-[1.1rem] font-semibold text-forest">
                <Icon className="text-sentry" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="sage" labelledBy="conditions-title">
        <SectionHeading id="conditions-title" title="Designed around real operating conditions" />
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {conditions.map(({ title, body, Icon }) => (
            <li key={title} className="flex gap-4">
              <Icon size={28} className="mt-0.5 shrink-0 text-sentry" />
              <div>
                <h3 className="text-[1.15rem] font-bold">{title}</h3>
                <p className="mt-1.5 text-ink">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" id="faq" labelledBy="faq-title">
        <SectionHeading id="faq-title" title="Questions" />
        <div className="measure divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.15rem] font-semibold text-forest [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-[1.5rem] leading-none text-sentry transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-ink">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/partner/#farmers">Join a pilot</ButtonLink>
          <ButtonLink href="/contact/" variant="outline">
            Contact the team
          </ButtonLink>
        </div>
        <p className="mt-6 text-muted">
          Curious what we will measure? See <Link href="/impact/">Impact and vision</Link>.
        </p>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}

import Link from "next/link";
import { site } from "@/content/site";
import { awards } from "@/content/awards";
import { milestones } from "@/content/milestones";
import { pageMetadata } from "@/lib/seo";
import { absUrl, isVisible } from "@/lib/urls";
import { FieldLines } from "@/components/FieldLines";
import { Photo } from "@/components/Photo";
import { Timeline } from "@/components/cards";
import { ButtonLink, JsonLd, Section, SectionHeading } from "@/components/ui";
import {
  IconAdvise,
  IconAnalyse,
  IconAward,
  IconBuilding,
  IconDroplet,
  IconEye,
  IconLayers,
  IconMonitor,
  IconPin,
  IconRecord,
  IconShield,
  IconSprout,
  IconTrend,
  IconPeople,
} from "@/components/Icons";

export const metadata = pageMetadata({
  title: "AgriSentry: affordable farm monitoring for smallholder and emerging farmers",
  description:
    "AgriSentry turns field conditions into practical guidance and a reliable digital farm record for smallholder and emerging farmers in South Africa. Join a pilot or partner with us.",
  path: "/",
});

const steps = [
  { title: "Monitor", body: "Modular field nodes observe the conditions that matter on your farm.", Icon: IconMonitor },
  { title: "Analyse", body: "The system organises readings into useful information.", Icon: IconAnalyse },
  { title: "Advise", body: "You receive simple, practical guidance through accessible channels.", Icon: IconAdvise },
  { title: "Record", body: "The platform builds a history of farm conditions and actions over time.", Icon: IconRecord },
];

const values = [
  { body: "Make more informed irrigation and crop-care decisions.", Icon: IconDroplet },
  { body: "Reduce guesswork and see more of what is happening across the farm.", Icon: IconEye },
  { body: "Start small and add monitoring nodes as the farm grows.", Icon: IconLayers },
  { body: "Build a digital record that can support future conversations with cooperatives, funders and insurers.", Icon: IconTrend },
];

export default function Home() {
  const tcs = awards.find((a) => a.id === "tcs-sustainathon-2025");
  const homeMilestones = milestones.filter((m) => m.showOnHome && isVisible(m.status));

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-forest text-field">
        <div className="wrap grid items-center gap-10 pb-12 pt-14 md:pt-20 lg:grid-cols-[1.3fr_0.7fr] lg:gap-6 lg:pb-24 lg:pt-24">
          <div>
            <h1 id="hero-title" className="display max-w-[19ch] text-[clamp(2.2rem,5.2vw,4rem)] leading-[1.02] text-field">
              Affordable farm intelligence, built for farmers who are ready to grow.
            </h1>
            <p className="mt-7 max-w-[54ch] text-[1.2rem] leading-relaxed text-leaf md:text-[1.28rem]">
              AgriSentry turns field conditions into practical guidance and a reliable digital farm record, helping
              smallholder and emerging farmers make better decisions today and build credibility for tomorrow.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/partner/" variant="ochre">
                Partner with us
              </ButtonLink>
              <ButtonLink href="/solution/" variant="outline-light">
                Explore the solution
              </ButtonLink>
            </div>
          </div>
          <div className="relative">
            {site.heroImage ? (
              <figure className="mx-auto max-w-[26rem] lg:max-w-none">
                <Photo
                  name={site.heroImage.name}
                  alt={site.heroImage.alt}
                  priority
                  width={960}
                  height={1200}
                  sizes="(min-width: 1024px) 30vw, 90vw"
                  className="aspect-[4/5] rounded-[var(--radius-panel)]"
                />
                {site.heroImage.caption ? (
                  <figcaption className="mt-3 text-[0.95rem] text-leaf">{site.heroImage.caption}</figcaption>
                ) : null}
              </figure>
            ) : (
              <FieldLines className="mx-auto w-full max-w-[24rem] lg:max-w-[34rem]" />
            )}
          </div>
        </div>

        {/* Trust strip: verified statements only */}
        <div className="border-t border-forest-2 bg-forest-2/60">
          <ul className="wrap grid grid-cols-1 gap-x-6 gap-y-3 py-6 sm:grid-cols-2 text-[0.98rem] text-field md:grid-cols-4">
            <li className="flex items-center gap-3">
              <IconShield className="shrink-0 text-ochre" /> South African registered business
            </li>
            <li className="flex items-center gap-3">
              <IconSprout className="shrink-0 text-ochre" /> Working prototype
            </li>
            <li className="flex items-center gap-3">
              <IconAward className="shrink-0 text-ochre" />
              <Link href="/awards/" className="text-field underline decoration-ochre/60 hover:text-ochre">
                Winner, TCS Sustainathon South Africa 2025
              </Link>
            </li>
            <li className="flex items-center gap-3">
              <IconPin className="shrink-0 text-ochre" /> Cape Town, South Africa
            </li>
          </ul>
        </div>
      </section>

      {/* ── Problem ──────────────────────────────────────────────────────── */}
      <Section labelledBy="problem-title" tone="field">
        <SectionHeading
          id="problem-title"
          title="Farmers make skilled decisions every day. The tools rarely fit their scale."
          intro="Smallholder and emerging farmers know their land. What is often missing are three things that depend on each other."
        />
        <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
          {[
            {
              t: "Affordable access to farm data",
              b: "Most monitoring equipment is priced and sized for large commercial operations, so smaller farms rely on observation and experience alone.",
            },
            {
              t: "Guidance that arrives in time",
              b: "A reading only helps when it becomes a clear next step, delivered early enough to act on and in a form that works in the field.",
            },
            {
              t: "Records that institutions recognise",
              b: "Without a history of farm performance, it is harder to show cooperatives, funders and insurers what a farm has achieved.",
            },
          ].map((p, i) => (
            <li key={p.t} className="border-t-4 border-sentry pt-6">
              <p className="sr-only">Barrier {i + 1}</p>
              <h3 className="text-[1.3rem] font-bold">{p.t}</h3>
              <p className="mt-3 text-ink">{p.b}</p>
            </li>
          ))}
        </ol>
        <p className="measure mt-12 text-[1.15rem] text-forest">
          AgriSentry addresses all three together: affordable data, practical guidance, and a record that builds
          itself as you farm.
        </p>
      </Section>

      {/* ── How it works ────────────────────────────────────────────────── */}
      <Section labelledBy="how-title" tone="white">
        <SectionHeading id="how-title" title="How it works" intro="Four steps, from the soil to a decision and a record." />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute left-7 top-7 hidden h-[2px] w-[calc(100%-3.5rem)] bg-sage-2 md:block" />
          {steps.map(({ title, body, Icon }, i) => (
            <li key={title} className="relative flex gap-5 md:block">
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest text-ochre">
                <Icon size={26} />
              </span>
              <div className="md:mt-6">
                <h3 className="text-[1.25rem] font-bold">
                  <span className="text-soil">{i + 1}.</span> {title}
                </h3>
                <p className="mt-2 text-ink">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <ButtonLink href="/solution/" variant="outline">
            Explore the solution
          </ButtonLink>
        </div>
      </Section>

      {/* ── Pilot site ──────────────────────────────────────────────────── */}
      <Section labelledBy="pilot-title" tone="field">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="lg:pt-4">
            <h2 id="pilot-title" className="display text-[clamp(1.75rem,3.6vw,2.6rem)]">
              Testing in real growing conditions
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1.1rem] text-ink">
              Our pilot has started. Field nodes are installed in beds, planters and pots at our first pilot site,
              where we are testing how they perform on real crops before working with more farms.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/partner/#farmers">Join a pilot</ButtonLink>
              <ButtonLink href="/journey/" variant="outline">
                View our journey
              </ButtonLink>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { name: "install-pots", alt: "A team member placing a field node beside potted plants in a greenhouse", cap: "Setting up nodes among potted crops" },
              { name: "beds", alt: "A sealed field node with its probe cable among leafy greens in a raised bed", cap: "A node in a bed of leafy greens" },
              { name: "greenhouse", alt: "A team member standing in the greenhouse aisle at the pilot site, between rows of flowering plants", cap: "Our pilot site greenhouse" },
            ].map((p, i) => (
              <li key={p.name} className={i === 2 ? "col-span-2 sm:col-span-1" : ""}>
                <figure>
                  <Photo name={p.name} alt={p.alt} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className={`rounded-[var(--radius-card)] ${i === 2 ? "aspect-[4/3] sm:aspect-[3/4]" : "aspect-[3/4]"}`} />
                  <figcaption className="mt-2 text-[0.92rem] text-muted">{p.cap}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Intended benefits ───────────────────────────────────────────── */}
      <Section labelledBy="value-title" tone="sage">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 id="value-title" className="display text-[clamp(1.75rem,3.6vw,2.6rem)]">
              What AgriSentry is designed to do
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1.1rem] text-ink">
              These are the benefits we are building towards. Our pilots will measure them, and we will publish
              results once they are confirmed.
            </p>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {values.map(({ body, Icon }) => (
              <li key={body} className="flex gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-field text-sentry">
                  <Icon />
                </span>
                <p className="text-[1.08rem] text-forest">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Traction preview ────────────────────────────────────────────── */}
      <Section labelledBy="traction-title" tone="field">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading id="traction-title" title="Progress so far" />
            <Timeline items={homeMilestones} compact />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/journey/" variant="outline">
                View our journey
              </ButtonLink>
              <ButtonLink href="/awards/" variant="quiet">
                See our recognition
              </ButtonLink>
            </div>
          </div>
          {tcs ? (
            <aside aria-label="Featured recognition" className="on-dark self-start rounded-[var(--radius-panel)] bg-forest p-8 text-field md:p-10">
              <IconAward size={40} className="text-ochre" />
              <p className="display mt-6 text-[clamp(2.4rem,5vw,3.4rem)] leading-none text-ochre">R30,000</p>
              <p className="mt-3 text-[1.15rem] font-semibold text-field">Grand prize, TCS Sustainathon South Africa 2025</p>
              <p className="mt-4 text-leaf">{tcs.significance}</p>
              <a
                href={tcs.sources[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block font-semibold text-ochre hover:text-field"
              >
                Read the TCS announcement<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </aside>
          ) : null}
        </div>
      </Section>

      {/* ── Final call to action ────────────────────────────────────────── */}
      <Section labelledBy="cta-title" tone="forest">
        <h2 id="cta-title" className="display max-w-[22ch] text-[clamp(1.9rem,4vw,3rem)] text-field">
          Help build the next chapter of accessible farm intelligence.
        </h2>
        <p className="mt-5 max-w-[52ch] text-[1.15rem] text-leaf">Tell us who you are and we’ll show you the right next step.</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { href: "/partner/#farmers", label: "I am a farmer", sub: "Register interest in a pilot or demonstration.", Icon: IconSprout },
            { href: "/partner/#organisations", label: "I represent an organisation", sub: "Cooperatives, NGOs, programmes and research partners.", Icon: IconBuilding },
            { href: "/partner/#investors", label: "I am an investor or funder", sub: "Request a conversation with the founders.", Icon: IconPeople },
          ].map(({ href, label, sub, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border-2 border-forest-2 bg-forest-2 p-6 text-field no-underline hover:border-ochre hover:text-field"
              >
                <Icon size={28} className="text-ochre" />
                <span className="display-soft mt-5 text-[1.3rem] group-hover:underline">{label}</span>
                <span className="mt-2 text-leaf">{sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: absUrl("/"),
          inLanguage: "en-ZA",
          publisher: { "@id": absUrl("/#organization") },
        }}
      />
    </>
  );
}

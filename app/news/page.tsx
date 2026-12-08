import { site } from "@/content/site";
import { press } from "@/content/press";
import { pageMetadata } from "@/lib/seo";
import { asset, isVisible } from "@/lib/urls";
import { PressCard } from "@/components/cards";
import { ButtonLink, ConfirmTag, PageHero, Section, SectionHeading } from "@/components/ui";

export const metadata = pageMetadata({
  title: "News and media",
  description:
    "Press coverage of AgriSentry from TCS, the University of Cape Town and Daily Maverick, company updates, and resources for journalists.",
  path: "/news/",
});

const companyDescription =
  "AgriSentry (Pty) Ltd is a Cape Town AgriTech company developing affordable, modular farm monitoring for smallholder and emerging farmers. Low-cost field sensors track soil moisture, temperature, humidity and light, and the system turns those readings into simple guidance and a digital farm-performance record that can support conversations with cooperatives, funders and insurers. AgriSentry won the TCS Sustainathon South Africa 2025 grand prize and has a working prototype. It has started pilot testing and is looking for more farms and partner organisations to join.";

const founderBio =
  "Phemelo Maile is co-founder of AgriSentry, where he leads product, hardware and technical strategy. He was part of the team that won the TCS Sustainathon South Africa 2025 grand prize with AgriSentry, and now leads the company's pilot testing.";

export default function NewsPage() {
  const items = press.filter((p) => isVisible(p.status)).sort((a, b) => b.date.localeCompare(a.date));
  const coverage = items.filter((p) => p.kind === "press");
  const updates = items.filter((p) => p.kind === "update");

  return (
    <>
      <PageHero
        title="News and media"
        crumbs={[{ name: "News and media", path: "/news/" }]}
        intro={<p>Coverage from organisers, universities and the press, with links to every original article.</p>}
      />

      <Section tone="field" labelledBy="coverage-title">
        <SectionHeading id="coverage-title" title="Press coverage" />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coverage.map((p) => (
            <li key={p.id}>
              <PressCard item={p} />
            </li>
          ))}
        </ul>
      </Section>

      {updates.length ? (
        <Section tone="white" labelledBy="updates-title">
          <SectionHeading id="updates-title" title="Company updates" />
          <ul className="grid gap-6 md:grid-cols-2">
            {updates.map((p) => (
              <li key={p.id}>
                <PressCard item={p} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section tone="sage" id="press-kit" labelledBy="kit-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="kit-title" className="display text-[clamp(1.75rem,3.6vw,2.6rem)]">
              For journalists
            </h2>
            <p className="mt-5 max-w-[42ch] text-[1.1rem] text-ink">
              Use the description below freely. For interviews, photographs or logo files, send a media enquiry and we
              will respond directly.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact/">Send a media enquiry</ButtonLink>
            </div>
          </div>
          <div className="space-y-6">
            <article className="rounded-[var(--radius-card)] bg-field p-6 md:p-8">
              <h3 className="text-[1.15rem] font-bold">Company description (about 80 words)</h3>
              <p className="mt-3 text-ink">{companyDescription}</p>
            </article>
            <article className="rounded-[var(--radius-card)] bg-field p-6 md:p-8">
              <h3 className="text-[1.15rem] font-bold">Founder bio</h3>
              <p className="mt-3 text-ink">{founderBio}</p>
              <ConfirmTag className="mt-3" note="Phemelo to approve this bio." />
            </article>
            <article className="rounded-[var(--radius-card)] bg-field p-6 md:p-8">
              <h3 className="text-[1.15rem] font-bold">Logo</h3>
              <p className="mt-2 text-ink">Transparent PNG files for print and screen.</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                <li>
                  <a href={asset("/brand/agrisentry-logo.png")} download className="font-semibold">
                    Full logo (PNG)
                  </a>
                </li>
                <li>
                  <a href={asset("/brand/agrisentry-icon.png")} download className="font-semibold">
                    Icon only (PNG)
                  </a>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </Section>
    </>
  );
}

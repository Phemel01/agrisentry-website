import Link from "next/link";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink, ConfirmTag, ExternalLink, PageHero, Section } from "@/components/ui";

export const metadata = pageMetadata({
  title: "About AgriSentry",
  description:
    "AgriSentry (Pty) Ltd is a Cape Town AgriTech company making practical, affordable farm decision support for smallholder and emerging farmers.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Built on one question"
        crumbs={[{ name: "About", path: "/about/" }]}
        intro={
          <p>
            If large farming operations can use data to make better decisions, how can the same kind of support become
            practical and affordable for smaller farmers?
          </p>
        }
      />

      <Section tone="white" labelledBy="story-title">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="measure space-y-5 text-[1.1rem] leading-[1.7]">
            <h2 id="story-title" className="display text-[clamp(1.6rem,3.2vw,2.3rem)]">
              Our story
            </h2>
            <p>
              Precision agriculture has changed how large commercial farms work. Sensors, data and decision tools help
              them use water and inputs carefully and plan with confidence. For most smallholder and emerging farmers,
              that technology has been too expensive, too complex, or built for conditions that don’t match theirs.
            </p>
            <p>
              AgriSentry began as an attempt to close that gap. Our team brought together hardware, embedded systems,
              software and business development to build a working prototype designed around local constraints: tight
              budgets, patchy connectivity, and the need for guidance that is simple to act on.
            </p>
            <p>
              In 2025 the concept won the grand prize at the TCS Sustainathon South Africa. In 2026 we registered
              AgriSentry (Pty) Ltd and began preparing for field validation with farmers. Our aim now is to prove, with
              real measurements, that affordable monitoring can help farmers decide better and build the evidence they
              need to grow.
            </p>
            <p>
              Read the full timeline on our <Link href="/journey/">Journey</Link> page, or meet the{" "}
              <Link href="/team/">team</Link>.
            </p>
          </div>

          <aside aria-labelledby="facts-title" className="self-start rounded-[var(--radius-panel)] bg-sage p-7 md:p-9">
            <h2 id="facts-title" className="display-soft text-[1.35rem]">
              Company facts
            </h2>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-[0.95rem] text-muted">Legal name</dt>
                <dd className="text-[1.1rem] font-semibold text-forest">{site.legalName}</dd>
              </div>
              <div>
                <dt className="text-[0.95rem] text-muted">Location</dt>
                <dd className="text-[1.1rem] font-semibold text-forest">
                  {site.location.city}, {site.location.region}, {site.location.country}
                </dd>
              </div>
              <div>
                <dt className="text-[0.95rem] text-muted">Sector</dt>
                <dd className="text-[1.1rem] font-semibold text-forest">{site.sector}</dd>
              </div>
              <div>
                <dt className="text-[0.95rem] text-muted">Registered</dt>
                <dd className="text-[1.1rem] font-semibold text-forest">{site.registeredYear}, South Africa</dd>
              </div>
              {site.foundedConfirmed || site.reviewMode ? (
                <div>
                  <dt className="text-[0.95rem] text-muted">Founded</dt>
                  <dd className="text-[1.1rem] font-semibold text-forest">
                    {site.foundedYear}
                    {!site.foundedConfirmed ? (
                      <ConfirmTag className="mt-2 block" note="LinkedIn says 2024; registration was 2026. Confirm which to publish." />
                    ) : null}
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-[0.95rem] text-muted">Online</dt>
                <dd className="text-[1.1rem] font-semibold">
                  <ExternalLink href={site.linkedin}>LinkedIn company page</ExternalLink>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <Section tone="field" labelledBy="about-cta">
        <h2 id="about-cta" className="display-soft max-w-[30ch] text-[1.7rem]">
          Work with us
        </h2>
        <p className="mt-4 max-w-[58ch] text-ink">
          Whether you farm, support farmers or fund agricultural innovation, we would like to hear from you.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/partner/">Partner with us</ButtonLink>
          <ButtonLink href="/team/" variant="outline">
            Meet the team
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}

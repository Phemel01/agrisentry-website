import { site } from "@/content/site";
import { contactForm } from "@/content/forms";
import { pageMetadata } from "@/lib/seo";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ButtonLink, ConfirmTag, PageHero, Section } from "@/components/ui";
import { IconLinkedIn, IconPin } from "@/components/Icons";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact AgriSentry in Cape Town, South Africa, about pilots, partnerships, media or anything else.",
  path: "/contact/",
});

export default function ContactPage() {
  const emails = Object.entries(site.emails).filter(([, v]) => v);
  return (
    <>
      <PageHero
        title="Contact the team"
        crumbs={[{ name: "Contact", path: "/contact/" }]}
        intro={<p>Send us a message, or reach us on LinkedIn. For pilots and partnerships, the Partner page asks the questions we need.</p>}
      >
        <ButtonLink href="/partner/" variant="outline">
          Go to the Partner page
        </ButtonLink>
      </PageHero>
      <Section tone="field" labelledBy="contact-form-title">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <div className="rounded-[var(--radius-panel)] border border-line bg-white p-6 md:p-10">
            <h2 id="contact-form-title" className="display text-[clamp(1.6rem,3.2vw,2.2rem)]">
              Send a message
            </h2>
            <div className="mt-8">
              <EnquiryForm config={contactForm} />
            </div>
          </div>
          <aside aria-labelledby="details-title" className="space-y-8">
            <h2 id="details-title" className="display-soft text-[1.35rem]">
              Other ways to reach us
            </h2>
            <p className="flex items-start gap-3 text-[1.1rem] text-forest">
              <IconPin className="mt-1 shrink-0 text-sentry" />
              {site.location.city}, {site.location.region}, {site.location.country}
            </p>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[1.1rem] font-semibold no-underline"
            >
              <IconLinkedIn size={22} /> AgriSentry on LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {emails.length ? (
              <ul className="space-y-2">
                {emails.map(([k, v]) => (
                  <li key={k}>
                    <a href={`mailto:${v}`} className="font-semibold">
                      {v}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <ConfirmTag note="Add verified email addresses in content/site.ts (e.g. hello@, partnerships@, media@)." />
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}

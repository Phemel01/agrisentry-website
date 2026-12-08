import Link from "next/link";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { ConfirmTag, PageHero, Prose, Section } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Website terms",
  description: "Terms for using the AgriSentry website.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <PageHero title="Website terms" crumbs={[{ name: "Website terms", path: "/terms/" }]} intro={<p>The terms that apply when you use this website.</p>} />
      <Section tone="white">
        <Prose>
          <p className="text-muted">Effective date: {site.lastUpdated}</p>
          <ConfirmTag note="Have these terms reviewed before launch." />

          <h2>About this website</h2>
          <p>
            This website is operated by {site.legalName}, a company registered in South Africa. By using it you agree to
            these terms.
          </p>

          <h2>Information on this site</h2>
          <p>
            We publish this site to explain our work. AgriSentry is in development and field validation, and is not yet
            commercially available. Descriptions of features, benefits, plans and targets describe what we are working
            towards and may change. Nothing on this site is an offer to sell, a guarantee of results, or professional
            agricultural, financial or legal advice.
          </p>
          <p>
            We work to keep information accurate and up to date, and link to the original source for awards and press
            coverage. If you spot an error, please <Link href="/contact/">tell us</Link>.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The AgriSentry name, logo, text, illustrations and design of this site belong to {site.legalName} or are used
            with permission. You may share links to this site and quote short extracts with attribution. Please ask
            before reusing anything else.
          </p>

          <h2>Links to other websites</h2>
          <p>
            We link to organiser, university and press websites so you can check our claims. We are not responsible for
            the content or privacy practices of those sites.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the extent the law allows, we are not liable for any loss arising from your use of this website or your
            reliance on its content.
          </p>

          <h2>Privacy</h2>
          <p>
            Our <Link href="/privacy/">privacy policy</Link> explains how we handle information you send us.
          </p>

          <h2>Governing law</h2>
          <p>These terms are governed by the laws of the Republic of South Africa.</p>

          <h2>Changes</h2>
          <p>We may update these terms from time to time. The effective date above shows when they last changed.</p>
        </Prose>
      </Section>
    </>
  );
}

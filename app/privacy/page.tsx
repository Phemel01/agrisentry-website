import Link from "next/link";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { ConfirmTag, ExternalLink, PageHero, Prose, Section } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How AgriSentry collects, uses and protects personal information submitted through this website, in line with POPIA.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy policy"
        crumbs={[{ name: "Privacy policy", path: "/privacy/" }]}
        intro={<p>How we handle personal information you give us through this website, in line with South Africa’s Protection of Personal Information Act (POPIA).</p>}
      />
      <Section tone="white">
        <Prose>
          <p className="text-muted">Effective date: {site.lastUpdated}</p>
          <ConfirmTag note="Have this policy reviewed, and fill in the Information Officer and retention period, before launch." />

          <h2>Who we are</h2>
          <p>
            {site.legalName} (“AgriSentry”, “we”) is a company registered in South Africa and based in{" "}
            {site.location.city}. We are the responsible party for personal information collected through this
            website.
          </p>
          <p>
            Information Officer: <strong>[name and contact email to be added]</strong>
          </p>

          <h2>What we collect</h2>
          <p>We collect only what you choose to send us through our forms. Depending on the form, this may include:</p>
          <ul>
            <li>your name, phone number, email address and preferred contact method;</li>
            <li>your organisation and role;</li>
            <li>farm details such as location, crops, cultivated area, connectivity and the challenges you describe;</li>
            <li>partnership or investment details you choose to share;</li>
            <li>the page you sent the form from.</li>
          </ul>
          <p>
            This website does not use cookies, analytics or advertising trackers. Our hosting provider, GitHub Pages,
            may record technical information such as IP addresses to keep the service secure; see{" "}
            <ExternalLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              GitHub’s privacy statement
            </ExternalLink>
            .
          </p>

          <h2>Why we use it</h2>
          <ul>
            <li>to reply to your enquiry and arrange follow-up conversations;</li>
            <li>to assess whether a pilot, demonstration or partnership is a good fit;</li>
            <li>to keep a record of our correspondence with you.</li>
          </ul>
          <p>
            We process this information with your consent, which you give by ticking the consent box, and because we
            have a legitimate interest in responding to people who contact us. We do not use it for marketing unless you
            ask us to keep you informed.
          </p>

          <h2>Who we share it with</h2>
          <p>
            Form submissions pass through Formspree, a form-processing service based in the United States, which
            delivers them to our email inbox. This means your information is transferred outside South Africa. We use
            this service because it applies security and data-protection safeguards to the information it handles. We
            do not sell or rent personal information, and we share it with no one else unless the law requires us to.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiries only for as long as we need them to respond and follow up, and for no longer than{" "}
            <strong>[retention period to be confirmed]</strong> unless we enter into a working relationship with you.
          </p>

          <h2>How we protect it</h2>
          <p>
            We limit access to people in the AgriSentry team who need it, use accounts protected by strong passwords and
            two-factor authentication, and delete information we no longer need.
          </p>

          <h2>Your rights</h2>
          <p>Under POPIA you may ask us to:</p>
          <ul>
            <li>confirm whether we hold information about you, and give you a copy;</li>
            <li>correct or delete information about you;</li>
            <li>stop processing your information, or withdraw your consent at any time.</li>
          </ul>
          <p>
            To make a request, use our <Link href="/contact/">contact form</Link> or message us on{" "}
            <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>. If you are unhappy with how we handle your
            information, you can complain to the{" "}
            <ExternalLink href="https://inforegulator.org.za/">Information Regulator (South Africa)</ExternalLink>.
          </p>

          <h2>Children</h2>
          <p>This website is intended for adults. We do not knowingly collect information from anyone under 18.</p>

          <h2>Changes to this policy</h2>
          <p>We will update this page if our practices change, and show the new effective date at the top.</p>
        </Prose>
      </Section>
    </>
  );
}

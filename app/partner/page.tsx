import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PartnerTabs } from "@/components/PartnerTabs";
import { ConfirmTag, PageHero, Section } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Partner with us or join a pilot",
  description:
    "Register pilot interest as a farmer, propose a partnership as a cooperative, NGO or programme, or request a conversation as an investor or funder.",
  path: "/partner/",
});

export default function PartnerPage() {
  return (
    <>
      <PageHero
        title="Work with AgriSentry"
        crumbs={[{ name: "Partner with us", path: "/partner/" }]}
        intro={
          <p>
            Our pilot has started and we are looking for more sites and partners. Choose the option that fits you,
            answer a few questions, and the team will get back to you.
          </p>
        }
      />
      <Section tone="field" labelledBy="choose-title" className="pt-10 md:pt-14">
        <h2 id="choose-title" className="sr-only">
          Enquiry forms
        </h2>
        <PartnerTabs />
        {site.reviewMode ? (
          <div className="mt-10 rounded-[var(--radius-card)] border-2 border-dashed border-[#c98a12] bg-white p-6">
            <p className="font-semibold text-forest">One-page company profile (download)</p>
            <p className="mt-1 text-muted">Add a download link here once the profile is prepared and approved.</p>
            <ConfirmTag className="mt-3" note="Hidden on the live site until added. Do not publish the full pitch deck or cost breakdown." />
          </div>
        ) : null}
      </Section>
    </>
  );
}

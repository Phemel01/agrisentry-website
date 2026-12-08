import { awards } from "@/content/awards";
import { pageMetadata } from "@/lib/seo";
import { isVisible } from "@/lib/urls";
import { AwardCard } from "@/components/cards";
import { ButtonLink, LastUpdated, PageHero, Section } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Awards and recognition",
  description:
    "AgriSentry won the TCS Sustainathon South Africa 2025 grand prize and progressed in the EDHE Absa Entrepreneurship InnoVarsity 2026. Every entry links to its source.",
  path: "/awards/",
});

export default function AwardsPage() {
  const list = awards.filter((a) => isVisible(a.status));
  const [first, ...rest] = list;
  return (
    <>
      <PageHero
        title="Awards and recognition"
        crumbs={[{ name: "Awards and recognition", path: "/awards/" }]}
        intro={<p>Every entry names its organiser and links to the original announcement, so you can check it yourself.</p>}
      >
        <LastUpdated />
      </PageHero>
      <Section tone="field" labelledBy="awards-list">
        <h2 id="awards-list" className="sr-only">
          Recognition received
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {first ? (
            <div className="lg:col-span-2">
              <AwardCard award={first} featured />
            </div>
          ) : null}
          {rest.map((a) => (
            <AwardCard key={a.id} award={a} />
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/news/">Press coverage</ButtonLink>
          <ButtonLink href="/contact/" variant="outline">
            Media enquiries
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}

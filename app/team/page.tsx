import { site } from "@/content/site";
import { team } from "@/content/team";
import { pageMetadata } from "@/lib/seo";
import { absUrl } from "@/lib/urls";
import { TeamCard } from "@/components/cards";
import { ButtonLink, JsonLd, PageHero, Section } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Team",
  description: "Meet the AgriSentry team: product, hardware, embedded systems, platform development and customer growth.",
  path: "/team/",
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="The team"
        crumbs={[{ name: "Team", path: "/team/" }]}
        intro={<p>Hardware, embedded systems, software and business skills in one small team, focused on farmers.</p>}
      />
      <Section tone="white" labelledBy="team-title">
        <h2 id="team-title" className="sr-only">
          Team members
        </h2>
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <li key={m.id}>
              <TeamCard member={m} />
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="sage" labelledBy="join-title">
        <h2 id="join-title" className="display-soft max-w-[30ch] text-[1.7rem]">
          Interested in joining us?
        </h2>
        <p className="mt-4 max-w-[58ch] text-ink">
          If you care about farmers and technology and would like to contribute, tell us about yourself.
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact/" variant="outline">
            Contact the team
          </ButtonLink>
        </div>
      </Section>
      <JsonLd
        data={team.map((m) => ({
          "@context": "https://schema.org",
          "@type": "Person",
          name: m.name,
          jobTitle: m.role,
          worksFor: { "@type": "Organization", name: site.legalName, url: absUrl("/") },
          ...(m.linkedin ? { sameAs: [m.linkedin] } : {}),
        }))}
      />
    </>
  );
}

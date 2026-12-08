import { milestones, type Milestone } from "@/content/milestones";
import { pageMetadata } from "@/lib/seo";
import { isVisible } from "@/lib/urls";
import { Timeline } from "@/components/cards";
import { ButtonLink, LastUpdated, PageHero, Section } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Our journey and traction",
  description:
    "AgriSentry's milestones so far: national recognition, a working prototype, company registration and competition progress, plus what is in progress and what comes next.",
  path: "/journey/",
});

export default function JourneyPage() {
  const visible = milestones.filter((m) => isVisible(m.status));
  const by = (stage: Milestone["stage"]) => visible.filter((m) => m.stage === stage);

  return (
    <>
      <PageHero
        title="Our journey so far"
        crumbs={[{ name: "Journey", path: "/journey/" }]}
        intro={
          <p>
            Dated milestones we can point to, work under way now, and the evidence we are working to produce next.
            Targets are listed as targets.
          </p>
        }
      >
        <LastUpdated />
      </PageHero>

      <Section tone="white" labelledBy="achieved-title">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 id="achieved-title" className="display text-[clamp(1.75rem,3.6vw,2.6rem)]">
              Achieved
            </h2>
            <p className="mt-4 max-w-[36ch] text-muted">Each item links to an organiser or university source where one exists.</p>
          </div>
          <Timeline items={by("achieved")} />
        </div>
      </Section>

      <Section tone="sage" labelledBy="progress-title">
        <div className="grid gap-12 md:grid-cols-2 md:gap-10">
          <div>
            <h2 id="progress-title" className="display text-[clamp(1.6rem,3.2vw,2.3rem)]">
              In progress
            </h2>
            <ul className="mt-8 space-y-5">
              {by("in-progress").map((m) => (
                <li key={m.id} className="rounded-[var(--radius-card)] bg-field p-5">
                  <h3 className="text-[1.15rem] font-bold">{m.title}</h3>
                  {m.detail ? <p className="mt-1 text-ink">{m.detail}</p> : null}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-[clamp(1.6rem,3.2vw,2.3rem)]">Next</h2>
            <p className="mt-3 text-muted">Targets for our validation phase. These have not been achieved yet.</p>
            <ol className="mt-6 space-y-3">
              {by("next").map((m, i) => (
                <li key={m.id} className="flex items-center gap-4 rounded-[var(--radius-card)] border-2 border-dashed border-sage-2 p-5">
                  <span className="display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-ochre">
                    {i + 1}
                  </span>
                  <span className="text-[1.1rem] font-semibold text-forest">{m.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="field" labelledBy="journey-cta">
        <h2 id="journey-cta" className="display-soft max-w-[30ch] text-[1.7rem]">
          Be part of the next milestone
        </h2>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/partner/#farmers">Join a pilot</ButtonLink>
          <ButtonLink href="/awards/" variant="outline">
            See our recognition
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}

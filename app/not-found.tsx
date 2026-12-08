import { ButtonLink, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section tone="field" className="min-h-[60vh]">
      <h1 className="display text-[clamp(2rem,5vw,3.4rem)]">This page doesn’t exist</h1>
      <p className="mt-5 max-w-[52ch] text-[1.15rem] text-ink">
        The link may be out of date, or the address may be mistyped. Start from the home page, or tell us what you were
        looking for.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/contact/" variant="outline">
          Contact the team
        </ButtonLink>
      </div>
    </Section>
  );
}

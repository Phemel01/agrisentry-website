import type { Award } from "@/content/awards";
import type { Milestone } from "@/content/milestones";
import type { PressItem } from "@/content/press";
import type { TeamMember } from "@/content/team";
import { asset } from "@/lib/urls";
import { ConfirmTag, ExternalLink } from "./ui";
import { IconAward, IconLinkedIn } from "./Icons";

/* ── Award ─────────────────────────────────────────────────────────────────── */

export function AwardCard({ award, featured = false }: { award: Award; featured?: boolean }) {
  const pending = award.status === "pending";
  return (
    <article
      className={`flex h-full flex-col rounded-[var(--radius-panel)] p-7 md:p-9 ${
        featured ? "on-dark bg-forest text-field" : pending ? "border-2 border-dashed border-[#c98a12] bg-white" : "border border-line bg-white"
      }`}
    >
      {award.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(award.image.src)} alt={award.image.alt} loading="lazy" className="mb-6 aspect-[3/2] w-full rounded-[var(--radius-card)] object-cover" />
      ) : null}
      <div className="flex items-start justify-between gap-4">
        <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${featured ? "bg-ochre text-forest" : "bg-sage text-forest"}`}>
          <IconAward />
        </span>
        <span className={`text-[1.05rem] font-bold ${featured ? "text-ochre" : "text-soil"}`}>{award.year}</span>
      </div>
      <h3 className={`display-soft mt-6 text-[1.45rem] ${featured ? "text-field" : ""}`}>{award.name}</h3>
      <p className={`mt-2 text-[1.12rem] font-semibold ${featured ? "text-ochre" : "text-sentry"}`}>{award.result}</p>
      <p className={`mt-4 ${featured ? "text-leaf" : "text-ink"}`}>{award.significance}</p>
      {award.details?.length ? (
        <ul className={`mt-4 space-y-1.5 text-[0.98rem] ${featured ? "text-leaf" : "text-muted"}`}>
          {award.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ) : null}
      <p className={`mt-5 text-[0.95rem] ${featured ? "text-leaf" : "text-muted"}`}>Organiser: {award.organiser}</p>
      <div className="mt-auto pt-6">
        {pending ? (
          <ConfirmTag note={award.pendingNote} />
        ) : (
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {award.sources.map((s) => (
              <li key={s.url}>
                <ExternalLink href={s.url} className={`font-semibold ${featured ? "text-ochre hover:text-field" : ""}`}>
                  View source: {s.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/* ── Timeline ──────────────────────────────────────────────────────────────── */

export function Timeline({ items, compact = false }: { items: Milestone[]; compact?: boolean }) {
  return (
    <ol className="relative border-l-2 border-sage-2 pl-8">
      {items.map((m) => (
        <li key={m.id} className={compact ? "pb-7 last:pb-0" : "pb-10 last:pb-0"}>
          <span
            aria-hidden="true"
            className={`absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-[3px] ${
              m.status === "pending" ? "border-[#c98a12] bg-white" : "border-field bg-sentry"
            }`}
          />
          <p className="text-[0.98rem] font-bold text-soil">{m.date}</p>
          <p className={`mt-1 font-semibold text-forest ${compact ? "text-[1.08rem]" : "text-[1.2rem]"}`}>{m.title}</p>
          {!compact && m.detail ? <p className="mt-1.5 text-muted">{m.detail}</p> : null}
          {m.status === "pending" ? <ConfirmTag className="mt-2" note={m.pendingNote} /> : null}
          {!compact && m.sources?.length ? (
            <p className="mt-2 text-[0.95rem]">
              {m.sources.map((s) => (
                <ExternalLink key={s.url} href={s.url} className="mr-4">
                  Source: {s.label}
                </ExternalLink>
              ))}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/* ── Press ─────────────────────────────────────────────────────────────────── */

export function PressCard({ item }: { item: PressItem }) {
  const pending = item.status === "pending";
  return (
    <article className={`flex h-full flex-col rounded-[var(--radius-card)] bg-white p-6 md:p-7 ${pending ? "border-2 border-dashed border-[#c98a12]" : "border border-line"}`}>
      <p className="text-[0.95rem] text-muted">
        <span className="font-semibold text-forest">{item.publisher}</span>
        <span className="mx-2" aria-hidden="true">/</span>
        <time dateTime={item.date}>{item.displayDate}</time>
      </p>
      <h3 className="mt-3 text-[1.2rem] font-bold leading-snug text-forest">{item.title}</h3>
      <p className="mt-3 text-ink">{item.summary}</p>
      <div className="mt-auto pt-5">
        {pending ? (
          <ConfirmTag note={item.pendingNote} />
        ) : item.url ? (
          <ExternalLink href={item.url} className="font-semibold">
            Read on {hostOf(item.url)}
          </ExternalLink>
        ) : null}
      </div>
    </article>
  );
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "the publisher's site";
  }
}

/* ── Team ──────────────────────────────────────────────────────────────────── */

export function TeamCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  return (
    <article className="flex h-full flex-col">
      {member.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(member.photo)}
          alt={`Portrait of ${member.name}`}
          loading="lazy"
          width={600}
          height={600}
          className="aspect-square w-full rounded-[var(--radius-panel)] object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`Portrait of ${member.name} to be added`}
          className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[var(--radius-panel)] bg-forest"
        >
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-forest-2" viewBox="0 0 200 200" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="6">
            <path d="M-10 150 C 60 120, 120 170, 210 130M-10 115 C 60 85, 120 135, 210 95M-10 80 C 60 50, 120 100, 210 60" />
          </svg>
          <span className="display relative text-[3.2rem] text-ochre">{initials}</span>
        </div>
      )}
      <h3 className="display-soft mt-5 text-[1.3rem]">{member.name}</h3>
      <p className="mt-1 font-semibold text-sentry">{member.role}</p>
      <p className="mt-3 text-ink">{member.bio}</p>
      {member.linkedin ? (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 font-semibold no-underline"
        >
          <IconLinkedIn /> {member.name.split(" ")[0]} on LinkedIn
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : null}
      {!member.confirmed ? (
        <ConfirmTag className="mt-4" note={member.note ?? "Confirm title, bio, LinkedIn link and photo consent."} />
      ) : null}
    </article>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { absUrl } from "@/lib/urls";
import { IconExternal } from "./Icons";

/* ── Buttons ──────────────────────────────────────────────────────────────── */

type BtnVariant = "primary" | "ochre" | "outline" | "outline-light" | "quiet";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-chip)] px-6 py-3 text-[1rem] font-semibold no-underline transition-colors duration-150 min-h-12 text-center";

const btnStyles: Record<BtnVariant, string> = {
  primary: "bg-sentry text-white hover:bg-sentry-dark hover:text-white",
  ochre: "bg-ochre text-forest hover:bg-[#e6c47c] hover:text-forest",
  outline: "border-2 border-forest text-forest hover:bg-forest hover:text-field",
  "outline-light": "border-2 border-leaf/70 text-field hover:bg-field hover:text-forest",
  quiet: "text-sentry underline underline-offset-4 px-0 hover:text-sentry-dark",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${btnBase} ${btnStyles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export const buttonClass = (variant: BtnVariant = "primary") => `${btnBase} ${btnStyles[variant]}`;

/* ── Review-mode tag ──────────────────────────────────────────────────────── */

/** Amber tag shown only in review mode. Invisible on the live site. */
export function ConfirmTag({ note, className = "" }: { note?: string; className?: string }) {
  if (!site.reviewMode) return null;
  return (
    <span
      className={`inline-flex flex-wrap items-baseline gap-x-2 rounded-md border border-[#c98a12] bg-[#fff4d6] px-2 py-1 text-[0.8rem] font-semibold leading-snug text-[#6b4300] ${className}`}
    >
      [CONFIRM BEFORE PUBLISHING]
      {note ? <span className="font-normal">{note}</span> : null}
    </span>
  );
}

/* ── Layout ───────────────────────────────────────────────────────────────── */

export function Section({
  id,
  children,
  tone = "field",
  className = "",
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  tone?: "field" | "white" | "sage" | "forest";
  className?: string;
  labelledBy?: string;
}) {
  const tones = {
    field: "bg-field",
    white: "bg-white",
    sage: "bg-sage",
    forest: "bg-forest text-field on-dark",
  };
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-16 md:py-24 ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  intro,
  light = false,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-10 md:mb-14 measure">
      <h2 id={id} className={`display text-[clamp(1.75rem,3.6vw,2.6rem)] ${light ? "text-field" : ""}`}>
        {title}
      </h2>
      {intro ? (
        <p className={`mt-4 text-[1.125rem] ${light ? "text-leaf" : "text-muted"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/* ── Inner page header ────────────────────────────────────────────────────── */

export type Crumb = { name: string; path: string };

export function PageHero({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <header className="relative overflow-hidden border-b border-line bg-sage">
      <ContourBackdrop />
      <div className="wrap relative py-12 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-[0.95rem]">
          <ol className="flex flex-wrap items-center gap-x-2 text-muted">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 ? <span aria-hidden="true">/</span> : null}
                {i < all.length - 1 ? (
                  <Link href={c.path} className="text-muted underline-offset-4 hover:text-forest">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-forest">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="display max-w-[22ch] text-[clamp(2.1rem,5.2vw,3.8rem)]">{title}</h1>
        {intro ? <div className="mt-6 max-w-[62ch] text-[1.2rem] leading-relaxed text-ink">{intro}</div> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: absUrl(c.path),
          })),
        }}
      />
    </header>
  );
}

/** Faint topographic lines, a nod to field contours. Decorative only. */
export function ContourBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute -right-24 top-0 h-full w-[60rem] max-w-none text-sage-2 ${className}`}
      viewBox="0 0 800 400"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <path
          key={i}
          d={`M ${180 + i * 20} 420 C ${260 + i * 30} ${300 - i * 18}, ${420 + i * 10} ${360 - i * 30}, ${520 + i * 12} ${200 - i * 12} S ${720 + i * 6} ${40 + i * 10}, ${860} ${20 + i * 22}`}
        />
      ))}
    </svg>
  );
}

/* ── Misc ─────────────────────────────────────────────────────────────────── */

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Static, trusted content from this repository only.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${className}`}>
      {children}
      <IconExternal className="shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function LastUpdated() {
  const d = new Date(`${site.lastUpdated}T12:00:00`);
  const text = d.toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
  return (
    <p className="text-[0.95rem] text-muted">
      Last updated <time dateTime={site.lastUpdated}>{text}</time>
    </p>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="measure space-y-5 text-[1.0625rem] leading-[1.7] [&_h2]:display-soft [&_h2]:mt-12 [&_h2]:text-[1.5rem] [&_h3]:mt-8 [&_h3]:text-[1.2rem] [&_h3]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
      {children}
    </div>
  );
}

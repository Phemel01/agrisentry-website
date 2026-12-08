import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { IconLinkedIn, IconPin } from "./Icons";
import { footerNav } from "./nav";

export function Footer() {
  return (
    <footer className="on-dark bg-night text-field">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-[34ch] text-leaf">{site.tagline}</p>
          <p className="mt-6 flex items-center gap-2 text-field">
            <IconPin size={20} className="text-ochre" />
            {site.location.city}, {site.location.country}
          </p>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-field no-underline hover:text-ochre"
          >
            <IconLinkedIn />
            AgriSentry on LinkedIn
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {footerNav.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="text-[1rem] font-bold text-ochre">{col.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-field no-underline hover:text-ochre hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-forest">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.92rem] text-leaf sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Registered in South Africa.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacy/" className="text-leaf hover:text-ochre">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="text-leaf hover:text-ochre">
                Website terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function ReviewBanner() {
  if (!site.reviewMode) return null;
  return (
    <div role="note" className="bg-[#fff4d6] text-[#6b4300]">
      <p className="wrap py-2 text-[0.9rem] leading-snug">
        <strong>Review build.</strong> Amber tags mark details awaiting confirmation. Set{" "}
        <code className="rounded bg-white/70 px-1">reviewMode: false</code> in content/site.ts before sharing.
      </p>
    </div>
  );
}

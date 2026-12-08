import { site } from "@/content/site";
import { asset } from "@/lib/urls";

/**
 * Uses the official logo once `site.logo` is set. Until then: a placeholder
 * mark plus the name set in the display face. Replace with the approved logo.
 */
export function Logo({ light = false }: { light?: boolean }) {
  if (site.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(site.logo.src)} alt={site.logo.alt} className="h-9 w-auto" />;
  }
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark light={light} />
      <span
        className={`display text-[1.35rem] leading-none tracking-[-0.01em] ${light ? "text-field" : "text-forest"}`}
      >
        AgriSentry
      </span>
    </span>
  );
}

export function Mark({ light = false, size = 32 }: { light?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill={light ? "#dbb563" : "#02721c"} />
      <path
        d="M6 22c4-1.2 6.5-4.2 10-4.2S22 21 26 20M6 16.5c4-1 6.5-3.7 10-3.7s6 2.7 10 1.7"
        fill="none"
        stroke={light ? "#122d19" : "#f3f5ec"}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="12.8" r="2.6" fill={light ? "#122d19" : "#dbb563"} />
    </svg>
  );
}

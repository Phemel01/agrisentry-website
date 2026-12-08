import { site } from "@/content/site";
import { asset } from "@/lib/urls";

/**
 * Official AgriSentry logo. On light backgrounds: the full lockup (icon +
 * "Agri Sentry"). On dark backgrounds the dark-green wordmark would disappear,
 * so the icon is paired with the name set in light text.
 */
export function Logo({ light = false }: { light?: boolean }) {
  if (site.logo && !light) {
    const h = 46;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={asset(site.logo.src)}
        alt={site.logo.alt}
        width={Math.round((site.logo.width / site.logo.height) * h)}
        height={h}
        className="h-[46px] w-auto"
      />
    );
  }
  return (
    <span className="inline-flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(site.logoIcon)} alt="" width={40} height={40} className="h-10 w-10" />
      <span className={`display text-[1.35rem] leading-none tracking-[-0.01em] ${light ? "text-field" : "text-forest"}`}>
        AgriSentry
      </span>
    </span>
  );
}

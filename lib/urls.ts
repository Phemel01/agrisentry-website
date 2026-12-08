import { site } from "@/content/site";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Public site address including any GitHub Pages sub-path, without trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");

/** Absolute URL for a route, e.g. absUrl("/solution/"). */
export function absUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

/** Path for a file in /public, prefixed with the base path (needed for <img> and plain <a>). */
export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

/** Should an item with this status be shown? Pending items only appear in review mode. */
export function isVisible(status: "verified" | "pending" | boolean): boolean {
  const ok = status === true || status === "verified";
  return ok || site.reviewMode;
}

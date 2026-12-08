import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { absUrl } from "@/lib/urls";

export const dynamic = "force-static";

const routes = [
  "/",
  "/solution/",
  "/who-we-serve/",
  "/impact/",
  "/journey/",
  "/awards/",
  "/about/",
  "/team/",
  "/partner/",
  "/news/",
  "/contact/",
  "/privacy/",
  "/terms/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${site.lastUpdated}T12:00:00Z`);
  return routes.map((r) => ({
    url: absUrl(r),
    lastModified,
    changeFrequency: r === "/" || r === "/news/" ? "weekly" : "monthly",
    priority: r === "/" ? 1 : r === "/partner/" ? 0.9 : 0.7,
  }));
}

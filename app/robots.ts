import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { absUrl } from "@/lib/urls";

export const dynamic = "force-static";

// Note: GitHub Pages only honours robots.txt at the root of a domain, so this
// file takes full effect once a custom domain is connected. Each page also
// carries its own robots meta tag (noindex while reviewMode is on).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: site.reviewMode ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" },
    sitemap: absUrl("/sitemap.xml"),
  };
}

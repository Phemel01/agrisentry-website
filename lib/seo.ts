import type { Metadata } from "next";
import { site } from "@/content/site";
import { absUrl } from "./urls";

type PageMeta = {
  title: string;
  description: string;
  path: string; // route with trailing slash, e.g. "/solution/"
};

/** Unique title, description, canonical and social tags for one page. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const url = absUrl(path);
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  const image = absUrl("/og-image.png");
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_ZA",
      siteName: site.name,
      title: fullTitle,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

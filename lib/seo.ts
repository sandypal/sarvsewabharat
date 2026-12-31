import type { Metadata } from "next";
import { site } from "@/lib/site";

type ShareImage = { url: string; alt: string; width?: number; height?: number };

const defaultImage: ShareImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Participants at the Run for Sindhu 4.0 start line",
};

/** Cuts text at a word so it fits a search result. */
export function shorten(text: string, max = 155) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/[\s,.;:–—-]+\S*$/, "")}…`;
}

/**
 * Canonical URL and share preview for one page.
 *
 * Next.js replaces the layout's whole openGraph and twitter objects when a page
 * sets its own, image included. Use this instead of writing them by hand.
 */
export function pageMetadata({
  title,
  description,
  path,
  shareTitle = `${title} | ${site.name}`,
  shareDescription = description,
  image = defaultImage,
  canonical = path,
  locale = "en_IN",
  languages,
}: {
  title: string;
  description: string;
  /** Path with a slash at both ends, for example "/about/". */
  path: string;
  shareTitle?: string;
  shareDescription?: string;
  image?: ShareImage;
  /** Set only when another page is the main version of this content. */
  canonical?: string;
  locale?: string;
  /** Versions of this page in other languages. */
  languages?: Record<string, string>;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      locale,
      siteName: site.name,
      url: path,
      title: shareTitle,
      description: shareDescription,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: [image],
    },
  };
}

import type { Metadata } from "next";
import { site } from "@/lib/site";

type ShareImage = { url: string; alt: string; width?: number; height?: number };

const defaultImage: ShareImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Participants at the Run for Sindhu 4.0 start line",
};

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
}: {
  title: string;
  description: string;
  /** Path with a slash at both ends, for example "/about/". */
  path: string;
  shareTitle?: string;
  shareDescription?: string;
  image?: ShareImage;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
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

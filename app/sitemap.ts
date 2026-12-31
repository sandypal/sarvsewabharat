import type { MetadataRoute } from "next";
import { eventsList, initiativesList, sharedPage } from "@/lib/events-data";
import { languages, languagesReviewed } from "@/lib/languages";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/founders-message/",
    "/initiatives/",
    ...initiativesList.map((i) => `/initiatives/${i.slug}/`),
    "/csr/",
    "/transparency/",
    "/events/",
    "/run-for-sindhu/",
    ...eventsList.filter((e) => !sharedPage(e.slug)).map((e) => `/events/${e.slug}/`),
    "/gallery/",
    "/volunteer/",
    "/donate/",
    "/fundraise/",
    ...(languagesReviewed ? [languages.hi.path, languages.pa.path] : []),
    "/contact/",
  ];
  // No lastModified: the build date is not when a page changed, and search engines ignore dates they cannot trust.
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}

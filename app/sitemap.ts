import type { MetadataRoute } from "next";
import { eventsList, initiativesList } from "@/lib/events-data";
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
    ...eventsList.map((e) => `/events/${e.slug}/`),
    "/gallery/",
    "/volunteer/",
    "/donate/",
    "/contact/",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified: new Date() }));
}

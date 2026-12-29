import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GalleryLightbox from "@/components/GalleryLightbox";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { causeForEvent } from "@/lib/causes";
import { eventsData, eventsList, isUpcoming, sharedPage } from "@/lib/events-data";
import { pageMetadata, shorten } from "@/lib/seo";

export async function generateStaticParams() {
  return eventsList.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = eventsData[slug];
  if (!event) {
    return {
      title: "Event Not Found",
    };
  }
  const description = `${event.tagline}. ${event.description[0]}`;
  return pageMetadata({
    title: event.title,
    description: shorten(description),
    path: `/events/${event.slug}/`,
    canonical: sharedPage(event.slug),
    image: { url: event.img.src, width: event.img.width, height: event.img.height, alt: event.title },
  });
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = eventsData[slug];
  if (!event) notFound();
  const upcoming = isUpcoming(event);
  const cause = causeForEvent(event.slug);
  const press = event.pressReleases?.filter((pr) => pr.url) ?? [];

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6 lg:py-10">
      <BreadcrumbJsonLd trail={[{ name: "Events", path: "/events/" }, { name: event.title, path: `/events/${event.slug}/` }]} />
      <Link href="/events" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
        All events
      </Link>
      <h1 className="mt-2 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{event.title}</h1>
      <p className="mt-3 max-w-3xl text-xl leading-relaxed">{event.tagline}</p>
      <Image src={event.img} alt={`${event.title}, ${event.location}`} loading="eager" placeholder="blur" sizes="(min-width: 72rem) 69rem, 100vw" className="mt-6 max-h-[36rem] w-full rounded-lg object-cover" />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <div>
          <div className="max-w-prose space-y-4 leading-7">
            {event.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h2 className="mt-10 text-2xl font-bold">Highlights</h2>
          <ul className="mt-3 divide-y divide-border border-y border-border text-lg">
            {event.highlights.map((h) => (
              <li key={h} className="py-3">{h}</li>
            ))}
          </ul>
          {!!event.gallery?.length && <GalleryLightbox images={event.gallery} title={event.title} />}
          {press.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-bold">In the news</h2>
              <ul className="mt-3 divide-y divide-border border-y border-border text-lg">
                {press.map((pr) => (
                  <li key={pr.title} className="py-3">
                    <a href={pr.url} className="font-semibold text-primary underline underline-offset-4">{pr.title}</a>
                    <span className="block text-base text-muted-foreground">{pr.date}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="self-start rounded-lg border border-border p-5 sm:p-6 lg:sticky lg:top-28">
          <dl className="space-y-4">
            <Detail label="When">{event.date}</Detail>
            <Detail label="Where">{event.location}</Detail>
            <Detail label="Phone">
              <a href={`tel:${event.contactPhone.replace(/[^+\d]/g, "")}`} className="text-primary underline underline-offset-4">{event.contactPhone}</a>
            </Detail>
            <Detail label="Email">
              <a href={`mailto:${event.contactEmail}`} className="break-words text-primary underline underline-offset-4">{event.contactEmail}</a>
            </Detail>
          </dl>
          <div className="mt-6 grid gap-3">
            {upcoming ? (
              <Button asChild>
                <Link href="/contact">Ask about taking part</Link>
              </Button>
            ) : (
              <p className="font-semibold">This event has ended.</p>
            )}
            {cause && (
              <Button asChild variant={upcoming ? "outline" : "default"}>
                <Link href={`/donate?cause=${cause.value}`}>Donate to this cause</Link>
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/volunteer">Volunteer at the next one</Link>
            </Button>
            {event.slug.startsWith("run-for-sindhu-") && (
              <Button asChild variant="outline">
                <Link href="/run-for-sindhu">About Run for Sindhu</Link>
              </Button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-base text-muted-foreground">{label}</dt>
      <dd className="text-lg font-semibold">{children}</dd>
    </div>
  );
}

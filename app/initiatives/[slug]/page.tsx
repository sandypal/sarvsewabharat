import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GalleryLightbox from "@/components/GalleryLightbox";
import InitiativeTeamSection from "@/components/initiatives/InitiativeTeamSection";
import { Button } from "@/components/ui/button";
import { isCause } from "@/lib/causes";
import { initiativesData, initiativesList } from "@/lib/events-data";

export async function generateStaticParams() {
  return initiativesList.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = initiativesData[slug];
  if (!event) {
    return {
      title: "Initiative Not Found",
    };
  }
  const description = `${event.tagline.replace(/\.$/, "")}. ${event.description[0].slice(0, 140)}…`;
  return {
    title: event.title,
    description,
    openGraph: {
      title: `${event.title} | Sarv Sewa Sashktikarn Sangthan`,
      description,
      images: [
        {
          url: event.img.src,
          alt: event.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${event.title} | Sarv Sewa Sashktikarn Sangthan`,
      description,
      images: [event.img.src],
    },
  };
}

export default async function InitiativePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = initiativesData[slug];
  if (!event) notFound();

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6 lg:py-10">
      <Link href="/initiatives" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
        All initiatives
      </Link>
      <h1 className="mt-2 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{event.title}</h1>
      <p className="mt-3 max-w-3xl text-xl leading-relaxed">{event.tagline}</p>
      <Image src={event.img} alt={`${event.title}, ${event.location}`} loading="eager" placeholder="blur" className="mt-6 max-h-[36rem] w-full rounded-lg object-cover" />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <div>
          <div className="max-w-prose space-y-4 leading-7">
            {event.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h2 className="mt-10 text-2xl font-bold">What we focus on</h2>
          <ul className="mt-3 divide-y divide-border border-y border-border text-lg">
            {event.highlights.map((h) => (
              <li key={h} className="py-3">{h}</li>
            ))}
          </ul>
          {!!event.gallery?.length && <GalleryLightbox images={event.gallery} title={event.title} />}
        </div>

        <aside className="self-start rounded-lg border border-border p-5 sm:p-6 lg:sticky lg:top-28">
          {event.logo && <Image src={event.logo} alt={`${event.title} logo`} className="mb-4 size-24" />}
          <dl className="space-y-4">
            <Detail label="Status">{event.date}</Detail>
            <Detail label="Where">{event.location}</Detail>
            <Detail label="Phone">
              <a href={`tel:${event.contactPhone.replace(/[^+\d]/g, "")}`} className="text-primary underline underline-offset-4">{event.contactPhone}</a>
            </Detail>
            <Detail label="Email">
              <a href={`mailto:${event.contactEmail}`} className="break-words text-primary underline underline-offset-4">{event.contactEmail}</a>
            </Detail>
            {event.website && (
              <Detail label="Website">
                <a href={event.website} target="_blank" rel="noopener noreferrer" className="break-words text-primary underline underline-offset-4">
                  {new URL(event.website).hostname}
                </a>
              </Detail>
            )}
          </dl>
          <div className="mt-6 grid gap-3">
            <Button asChild>
              <Link href={isCause(event.slug) ? `/donate?cause=${event.slug}` : "/donate"}>Donate</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/volunteer">Volunteer</Link>
            </Button>
          </div>
        </aside>
      </div>
      {!!event.coordinators?.length && <InitiativeTeamSection coordinators={event.coordinators} />}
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

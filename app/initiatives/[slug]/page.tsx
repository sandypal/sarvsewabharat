import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GalleryLightbox from "@/components/GalleryLightbox";
import DonationCard, { donateHref } from "@/components/initiatives/DonationCard";
import InitiativeTeamSection from "@/components/initiatives/InitiativeTeamSection";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { activeCampaign, percentRaised } from "@/lib/campaigns";
import { isCsrProject } from "@/lib/csr-projects";
import { initiativesData, initiativesList } from "@/lib/events-data";
import { pageMetadata, shorten } from "@/lib/seo";
import { rupees } from "@/lib/utils";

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
  const description = `${event.tagline.replace(/\.$/, "")}. ${event.description[0]}`;
  const page = pageMetadata({
    title: event.title,
    description: event.seo?.description ?? shorten(description),
    path: `/initiatives/${event.slug}/`,
    image: { url: event.img.src, width: event.img.width, height: event.img.height, alt: event.title },
  });
  return event.seo ? { ...page, title: { absolute: event.seo.title } } : page;
}

export default async function InitiativePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = initiativesData[slug];
  if (!event) notFound();
  const campaign = activeCampaign(event.slug);
  const name = event.title.split(":")[0];

  return (
    <div className="mx-auto max-w-6xl px-5 pt-6 sm:px-6 lg:pt-10">
      <BreadcrumbJsonLd trail={[{ name: "Initiatives", path: "/initiatives/" }, { name, path: `/initiatives/${event.slug}/` }]} />
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <header>
          <Link href="/initiatives" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
            All initiatives
          </Link>
          <h1 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">{event.title}</h1>
          <p className="mt-3 text-lg">{event.tagline}</p>
          <Image
            src={event.img}
            alt={`${event.title}, ${event.location}`}
            loading="eager"
            placeholder="blur"
            sizes="(min-width: 64rem) 43rem, 100vw"
            className="mt-6 aspect-video w-full rounded-xl rounded-tl-[4rem] rounded-br-[4rem] object-cover"
          />
        </header>

        {/* On phones the card follows the photo; on wide screens it stays beside the story. */}
        <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-24">
            <DonationCard slug={event.slug} name={name} campaign={campaign} csr={isCsrProject(event.slug)} />
          </div>
        </aside>

        <div className="lg:col-start-1">
          <section>
            <h2 className="text-2xl font-bold sm:text-3xl">About {name}</h2>
            <div className="mt-4 max-w-prose space-y-4">
              {event.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          {campaign && (
            <section className="mt-12">
              <h2 className="text-2xl font-bold sm:text-3xl">Where the money goes</h2>
              <dl className="mt-4 divide-y divide-border border-y border-border text-lg">
                {campaign.budget.map((b) => (
                  <div key={b.item} className="flex justify-between gap-4 py-3">
                    <dt>{b.item}</dt>
                    <dd className="font-semibold tabular-nums">{rupees(b.amount)}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 py-3 font-bold">
                  <dt>Goal</dt>
                  <dd className="tabular-nums">{rupees(campaign.goal)}</dd>
                </div>
              </dl>
              <p className="mt-3">{campaign.surplus}</p>
            </section>
          )}

          <section className="mt-12">
            <h2 className="text-2xl font-bold sm:text-3xl">What we focus on</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border text-lg">
              {event.highlights.map((h) => (
                <li key={h} className="py-3">{h}</li>
              ))}
            </ul>
          </section>

          {!!event.gallery?.length && <GalleryLightbox images={event.gallery} title={event.title} />}

          <section className="mt-12 flex flex-col gap-6 rounded-xl border border-border p-5 sm:flex-row sm:p-6">
            {event.logo && <Image src={event.logo} alt={`${event.title} logo`} sizes="6rem" className="size-24 shrink-0" />}
            <div>
              <h2 className="text-2xl font-bold">Ask or take part</h2>
              <p className="mt-2">Where we work: {event.location}</p>
              <ul className="mt-1">
                <li>
                  <a href={`tel:${event.contactPhone.replace(/[^+\d]/g, "")}`} className={contactLink}>{event.contactPhone}</a>
                </li>
                <li>
                  <a href={`mailto:${event.contactEmail}`} className={contactLink}>{event.contactEmail}</a>
                </li>
                {event.website && (
                  <li>
                    <a href={event.website} target="_blank" rel="noopener noreferrer" className={contactLink}>
                      {new URL(event.website).hostname}
                    </a>
                  </li>
                )}
              </ul>
              <Button asChild variant="outline" className="mt-3">
                <Link href="/volunteer">Volunteer</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>

      {!!event.coordinators?.length && <InitiativeTeamSection coordinators={event.coordinators} />}

      {/* Stays in reach on phones. The space on the right is for the WhatsApp button. */}
      <div className="sticky bottom-0 z-20 -mx-5 mt-14 flex items-center gap-4 border-t border-border bg-background py-3 pl-5 pr-22 sm:-mx-6 sm:pl-6 sm:pr-24 lg:hidden">
        {campaign && (
          <p className="shrink-0 text-sm leading-tight!">
            <span className="block text-lg font-bold text-primary">{percentRaised(campaign)}%</span>
            raised
          </p>
        )}
        <Button asChild size="lg" className="flex-1">
          <Link href={donateHref(event.slug)}>Donate</Link>
        </Button>
      </div>
      <div className="hidden h-20 lg:block" />
    </div>
  );
}

const contactLink = "inline-flex min-h-11 items-center font-semibold break-all text-primary underline underline-offset-4";

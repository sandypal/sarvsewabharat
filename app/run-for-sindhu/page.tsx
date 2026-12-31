import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import startWide from "@/assets/images/run-start-wide.webp";
import GalleryLightbox from "@/components/GalleryLightbox";
import CtaBand from "@/components/site/CtaBand";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { eventsData, eventsList, isUpcoming } from "@/lib/events-data";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "Run for Sindhu Marathon, Chandigarh | Sarv Sewa";

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description:
      "Run for Sindhu is a yearly 10K and 3K run in Chandigarh that raises money for children's school supplies, uniforms and exam fees. Join, donate or sponsor.",
    path: "/run-for-sindhu/",
    shareTitle: title,
    image: { url: startWide.src, width: startWide.width, height: startWide.height, alt: "The start line of Run for Sindhu" },
  }),
  title: { absolute: title },
};

const editions = eventsList.filter((e) => e.slug.startsWith("run-for-sindhu-"));

/** The permanent page for the run. Each year's edition keeps its own page under /events/. */
export default function RunForSindhuPage() {
  const next = editions.find((e) => isUpcoming(e));
  const latest = eventsData["run-for-sindhu-4"];

  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Events", path: "/events/" }, { name: "Run for Sindhu", path: "/run-for-sindhu/" }]} />
      <div className="mx-auto max-w-6xl px-5 pt-6 sm:px-6 lg:pt-10">
        <Link href="/events" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">All events</Link>
        <h1 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Run for Sindhu Marathon, Chandigarh</h1>
        <p className="mt-3 max-w-3xl text-lg">
          A yearly community run with a 10K and a 3K family fun run. Entries raise money for school supplies, uniforms and exam
          fees for children who need them.
        </p>
        <Image
          src={startWide}
          alt="Runners at the start line of Run for Sindhu"
          loading="eager"
          placeholder="blur"
          sizes="(min-width: 72rem) 69rem, 100vw"
          className="mt-6 aspect-[4/3] w-full rounded-xl rounded-tl-[4rem] rounded-br-[4rem] object-cover sm:aspect-[5/2]"
        />

        <div className="grid gap-12 py-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16 lg:py-16">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Why we run</h2>
            <p className="mt-4 max-w-prose">
              The run is named after Sindhu, a young girl whose story inspired our education fund. Since 2023 it has brought
              runners, families and volunteers together in Chandigarh each year.
            </p>
            <h2 className="mt-12 text-2xl font-bold sm:text-3xl">What to expect</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border text-lg">
              {latest.highlights.map((h) => <li key={h} className="py-3">{h}</li>)}
            </ul>
            {!!latest.gallery?.length && <GalleryLightbox images={latest.gallery} title={latest.title} />}
          </div>
          <aside className="space-y-10">
            <section className="rounded-xl bg-secondary p-6">
              <h2 className="text-2xl font-bold">{next ? "Next run" : "Next date to be announced"}</h2>
              <p className="mt-2">
                {next
                  ? `${next.title}: ${next.date}, ${next.location}.`
                  : "Tell us you want to take part and we'll contact you when entries open."}
              </p>
              <div className="mt-5 grid gap-3">
                <Button asChild><Link href={next ? `/events/${next.slug}` : "/contact"}>{next ? "See details" : "Ask about the next run"}</Link></Button>
                <Button asChild variant="outline"><Link href="/donate?cause=run-for-sindhu">Donate to the run</Link></Button>
                <Button asChild variant="outline"><Link href="/fundraise">Raise money as you run</Link></Button>
              </div>
            </section>
            <section>
              <h2 className="text-2xl font-bold">Past runs</h2>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {editions.filter((e) => e !== next).map((e) => (
                  <li key={e.slug}>
                    <Link href={`/events/${e.slug}`} className="flex min-h-12 items-center justify-between gap-3 py-2 font-semibold text-primary underline underline-offset-4">
                      {e.title} <span className="font-normal text-muted-foreground">{e.date}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
      <CtaBand title="Sponsor the next run" text="Put your company beside a community event that supports children's education.">
        <Button asChild size="lg"><a href={`mailto:${site.email}?subject=Sponsor%20Run%20for%20Sindhu`}>Email us to sponsor</a></Button>
        <Button asChild size="lg" variant="outline"><Link href="/volunteer">Volunteer</Link></Button>
      </CtaBand>
    </>
  );
}

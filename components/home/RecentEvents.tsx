import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import parliament from "@/assets/images/parliament.webp";
import runStart from "@/assets/images/run-start-wide.webp";
import sindoorStage from "@/assets/images/sindoor-stage.webp";
import Reveal from "@/components/site/Reveal";
import SectionTitle from "@/components/site/SectionTitle";
import { Button } from "@/components/ui/button";
import { eventsData, eventsList, isUpcoming } from "@/lib/events-data";

/** Photos without lettering, because the event posters cannot carry text on top. */
const photos: Record<string, StaticImageData> = {
  "run-for-sindhu-4": runStart,
  "operation-sindoor-2": sindoorStage,
  "sansad-darshan-yatra": parliament,
};

/** Upcoming events come first, then these highlights fill the remaining places. */
const highlights = Object.keys(photos).map((slug) => eventsData[slug]);

/** On wide screens the panel under the pointer or keyboard focus opens and the others make room. */
export default function RecentEvents() {
  const upcoming = eventsList.filter((e) => isUpcoming(e));
  const shown = [...new Set([...upcoming, ...highlights])].slice(0, 3);

  return (
    <section className="mx-auto max-w-[80rem] overflow-x-clip px-5 py-20 sm:px-6 lg:py-28">
      <SectionTitle title="Our events" text="Marathons, cricket and learning trips that bring communities together." />
      <ul className="event-panels mt-12 flex flex-col gap-5 lg:h-[29rem] lg:flex-row">
        {shown.map((e, i) => (
          <li key={e.slug} className="h-80 min-w-0 sm:h-96 lg:h-full lg:flex-1">
            <Reveal effect="sprout" delay={i * 130} className="h-full">
              <article className="on-dark group relative isolate flex h-full items-end overflow-hidden rounded-xl rounded-tl-[6rem] rounded-br-[6rem] bg-deep text-white">
                <Image
                  src={photos[e.slug] ?? e.img}
                  alt=""
                  fill
                  sizes="(min-width: 64rem) 40rem, 100vw"
                  placeholder="blur"
                  className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-transparent to-80%" />
                <p className="absolute right-4 top-4 rounded-lg rounded-tl-2xl rounded-br-2xl bg-primary px-4 py-2 text-sm font-semibold">
                  {e.date}
                </p>
                <div className="w-full max-w-[18rem] p-6 pr-10">
                  <h3 className="text-xl font-bold leading-snug">
                    <Link href={`/events/${e.slug}`} className="after:absolute after:inset-0">
                      {e.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm font-medium">{e.location}</p>
                  <p className="event-detail mt-2 text-sm">{e.tagline}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Button asChild variant="outline">
          <Link href="/events">View all events</Link>
        </Button>
      </div>
    </section>
  );
}

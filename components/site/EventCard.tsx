import Image from "next/image";
import Link from "next/link";
import type { EventDetails } from "@/lib/events-data";

/** The image is often a poster with its own lettering, so nothing is laid over it. */
export default function EventCard({ item, href }: { item: EventDetails; href: string }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      <div className="overflow-hidden">
        <Image src={item.img} alt="" placeholder="blur" sizes="(min-width: 64rem) 34rem, (min-width: 40rem) 50vw, 100vw" className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug">
          <Link href={href} className="after:absolute after:inset-0">
            {item.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-primary">
          {item.date}, {item.location}
        </p>
        <p className="mt-2 text-sm">{item.tagline}</p>
      </div>
    </article>
  );
}

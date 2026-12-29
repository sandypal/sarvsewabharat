import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/site/CtaBand";
import EventCard from "@/components/site/EventCard";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { eventsList, isUpcoming } from "@/lib/events-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Community Runs and Cricket in Chandigarh",
  description: "Discover upcoming events by Sarv Sewa Sashktikarn Sangthan — marathons, cricket tournaments, blood donation camps, tree plantation drives and more.",
  path: "/events/",
  shareTitle: "Events | Sarv Sewa Sashktikarn Sangthan",
  shareDescription: "Run, play, donate, plant and celebrate with us. Explore our calendar of community events.",
});

export default function EventsPage() {
  const upcoming = eventsList.filter((e) => isUpcoming(e));
  const past = eventsList.filter((e) => !isUpcoming(e));

  return (
    <>
      <PageHero title="Events" intro="Marathons, cricket and trips to Parliament, organised and run by volunteers." />
      <div className="mx-auto max-w-6xl space-y-14 px-5 py-12 sm:px-6 lg:py-16">
        <section>
          <h2 className="text-3xl font-bold">Upcoming</h2>
          {upcoming.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((e) => (
                <EventCard key={e.slug} item={e} href={`/events/${e.slug}`} />
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-lg bg-secondary p-6 sm:p-8">
              <p className="text-xl font-semibold">The next dates haven&apos;t been announced yet.</p>
              <p className="mt-1 text-lg">Sign up as a volunteer and we&apos;ll contact you when they are.</p>
              <Button asChild className="mt-4">
                <Link href="/volunteer">Volunteer</Link>
              </Button>
            </div>
          )}
        </section>
        <section>
          <h2 className="text-3xl font-bold">Past events</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((e) => (
              <EventCard key={e.slug} item={e} href={`/events/${e.slug}`} />
            ))}
          </div>
        </section>
      </div>
      <CtaBand
        title="Bring an event to your district"
        text="We work with schools, colleges, RWAs and panchayats to organise health, sports and environment camps."
      >
        <Button asChild size="lg">
          <a href="mailto:info@sarvsewabharat.org?subject=Host%20an%20event%20in%20my%20district">Email us to host</a>
        </Button>
      </CtaBand>
    </>
  );
}

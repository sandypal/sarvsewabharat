import type { Metadata } from "next";
import CtaBand from "@/components/site/CtaBand";
import EventCard from "@/components/site/EventCard";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { initiativesList } from "@/lib/events-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Initiatives & Programs",
  description: "Discover ongoing initiatives by Sarv Sewa Sashktikarn Sangthan — Shiksha Sankalp, Shakti Sankalp and more.",
  path: "/initiatives/",
  shareTitle: "Initiatives | Sarv Sewa Sashktikarn Sangthan",
  shareDescription: "Support our ongoing programs. Find the cause that moves you.",
});

export default function InitiativesPage() {
  return (
    <>
      <PageHero title="Initiatives" intro="Year-round programmes in education, blood donation, women's skills and student fieldwork." />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:grid-cols-2 sm:px-6 lg:py-20">
        <h2 className="sr-only">All initiatives</h2>
        {initiativesList.map((item) => (
          <EventCard key={item.slug} item={item} href={`/initiatives/${item.slug}`} />
        ))}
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

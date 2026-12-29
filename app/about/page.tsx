import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import startLine from "@/assets/images/run-start-line.webp";
import startWide from "@/assets/images/run-start-wide.webp";
import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import VideoEmbed from "@/components/site/VideoEmbed";
import { Button } from "@/components/ui/button";
import { stats } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description: "Learn about Sarv Sewa Sashktikarn Sangthan — our story, mission, values and the volunteers powering a decade of community service across India.",
  path: "/about/",
  shareTitle: "About Us | Sarv Sewa Sashktikarn Sangthan",
  shareDescription: "A decade of service. 12,426 volunteers. One mission — a stronger, kinder, greener Bharat.",
});

const values = [
  {
    title: "Seva",
    desc: "Service above self. Every action we take is rooted in the belief that giving back is the highest form of gratitude.",
  },
  {
    title: "Sangthan",
    desc: "Strength in unity. We bring together people from every background, knowing that collective effort outlasts individual effort.",
  },
  {
    title: "Sustainability",
    desc: "Plant for the future. Our environmental programmes are designed not just to green the land, but to change mindsets.",
  },
  {
    title: "Integrity",
    desc: "Transparency in every rupee and every drop of blood. We are accountable to the communities we serve.",
  },
];

const timeline = [
  { year: "2026", title: "Community Impact", desc: "Run for Sindhu 4.0, Operation Sindoor 2.0 & Global Youth Meet." },
  { year: "2025", title: "Sports & Fitness", desc: "Run for Sindhu 3.0 and Operation Sindoor 1.0." },
  { year: "2024", title: "Run for Sindhu 2.0", desc: "Second edition of the Run for Sindhu marathon." },
  { year: "2023", title: "Run for Sindhu 1.0", desc: "Inaugural edition of the Run for Sindhu marathon." },
  { year: "2022", title: "Continued Service", desc: "Continued community support and organizing events." },
  { year: "2021", title: "Vaccination Drive", desc: "A Covid-19 vaccination camp where 22,000 vaccinations were given." },
  { year: "2020", title: "Covid-19 Relief", desc: "भोजन वितरण: food distribution during the pandemic." },
  { year: "2019", title: "National Events", desc: "Independence and Republic Day events." },
  { year: "2018", title: "National Events", desc: "Independence and Republic Day events." },
  { year: "2017", title: "एक दौड़ शहीदों के नाम", desc: "एक दौड़ शहीदों के नाम (A Run for Martyrs) and Independence and Republic Day events." },
  { year: "2016", title: "National Events", desc: "Independence and Republic Day events." },
  { year: "2015", title: "Tree Planting", desc: "Our first tree plantation drive." },
  { year: "2014", title: "Safai Abhiyan", desc: "A cleanliness drive, where it all began." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="From a circle of friends to a volunteer network"
        intro="We began in 2014 with a cleanliness drive and registered as a society on 14 May 2015. We believe sport, service and sustainability are the roots of a confident society."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:py-20">
        <Image
          src={startLine}
          alt="Participants with the Indian flag at the Run for Sindhu 4.0 start line"
          placeholder="blur"
          sizes="(min-width: 64rem) 50rem, 100vw"
          className="aspect-[4/3] w-full rounded-lg object-cover object-[50%_75%] lg:aspect-auto lg:h-full"
        />
        <div className="leading-7">
          <h2 className="text-3xl font-bold">Our mission</h2>
          <p className="mt-3">
            To mobilise everyday citizens into volunteer-led action for health, education, environment and community
            welfare, creating a culture where service is a way of life.
          </p>
          <h2 className="mt-8 text-3xl font-bold">Our vision</h2>
          <p className="mt-3">
            A Bharat where every district has a circle of neighbours who run together, plant together, donate together and
            celebrate together.
          </p>
          <dl className="mt-8 border-t border-border">
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-3 border-b border-border py-3">
                <dt className="order-2">{s.label}</dt>
                <dd className="min-w-28 text-3xl font-bold tabular-nums text-primary">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-20">
          <h2 className="text-3xl font-bold">What guides us</h2>
          <dl className="mt-6 grid gap-x-14 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="border-t border-input/50 py-5">
                <dt className="text-2xl font-bold text-primary">{v.title}</dt>
                <dd className="mt-1 leading-7">{v.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-20">
        <h2 className="text-3xl font-bold">See our work</h2>
        <div className="mt-6">
          <VideoEmbed id="kJ2vDGu_nh8" title="Sarv Sewa Sashktikarn Sangthan" poster={startWide} />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-20">
          <h2 className="text-3xl font-bold">Year by year</h2>
          <ol className="mt-6">
            {timeline.map((item) => (
              <li key={item.year} className="grid grid-cols-[5rem_1fr] gap-4 border-t border-border py-5 sm:grid-cols-[9rem_1fr]">
                <span className="text-2xl font-bold tabular-nums text-primary sm:text-3xl">{item.year}</span>
                <div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-1 leading-7">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Join the next chapter" text="Run, plant, teach or give blood. There is a place for you here.">
        <Button asChild size="lg">
          <Link href="/volunteer">Volunteer</Link>
        </Button>
        <Button asChild size="lg">
          <Link href="/donate">Donate</Link>
        </Button>
      </CtaBand>
    </>
  );
}

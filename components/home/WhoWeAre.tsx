import Image from "next/image";
import Link from "next/link";
import { FileCheck, Handshake, Landmark, Phone, ReceiptIndianRupee } from "lucide-react";
import startLine from "@/assets/images/run-start-line.webp";
import volunteers from "@/assets/images/run-volunteers.webp";
import CountUp from "@/components/site/CountUp";
import Reveal from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { registrations, site, yearsOfService } from "@/lib/site";

const icons = { society: Landmark, "80g": ReceiptIndianRupee, "12a": FileCheck, csr: Handshake };

/** Two opposite round corners make a leaf, taken from the tree in the logo. */
const leaf = "rounded-tl-[50%] rounded-br-[50%] rounded-tr-3xl rounded-bl-3xl";

export default function WhoWeAre() {
  return (
    <section className="mx-auto grid max-w-[80rem] items-center gap-16 overflow-x-clip px-5 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <Reveal effect="grow" className="relative mx-auto w-full max-w-[33rem] pb-6 pr-2 sm:pr-6">
        <div aria-hidden className={`animate-sway absolute inset-x-0 bottom-0 top-4 bg-green-100 ${leaf}`} />
        <div className={`group relative aspect-square overflow-hidden ${leaf}`}>
          <Image
            src={startLine}
            alt="Runners and wheelchair participants with the Indian flag at Run for Sindhu 4.0"
            placeholder="blur"
            sizes="(min-width: 36rem) 50rem, 150vw"
            className="size-full object-cover object-[50%_80%] transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <Image
          src={volunteers}
          alt="Young volunteers in blue shirts at the marathon start line"
          placeholder="blur"
          sizes="17rem"
          className="animate-drift absolute bottom-0 right-0 size-32 rounded-full border-4 border-white object-cover shadow-xl sm:size-44"
        />
        <p className="absolute left-0 top-0 rounded-2xl bg-primary px-5 py-3 text-center text-sm font-medium text-white! shadow-xl sm:px-6 sm:py-4">
          <span className="block text-3xl font-bold leading-tight sm:text-4xl">
            <CountUp value={String(yearsOfService)} />
          </span>
          years of service
        </p>
      </Reveal>

      <div>
        <Reveal>
          <h2 className="text-3xl font-bold lg:text-4xl">Who we are</h2>
          <p className="mt-5">
            {site.name} began in 2014 with a cleanliness drive and was registered as a society in May 2015. We believe sport, service and sustainability are the roots
            of a confident society.
          </p>
          <p className="mt-4">
            Today our volunteers help students stay in school, find blood donors in an emergency, teach women new skills and
            bring whole cities out to run together.
          </p>
        </Reveal>
        <ul className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {registrations.map(({ id, title, text }, i) => {
            const Icon = icons[id];
            return (
              <li key={id}>
                <Reveal delay={i * 100} className="group flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-primary text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-6" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-sm">{text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <Reveal delay={200} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button asChild size="lg">
            <Link href="/about">More about us</Link>
          </Button>
          <a href={site.phoneHref} className="group flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary">
              <Phone className="size-5" aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-muted-foreground">Call us</span>
              <span className="font-semibold">{site.phone}</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

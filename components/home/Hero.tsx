import Image from "next/image";
import Link from "next/link";
import hero from "@/assets/images/hero.webp";
import CountUp from "@/components/site/CountUp";
import { Button } from "@/components/ui/button";
import { site, stats } from "@/lib/site";

export default function Hero() {
  return (
    <section className="-mt-20">
      <div className="on-dark relative isolate flex min-h-[38rem] items-center overflow-hidden justify-center px-5 pb-32 pt-36 text-center text-white lg:min-h-[45rem] lg:pt-40">
        <Image
          src={hero}
          alt="Runners and wheelchair participants holding the Indian flag at Run for Sindhu 4.0"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          className="animate-settle -z-20 object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-black/60" />
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl sm:leading-[1.2]">
            One Step Towards <span className="block">Humanity</span>
          </h1>
          <p lang="hi" className="mt-3 text-xl font-medium sm:text-2xl">{site.tagline}</p>
          <p className="mx-auto mt-4 max-w-2xl">
            We are volunteers from Punjab working for students, blood donors, women and young people through education,
            health and community sport.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/donate">Donate now</Link>
            </Button>
            <Button asChild variant="outlineOnDark" size="lg">
              <Link href="/initiatives">See initiatives</Link>
            </Button>
          </div>
        </div>
      </div>
      <dl className="relative mx-4 -mt-20 grid max-w-[80rem] grid-cols-2 gap-x-4 gap-y-8 rounded-xl bg-white px-4 py-9 text-center shadow-lg sm:mx-6 lg:-mt-12 lg:grid-cols-4 lg:py-12 xl:mx-auto">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="text-sm text-muted-foreground sm:text-base">{s.label}</dt>
            <dd className="text-2xl font-bold text-primary sm:text-3xl"><CountUp value={s.value} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

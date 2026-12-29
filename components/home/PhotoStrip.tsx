"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import awards from "@/assets/images/run-awards.webp";
import celebration from "@/assets/images/run-celebration.webp";
import crowd from "@/assets/images/run-crowd.webp";
import nightTeam from "@/assets/images/run-night-team.webp";
import gal1 from "@/assets/images/shiksha-gal-1.webp";
import gal3 from "@/assets/images/shiksha-gal-3.webp";
import gal4 from "@/assets/images/shiksha-gal-4.webp";
import youthMeet from "@/assets/images/youth-meet.webp";
import Lightbox from "@/components/site/Lightbox";
import SectionTitle from "@/components/site/SectionTitle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const photos = [
  { src: crowd, alt: "A cheering crowd of runners in yellow shirts", shape: "aspect-[2/1]" },
  { src: gal1, alt: "A police officer and a team member holding a Shiksha Sankalp booklet", shape: "aspect-square" },
  { src: celebration, alt: "Runners celebrating with their arms raised at night", shape: "aspect-[2/1]" },
  { src: youthMeet, alt: "Young people around a table at the Global Youth Meet", shape: "aspect-[5/4]" },
  { src: gal4, alt: "Five supporters holding Shiksha Sankalp booklets", shape: "aspect-[5/4]" },
  { src: awards, alt: "Guests presenting awards on the Run for Sindhu stage", shape: "aspect-[2/1]" },
  { src: gal3, alt: "Team members presenting a Shiksha Sankalp booklet in an office", shape: "aspect-square" },
  { src: nightTeam, alt: "Five runners on the red carpet at Run for Sindhu", shape: "aspect-[8/5]" },
];

const rows = [photos.slice(0, 4), photos.slice(4)];

/** Two rows of photos that glide past each other as the page scrolls. */
export default function PhotoStrip() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="overflow-x-clip pb-20 lg:pb-28">
      <div className="px-5 sm:px-6">
        <SectionTitle title="Gallery" text="Moments from our runs, youth meets and campaigns." />
      </div>
      <div className="mt-12 grid gap-3 lg:gap-5">
        {rows.map((row, r) => (
          <ul key={r} className={cn("photo-row flex w-max gap-3 lg:gap-5", r === 1 && "photo-row-back")}>
            {row.map((p, i) => (
              <li key={p.alt}>
                <button
                  type="button"
                  onClick={() => setOpen(r * 4 + i)}
                  aria-label={`Open photo: ${p.alt}`}
                  className={cn(
                    "group block h-[34vw] cursor-pointer overflow-hidden rounded-xl transition-[border-radius] duration-700 hover:rounded-3xl lg:h-[19vw]",
                    p.shape,
                    (r + i) % 2 === 0 ? "rounded-tl-[35%] rounded-br-[35%]" : "rounded-tr-[35%] rounded-bl-[35%]",
                  )}
                >
                  <Image
                    src={p.src}
                    alt=""
                    placeholder="blur"
                    sizes="(min-width: 64rem) 38vw, 68vw"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button asChild variant="outline">
          <Link href="/gallery">View gallery</Link>
        </Button>
      </div>
      {open !== null && (
        <Lightbox images={photos.map((p) => p.src)} start={open} title="Gallery" onClose={() => setOpen(null)} />
      )}
    </section>
  );
}

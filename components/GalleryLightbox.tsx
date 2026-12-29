"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Lightbox from "@/components/site/Lightbox";

export default function GalleryLightbox({ images, title }: { images: StaticImageData[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">Photos</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1} of ${images.length}`}
            className="cursor-pointer overflow-hidden rounded-lg"
          >
            <Image src={img} alt="" placeholder="blur" sizes="(min-width: 64rem) 21rem, 50vw" className="aspect-[4/3] w-full object-cover" />
          </button>
        ))}
      </div>
      {open !== null && <Lightbox images={images} start={open} title={title} onClose={() => setOpen(null)} />}
    </section>
  );
}

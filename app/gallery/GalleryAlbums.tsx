"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/site/Lightbox";
import { galleryCategories, galleryData, type Album } from "@/lib/gallery-data";

export default function GalleryAlbums() {
  const [category, setCategory] = useState("All");
  const [album, setAlbum] = useState<Album | null>(null);
  const shown = galleryData.filter((a) => category === "All" || a.category === category);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:py-14">
      <div role="group" aria-label="Filter albums" className="flex flex-wrap gap-2">
        {galleryCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className="min-h-11 cursor-pointer rounded-md border border-input px-4 font-medium hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {shown.map((a, i) => (
          <article key={a.id} className={i === 0 && category === "All" ? "md:col-span-2" : ""}>
            {a.images.length > 0 && (
              <button type="button" onClick={() => setAlbum(a)} aria-label={`Open photos: ${a.title}`} className="block w-full cursor-pointer overflow-hidden rounded-lg">
                <Image src={a.images[0]} alt="" placeholder="blur" sizes={i === 0 && category === "All" ? "(min-width: 72rem) 69rem, 100vw" : "(min-width: 48rem) 34rem, 100vw"} className={`w-full object-cover ${i === 0 && category === "All" ? "aspect-video sm:aspect-[1350/365]" : "aspect-[3/2]"}`} />
              </button>
            )}
            <h2 className="mt-4 text-2xl font-bold leading-snug">{a.title}</h2>
            <p className="text-muted-foreground">
              {a.date}, {a.location}
            </p>
            <p className="mt-2 leading-7">{a.description}</p>
            <p className="mt-1 text-base">
              {a.images.length === 0 ? "Photos to follow" : `${a.images.length} ${a.images.length === 1 ? "photo" : "photos"}`}
              {a.volunteerCount ? `, ${a.volunteerCount} volunteers` : ""}
            </p>
          </article>
        ))}
      </div>

      {album && <Lightbox images={album.images} title={album.title} onClose={() => setAlbum(null)} />}
    </div>
  );
}

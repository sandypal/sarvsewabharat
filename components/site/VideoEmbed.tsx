"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Play } from "lucide-react";

/** Loads YouTube only after the visitor asks for the video. */
export default function VideoEmbed({ id, title, poster }: { id: string; title: string; poster: StaticImageData }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 cursor-pointer">
          <Image src={poster} alt="" fill sizes="(min-width: 72rem) 69rem, 100vw" className="object-cover" />
          <span className="absolute bottom-4 left-4 inline-flex min-h-13 items-center gap-2 rounded-md bg-white px-5 text-lg font-semibold text-black sm:bottom-6 sm:left-6">
            <Play className="size-5 fill-current" aria-hidden /> Play video
          </span>
        </button>
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const control =
  "inline-flex size-12 cursor-pointer items-center justify-center rounded-md bg-white text-black hover:bg-white/85";

/** A native modal dialog, so Escape, focus trapping and focus return come from the browser. */
export default function Lightbox({
  images, start = 0, title, onClose, children,
}: {
  images: StaticImageData[];
  start?: number;
  title: string;
  onClose: () => void;
  children?: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);

  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      node?.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-black text-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 p-3 sm:p-4">
          <p className="min-w-0 font-semibold">{title}</p>
          <button type="button" onClick={onClose} aria-label="Close photos" className={control}>
            <X aria-hidden />
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          <Image src={images[index]} alt={`${title}, photo ${index + 1} of ${images.length}`} fill sizes="100vw" className="object-contain" />
        </div>
        {children && <div className="mx-auto w-full max-w-3xl px-4 pt-4">{children}</div>}
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-5 p-4">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}>
              <ChevronLeft aria-hidden />
            </button>
            <p aria-live="polite" className="tabular-nums">{index + 1} of {images.length}</p>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}>
              <ChevronRight aria-hidden />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}

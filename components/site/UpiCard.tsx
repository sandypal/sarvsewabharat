"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import CopyButton from "@/components/site/CopyButton";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { site, upi } from "@/lib/site";

export default function UpiCard() {
  const [note, setNote] = useState("");

  const share = async () => {
    const text = `Donate to ${site.name} by UPI: ${upi.id}`;
    try {
      const blob = await (await fetch(upi.qrImage)).blob();
      const file = new File([blob], "sarvsewa-donate-qr.png", { type: blob.type });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ title: `Donate to ${site.name}`, text, files: [file] });
      } else if (navigator.share) {
        await navigator.share({ title: `Donate to ${site.name}`, text, url: `${location.origin}/donate/` });
      } else {
        await navigator.clipboard.writeText(text);
        setNote("UPI ID copied. Paste it into a message to share it.");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") setNote("Sharing didn't work. Copy the UPI ID instead.");
    }
  };

  return (
    <section className="rounded-lg border border-border p-5 sm:p-6">
      <h3 className="text-xl font-bold">Donate by UPI</h3>
      <Button asChild className="mt-4 w-full md:hidden">
        <a href={upi.link} onClick={() => track("upi_click")}>Open my UPI app</a>
      </Button>
      <div className="mt-4 flex flex-wrap items-center gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={upi.qrImage} alt={`UPI QR code for ${site.name}`} width={506} height={466} loading="lazy" className="h-auto w-40 rounded-md border border-border bg-white p-1" />
        <div className="min-w-0 flex-1 basis-44">
          <p className="text-sm text-muted-foreground">Scan with any UPI app, or use this ID</p>
          <p className="mt-1 font-semibold break-all">{upi.id}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton value={upi.id} label="UPI ID" />
            <button type="button" onClick={share} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-input px-3 text-sm font-semibold hover:bg-muted">
              <Share2 className="size-4" aria-hidden /> Share QR
            </button>
          </div>
        </div>
      </div>
      <p aria-live="polite" className="mt-2 text-sm font-semibold empty:hidden">{note}</p>
    </section>
  );
}

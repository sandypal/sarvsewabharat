import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/site/CtaBand";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import GalleryAlbums from "./GalleryAlbums";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from runs, blood donation camps, plantation drives and education programmes by Sarv Sewa Sashktikarn Sangthan.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" intro="Photos from our runs, camps and programmes." />
      <GalleryAlbums />
      <CtaBand title="Be in the next photo" text="Volunteer at our next activity and meet the team.">
        <Button asChild size="lg">
          <Link href="/volunteer">Volunteer</Link>
        </Button>
      </CtaBand>
    </>
  );
}

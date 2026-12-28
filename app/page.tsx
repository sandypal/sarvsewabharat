import type { Metadata } from "next";
import Link from "next/link";
import Programs from "@/components/home/Programs";
import Hero from "@/components/home/Hero";
import PhotoStrip from "@/components/home/PhotoStrip";
import RecentEvents from "@/components/home/RecentEvents";
import WhoWeAre from "@/components/home/WhoWeAre";
import CtaBand from "@/components/site/CtaBand";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    absolute: "Sarv Sewa Sashktikarn Sangthan | NGO India — एक कदम मानवता की ओर",
  },
  description:
    "Sarv Sewa Sashktikarn Sangthan is a registered NGO in India empowering communities through education, sports, health, blood donation drives, women empowerment, and environmental initiatives.",
  keywords: [
    "NGO India",
    "Sarv Sewa Sashktikarn Sangthan",
    "Education NGO India",
    "Blood Donation NGO",
    "Women Empowerment India",
    "Run For Sindhu Marathon",
    "Operation Sindoor Cricket Cup",
    "Shiksha Sankalp",
    "SSSS NGO",
    "Donate to NGO India",
  ],
  openGraph: {
    title: "Sarv Sewa Sashktikarn Sangthan | NGO India — एक कदम मानवता की ओर",
    description:
      "Empowering communities through education, sports, health, and environmental initiatives across India. Join us in making a difference.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarv Sewa Sashktikarn Sangthan | NGO India",
    description:
      "Empowering communities through education, sports, health, and environmental initiatives across India.",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <Programs />
      <RecentEvents />
      <PhotoStrip />
      <CtaBand title="Be part of the change" text="Support a cause with a donation, or give a few hours of your time.">
        <Button asChild size="lg">
          <Link href="/donate">Donate now</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/volunteer">Become a volunteer</Link>
        </Button>
      </CtaBand>
    </>
  );
}
